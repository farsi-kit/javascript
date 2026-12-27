/** A digit transformation with string input and output by default. */
export type DigitsConverter<I = string, O = string> = (value: I) => O;
