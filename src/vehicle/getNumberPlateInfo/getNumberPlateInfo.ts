import { getPlateInfo } from '../getPlateInfo/getPlateInfo.js';
import { isPlateValid } from '../isPlateValid/isPlateValid.js';
import type { PlateOptions, PlateResult } from '../types.js';
import { normalizePlate } from './normalizePlate.js';

/**
 * Read and validate a car or motorcycle plate.
 *
 * @category Vehicle
 * @param plate - Plate text, or an object with number and char. Digits must be ASCII.
 * @returns Plate details and whether the plate is valid.
 * @throws KitError if the plate does not have 7 or 8 digits.
 * @example
 * ```ts
 * getNumberPlateInfo('12ب14547').isValid // true
 * ```
 */
export function getNumberPlateInfo(plate: PlateOptions): PlateResult {
  const normalizedPlate = normalizePlate(plate);
  const info = getPlateInfo(normalizedPlate);
  const isValid = isPlateValid(info, normalizedPlate.numbers);

  return {
    info,
    isValid,
  };
}
