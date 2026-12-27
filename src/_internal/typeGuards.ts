// biome-ignore-all lint/suspicious/noExplicitAny: Match the original type guard signatures.
/** Return the lower-case object tag used by the archived type guards. */
export function kindOf(value: any): string {
  return Object.prototype.toString.call(value).slice(8, -1).toLowerCase();
}

/** Match the String tag, including boxed strings. */
export function isString(value: any): value is string {
  return kindOf(value) === 'string';
}

/** Match the Number tag, including boxed numbers. */
export function isNumber(value: any): value is number {
  return kindOf(value) === 'number';
}

/** Recognize the Error tag, including errors from another realm. */
export const isError = (input: unknown): input is Error => {
  return kindOf(input) === 'error';
};
