import { billTypes } from './billTypes.js';
import type {
  BillBarcodeModel,
  BillParams,
  BillResult,
  BillTypes,
  BillTypesModel,
  Currency,
} from './types.js';

/**
 * Read and validate an Iranian utility bill.
 *
 * @category Banking
 * @example
 * ```ts
 * new Bill({ billId: 7748317800142, paymentId: 1770160 }).getResult().isValid // true
 * ```
 */
export class Bill {
  private readonly barcode: string | null;
  private readonly currency: Currency;
  private readonly billTypes: BillTypesModel;
  private billId: number | null;
  private billPayment: number | null;

  /** Store the identifiers only if both are provided. The currency defaults to toman. */
  constructor({ billId, paymentId, currency, barcode }: BillParams) {
    this.barcode = barcode || null;
    this.currency = currency || 'toman';
    this.billId = null;
    this.billPayment = null;
    this.billTypes = billTypes;

    if (billId && paymentId) {
      this.setId(billId);
      this.setPaymentId(paymentId);
    }
  }

  /** Set the bill identifier. */
  private setId(billId: number): void {
    this.billId = billId;
  }

  /** Set the payment identifier. */
  private setPaymentId(billPayment: number): void {
    this.billPayment = billPayment;
  }

  /** Get the amount in the selected currency. */
  public getAmount(): number {
    // biome-ignore lint/suspicious/noDoubleEquals: Keep the original comparison.
    const currency = this.currency == 'rial' ? 1000 : 100;
    // biome-ignore lint/correctness/useParseIntRadix: Keep the original parsing, including prefixes such as 0x.
    const amount = parseInt(`${this.billPayment}`.slice(0, -5)) * currency;

    return amount;
  }

  /** Get the category from the second to last digit of the bill identifier. */
  public getBillType(): BillTypes {
    return this.billTypes[Number(String(this.billId)?.slice(-2, -1))] ?? 'unknown';
  }

  /** Join both identifiers with three zeroes. */
  public getBarcode(): string {
    // biome-ignore lint/style/useTemplate: Keep the original concatenation and coercion order.
    return this.billId + '000' + this.billPayment;
  }
  /** Read both identifiers from the given barcode or the one passed to the constructor. */
  public findByBarcode(barcode?: string): BillBarcodeModel {
    const $barcode = (barcode || this.barcode) as string;

    return {
      billId: Number($barcode.slice(0, 13)),
      paymentId: Number($barcode.slice(16, 26)),
    };
  }

  /** Check both control digits of the payment identifier. */
  public verificationBillPayment(): boolean {
    const billId = `${this.billId}`;
    let paymentId = `${this.billPayment}`;

    let result = false;
    if (!paymentId || paymentId.length < 6) {
      return result;
    }
    // biome-ignore lint/style/useTemplate: Keep the original concatenation and coercion order.
    const firstControlBit = paymentId.charAt(paymentId.length - 2) + '';
    // biome-ignore lint/style/useTemplate: Keep the original concatenation and coercion order.
    const secondControlBit = paymentId.charAt(paymentId.length - 1) + '';
    paymentId = paymentId.slice(0, paymentId.length - 2);
    result =
      this.CalTheBit(paymentId) === Number(firstControlBit) &&
      this.CalTheBit(billId + paymentId + firstControlBit) === Number(secondControlBit);

    return result;
  }

  /** Check the control digit and category of the bill identifier. */
  public verificationBillId(): boolean {
    let newBillId = `${this.billId}`;

    let result = false;
    if (!newBillId || newBillId.length < 6) {
      return false;
    }
    const controlBit = newBillId.slice(-1);
    newBillId = newBillId.slice(0, newBillId.length - 1);

    const $result = this.CalTheBit(newBillId);
    result = $result === Number(controlBit);

    const billType = this.getBillType();

    return result && billType !== 'unknown';
  }

  /** Calculate a control digit with weights from 2 to 7 modulo 11. */
  private CalTheBit(num: string): number {
    let sum = 0;
    let Base = 2;
    for (let i = 0; i < num.length; i++) {
      if (Base === 8) {
        Base = 2;
      }
      const subString = num.substring(num.length - 1 - i, num.length - i);
      sum += Number(subString) * Base;
      Base++;
    }
    sum %= 11;
    if (sum < 2) sum = 0;
    else sum = 11 - sum;
    return sum;
  }

  /** Check both identifiers. */
  public verificationBill(): boolean {
    return this.verificationBillPayment() && this.verificationBillId();
  }

  /** Get the amount, category, barcode and all checks. */
  public getResult(): BillResult {
    return {
      amount: this.getAmount(),
      type: this.getBillType(),
      barcode: this.getBarcode(),
      isValid: this.verificationBill(),
      isValidBillId: this.verificationBillId(),
      isValidBillPayment: this.verificationBillPayment(),
    };
  }
}
