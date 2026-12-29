import { getPlateHandler } from '../getPlateHandler/getPlateHandler.js';
import type { NormalizedPlate, PlateResultApi } from '../types.js';

/**
 * Read a plate that is already split into digits and a letter.
 *
 * @category Vehicle
 * @param plate - Separate digits and letter.
 * @returns Plate details without validation.
 * @throws KitError if the plate does not have 7 or 8 digits.
 * @example
 * ```ts
 * getPlateInfo({ numbers: '1214547', char: 'ب' }).type // 'Car'
 * ```
 */
export function getPlateInfo(plate: NormalizedPlate): PlateResultApi {
  const getInfo = getPlateHandler(plate);
  return getInfo(plate);
}
