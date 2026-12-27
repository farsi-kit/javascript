/** Matches IR followed by 24 digits. */
export const shebaPattern: RegExp = /IR[0-9]{24}/;

/** Captures the three-digit bank code of a Sheba number. */
export const shebaPatternCode: RegExp = /IR[0-9]{2}([0-9]{3})[0-9]{19}/;
