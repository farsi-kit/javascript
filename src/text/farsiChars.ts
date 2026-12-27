/** Persian letters. */
export const faAlphabet: string = 'ابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی';

/** Persian digits. */
export const faNumber: string = '۰۱۲۳۴۵۶۷۸۹';

/** Short vowel marks. */
export const faShortVowels: string = 'َُِ';

/** Half-space, alef with madda and tanvin. */
export const faOthers: string = '‌آاً';

/** Arabic characters that are common in Persian text. */
export const faMixedWithArabic: string = 'ًٌٍَُِّْٰٔءك‌ةۀأإيـئؤ،';

/** Characters accepted in the default mode of isPersian. */
export const faText: string = faAlphabet + faNumber + faShortVowels + faOthers;

/** Characters accepted in the complex mode of isPersian. */
export const faComplexText: string = faText + faMixedWithArabic;

/** Punctuation and whitespace that isPersian ignores by default. */
export const TRIM_REGEX: RegExp = /["'-+()؟\s.]/g;
