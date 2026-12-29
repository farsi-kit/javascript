import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseSync } from 'vite';

// Default exports in the reference become named tables in this package.
const namedDefaults = new Set(['NationalIdJSON', 'ProvincesJSON']);
// Reference code that is neither exported from the reference nor used by its public functions.
const unpublished = new Set([
  'getBanksRegex',
  'getIndexedBanksByName',
  'getBanksByName',
  'getIndexBanksByCardNo',
  'getIndexedBanksByIbanCode',
  'getBanksByIbanCode',
  'ProvinceObject',
  'invalidTestCards',
  'suffixes',
]);

// Compare TypeScript declarations independently of file layout, imports, comments and formatting.
// Overloads of a function form a single entry. Separate files can declare the same name.
function declarations(files) {
  const result = new Map();
  for (const file of files) {
    const { program, errors } = parseSync(file, readFileSync(file, 'utf8'));
    assert.deepEqual(errors, [], file);
    const local = new Map();
    for (const statement of program.body) {
      if (statement.type === 'ExportDefaultDeclaration') {
        local.set('default', [statement.declaration]);
        continue;
      }
      const node = statement.type === 'ExportNamedDeclaration' ? statement.declaration : statement;
      if (!node || node.type === 'ImportDeclaration' || node.type === 'ExportAllDeclaration')
        continue;
      const name =
        node.type === 'VariableDeclaration' ? node.declarations[0].id.name : node.id?.name;
      assert(name, `Unexpected top-level statement in ${file}`);
      // The corrected overloads are covered by type tests. Still compare the two
      // formatting signatures and the full implementation against the archive.
      if (
        name === 'wordsToNumber' &&
        node.type === 'TSDeclareFunction' &&
        node.returnType.typeAnnotation.type !== 'TSStringKeyword'
      )
        continue;
      if (namedDefaults.has(name)) local.set(name, [node.declarations[0].init]);
      else local.set(name, [...(local.get(name) ?? []), node]);
    }
    for (const [name, nodes] of local) {
      const json = JSON.stringify(nodes, (key, value) => {
        if (key === 'start' || key === 'end' || key === 'raw') return undefined;
        // Erase only the type assertion on the already guarded wordsToNumber call.
        if (
          name === 'moneyWordsToNumber' &&
          key === 'init' &&
          value?.type === 'TSAsExpression' &&
          value.typeAnnotation.type === 'TSNumberKeyword' &&
          value.expression.callee?.name === 'wordsToNumber'
        )
          return value.expression;
        return value;
      });
      result.set(name, [...(result.get(name) ?? []), JSON.parse(json)]);
    }
  }
  return result;
}

export function checkSource(archive) {
  const original = declarations(
    globSync('src/**/*.ts', { cwd: archive }).map((f) => resolve(archive, f)),
  );
  const port = declarations(
    globSync('src/**/*.ts', {
      exclude: [
        '**/*.test.ts',
        '**/index.ts',
        // These utilities come from another project.
        'src/banking/{bankTitle,cardDigits,resolveCardBank}/**',
      ],
    }),
  );
  // Only rename the reference error classes and the label at the start of diagnostics.
  const typeErrors = [...original.values()]
    .flat(2)
    .filter((node) => node.type === 'ClassDeclaration' && node.superClass?.name === 'TypeError');
  assert.equal(typeErrors.length, 1);
  const referenceClass = typeErrors[0].id.name;
  assert.match(referenceClass, /^\w+TypeError$/);
  const brand = referenceClass.slice(0, -'TypeError'.length);
  const prefix = `${brand}: `;
  const classes = { [referenceClass]: 'KitTypeError', [`${brand}Error`]: 'KitError' };
  const errorName = (name) => (Object.hasOwn(classes, name) ? classes[name] : name);
  const message = (text) => (text.startsWith(prefix) ? `Kit: ${text.slice(prefix.length)}` : text);
  const rename = (nodes) =>
    JSON.stringify(nodes, (_key, prop) => {
      if (prop?.type === 'Identifier') return { ...prop, name: errorName(prop.name) };
      if (prop?.type === 'Literal' && typeof prop.value === 'string')
        return { ...prop, value: message(prop.value) };
      return prop;
    });
  // Intentional fixes. The global flag made repeated calls alternate between results.
  const [[pattern]] = original.get('ArabicContextualForms');
  const { regex } = pattern.declarations[0].init;
  assert.equal(regex.flags, 'g');
  regex.flags = '';
  // Words that numberToWords writes but the reference could not read back, with close variants.
  const added = {
    MAGNITUDE: [['کوآدریلیون', 1e15]],
    TYPO_LIST: [
      ['یک صد', 'یکصد'],
      ['سه صد', 'سیصد'],
      ['چهار صد', 'چهارصد'],
      ['چار صد', 'چهارصد'],
      ['پنج صد', 'پانصد'],
      ['سی‌صد', 'سیصد'],
      ['سه‌صد', 'سیصد'],
      ['چهار‌صد', 'چهارصد'],
      ['پان‌صد', 'پانصد'],
      ['پنج‌صد', 'پانصد'],
      ['شش‌صد', 'ششصد'],
    ],
  };
  for (const [name, entries] of Object.entries(added)) {
    const table = original.get(name)[0][0].declarations[0].init.arguments[0].elements;
    for (const entry of entries) {
      const row = structuredClone(table[0]);
      row.elements.forEach((element, index) => {
        element.value = entry[index];
      });
      table.push(row);
    }
  }

  const expected = new Map(
    [...original].map(([name, versions]) => [errorName(name), versions.map(rename)]),
  );
  let count = 0;
  for (const [name, versions] of port) {
    const references = expected.get(namedDefaults.has(name) ? 'default' : name);
    assert(references, `Missing reference declaration for ${name}`);
    for (const nodes of versions) {
      count++;
      if (references.length === 1)
        assert.deepStrictEqual(nodes, JSON.parse(references[0]), `Source changed for ${name}`);
      assert(references.includes(JSON.stringify(nodes)), `Source changed for ${name}`);
    }
  }
  // Every version of every reference declaration must have a counterpart.
  for (const [name, references] of expected) {
    if (unpublished.has(name)) continue;
    const versions =
      name === 'default'
        ? [...namedDefaults].flatMap((key) => port.get(key) ?? [])
        : (port.get(name) ?? []);
    const found = new Set(versions.map((nodes) => JSON.stringify(nodes)));
    for (const reference of references) assert(found.has(reference), `Not ported: ${name}`);
  }
  console.log(
    count,
    'declarations match the snapshot after renaming errors and applying the listed fixes.',
  );
  return { errorName, message };
}
