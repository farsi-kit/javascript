/**
 * Replace Arabic forms of yeh and kaf with Persian letters.
 *
 * @category Text
 * @param str - Text that may include double-brace templates.
 * @returns Converted text preserving half-spaces and single-line double-brace placeholders.
 * @example
 * ```ts
 * toPersianChars('كلي {{ي}}') // 'کلی {{ي}}'
 * ```
 */
export function toPersianChars(str: string): string {
  if (!str) return '';

  const templateRegex = /\{\{.*?\}\}/g;

  const placeholders: string[] = [];

  const withoutTemplates = str.replace(templateRegex, (match) => {
    placeholders.push(match);
    const index = placeholders.length - 1;
    return `__PLACEHOLDER__${index}__`;
  });

  // Preserve the character replacement order from the reference implementation.
  let transformed = withoutTemplates
    .replace(/ى/g, 'ی')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/٫/g, '٫')
    .replace(/٬/g, '٬')
    .replace(/٭/g, '٭')
    .replace(/٪/g, '٪')
    .replace(/ـ/g, 'ـ')
    .replace(/ً/g, 'ً')
    .replace(/ٌ/g, 'ٌ')
    .replace(/ٍ/g, 'ٍ')
    .replace(/َ/g, 'َ')
    .replace(/ُ/g, 'ُ')
    .replace(/ِ/g, 'ِ')
    .replace(/ّ/g, 'ّ')
    .replace(/ْ/g, 'ْ')
    .replace(/ٰ/g, 'ٰ')
    .replace(/ٔ/g, 'ٔ')
    .replace(/ٕ/g, 'ٕ')
    .replace(/ٖ/g, 'ٖ')
    .replace(/ٗ/g, 'ٗ')
    .replace(/٘/g, '٘')
    .replace(/ٙ/g, 'ٙ')
    .replace(/ٚ/g, 'ٚ')
    .replace(/ٛ/g, 'ٛ');

  placeholders.forEach((original, i) => {
    const placeholder = `__PLACEHOLDER__${i}__`;
    transformed = transformed.replace(placeholder, original);
  });

  return transformed;
}
