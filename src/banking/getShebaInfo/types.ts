/** Account number extracted from a Sheba number. */
export interface ShebaProcess {
  normal: string;
  formatted: string;
}

/** Bank fields shared by both results. */
type ShebaBaseResult = {
  name: string;
  code: string;
  nickname: string;
  persianName: string;
};

/** Result for banks with a known account number layout. */
export type ShebaResultWithAccountNumber = ShebaBaseResult & {
  accountNumber: string;
  accountNumberAvailable: true;
  formattedAccountNumber: string;
};

/** Result for banks without a known account number layout. */
export type ShebaResultWithoutAccountNumber = ShebaBaseResult & {
  accountNumberAvailable: false;
};

/** Bank names with an optional account number extractor. */
export type ShebaMapValue =
  | {
      nickname: string;
      name: string;
      persianName: string;
    }
  | {
      nickname: string;
      name: string;
      persianName: string;
      process: (str: string) => ShebaProcess;
    };
