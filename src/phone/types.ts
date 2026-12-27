/** Metadata for the allocation of an Iranian mobile prefix, independent of the current subscriber. */
export interface OperatorModel {
  /** Provinces associated with the prefix. May be empty. */
  province: string[];
  /** Base region or nationwide designation. */
  base: string;
  /** Optional product label, such as TD-LTE. */
  model?: string;
  /** Original operator name in Persian. */
  operator: string;
  /** Supported SIM plans. */
  type: ('permanent' | 'credit')[];
}
