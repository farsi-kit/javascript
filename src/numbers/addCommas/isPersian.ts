const faAlphabet: string = 'ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی';
const faNumber: string = '۰۱۲۳۴۵۶۷۸۹';
const faShortVowels: string = 'َُِ';
const faOthers: string = '‌آاً';
const faMixedWithArabic: string = 'ًٌٍَُِّْٰٔءك‌ةۀأإيـئؤ،';
const faText: string = faAlphabet + faNumber + faShortVowels + faOthers;
const faComplexText: string = faText + faMixedWithArabic;

const TRIM_REGEX: RegExp = /["'-+()؟\s.]/g;

/** Check the remaining characters after removing punctuation and optional trim characters. */
export const isPersian = (
  str: string,
  isComplex: boolean = false,
  trimPattern: RegExp = TRIM_REGEX,
): boolean => {
  const text = str.replace(trimPattern, '');
  const faRegex = isComplex ? faComplexText : faText;

  return new RegExp(`^[${faRegex}]+$`).test(text);
};
