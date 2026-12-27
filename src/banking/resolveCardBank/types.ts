/** Display metadata for a supported card issuer. */
export interface CardBank {
  /** Stable identifier for the issuer. */
  readonly bankId: string;
  /** Persian name in the display catalog. */
  readonly title: string;
  /** Six- or eight-digit issuer prefixes. */
  readonly cardBins: readonly string[];
}
