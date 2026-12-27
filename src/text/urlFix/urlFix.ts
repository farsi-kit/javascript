/**
 * Decode percent-encoded Persian characters in a URL.
 *
 * @category Text
 * @param url - An encoded URL.
 * @param separator - Replacement for the first space in the decoded URL.
 * @returns The decoded URL, or undefined for empty input.
 * @throws URIError if the URL contains a malformed escape sequence.
 * @example
 * ```ts
 * urlFix('https://fa.wikipedia.org/wiki/%D8%AF%DB%8C%D8%A7%DA%A9%D9%88') // 'https://fa.wikipedia.org/wiki/دیاکو'
 * ```
 */
export function urlFix(url?: string, separator?: string): string | undefined {
  if (!url) return;
  url = decodeURIComponent(url);

  if (separator) return url.replace(' ', separator);

  return url;
}
