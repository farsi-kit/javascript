import type { PlateResultApi } from '../types.js';
import { isPlateNumberValid } from './isPlateNumberValid.js';

/**
 * Check the digits, province and car category of a plate.
 *
 * @category Vehicle
 * @param plateInfo - Result of getPlateInfo.
 * @param plateNumber - Digits of the plate.
 * @returns True if every digit except the last is nonzero and the plate codes are known.
 * @example
 * ```ts
 * isPlateValid(getPlateInfo({ numbers: '1214547', char: 'ب' }), '1214547') // true
 * ```
 */
export function isPlateValid(plateInfo: PlateResultApi, plateNumber: string): boolean {
  if (!isPlateNumberValid(plateNumber)) {
    return false;
  }

  if (plateInfo.type === 'Car' && !plateInfo?.category) {
    return false;
  }

  return !!plateInfo?.province;
}
