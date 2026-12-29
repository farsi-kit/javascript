import { isString } from '../../_internal/typeGuards.js';
import type { NormalizedPlate, PlateOptions } from '../types.js';

/** Separate the digits and letter of a plate. */
export const normalizePlate = (plate: PlateOptions): NormalizedPlate => {
  // biome-ignore lint/suspicious/noImplicitAnyLet: The type is inferred from the assignments below.
  let char;
  // biome-ignore lint/suspicious/noImplicitAnyLet: The type is inferred from the assignments below.
  let plateNumbers;

  const nonDigitRegex = /\D/g;

  if (isString(plate)) {
    char = plate.match(nonDigitRegex)?.join('');
    plateNumbers = plate.replace(nonDigitRegex, '');
  } else {
    char = plate?.char;
    plateNumbers = plate.number.replace(nonDigitRegex, '');
  }

  return {
    char,
    numbers: plateNumbers,
  };
};
