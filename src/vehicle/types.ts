/** Plate details with the validation result. */
export interface PlateResult {
  info: PlateResultApi;
  isValid: boolean;
}

/** Plate number with an optional letter. */
export interface PlateApi {
  number: string;
  char?: string;
}

/** Supported vehicles. Exported as a type only. */
export enum PlateTypes {
  Car = 1,
  Motorcycle = 2,
}

/** Name of a supported vehicle. */
export type PlateResultApiTypeString = keyof typeof PlateTypes;

/** Parts of a car plate. */
export interface PlateResultDetailModel {
  firstTwoDigits: string;
  plateCharacter: string | null;
  nextThreeDigits: string;
  provinceCode: string;
}

/** Parts of a motorcycle plate. */
export interface PlateResultMotorcycleDetailModel {
  digits: string;
  provinceCode: string;
}

/** Plate type, province, category and parts. */
export interface PlateResultApi {
  template: string;
  province: string | null;
  type: PlateResultApiTypeString;
  details: PlateResultDetailModel | PlateResultMotorcycleDetailModel;
  category: string | null;
}

/** Plate text or an object with separate fields. */
export type PlateOptions = string | PlateApi;

/** Digits and letter of a plate. */
export interface NormalizedPlate {
  numbers: string;
  char: string | undefined;
}
