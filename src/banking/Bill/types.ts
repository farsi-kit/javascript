/** Bill categories in Persian. */
export type BillTypes =
  | 'آب'
  | 'برق'
  | 'گاز'
  | 'تلفن ثابت'
  | 'تلفن همراه'
  | 'عوارض شهرداری'
  | 'سازمان مالیات'
  | 'جرایم راهنمایی و رانندگی'
  | 'unknown';

/** Bill categories by service digit. */
export interface BillTypesModel {
  [key: number]: BillTypes;
}

/** Currency of the calculated amount. */
export type Currency = 'toman' | 'rial';

/** Identifiers read from a barcode. */
export interface BillBarcodeModel {
  billId: number;
  paymentId: number;
}

/** Complete result of a bill calculation. */
export interface BillResult {
  /** Amount in the selected currency. */
  amount: number;
  /** Bill category, or unknown. */
  type: string;
  /** Barcode built from both identifiers. */
  barcode: string;
  /** Whether both identifiers are valid. */
  isValid: boolean;
  /** Whether the bill identifier is valid. */
  isValidBillId: boolean;
  /** Whether the payment identifier matches the bill. */
  isValidBillPayment: boolean;
}

/** Input of the Bill class. Pass both identifiers or a barcode. */
export interface BillParams {
  billId?: number;
  paymentId?: number;
  currency?: Currency;
  barcode?: string;
}
