import { KitError } from '../../_internal/kitError.js';
import { carHandler } from '../carHandler/carHandler.js';
import { motorcycleHandler } from '../motorcycleHandler/motorcycleHandler.js';
import type { NormalizedPlate, PlateResultApi } from '../types.js';

/**
 * Choose carHandler or motorcycleHandler from the number of digits.
 *
 * @category Vehicle
 * @param plate - Separate digits and letter.
 * @returns The matching handler.
 * @throws KitError if the plate does not have 7 or 8 digits.
 * @example
 * ```ts
 * getPlateHandler({ numbers: '1214547', char: 'ب' }) === carHandler // true
 * ```
 */
export function getPlateHandler(
  plate: NormalizedPlate,
): (plate: NormalizedPlate) => PlateResultApi {
  // biome-ignore lint/suspicious/noImplicitAnyLet: The type is inferred from the assignments below.
  let handler;
  if (plate.numbers?.length === 7) {
    handler = carHandler;
  } else if (plate.numbers?.length === 8) {
    handler = motorcycleHandler;
  } else {
    throw new KitError('Plate', `plate must be 7 or 8 digits long, but ${plate.numbers.length}`);
  }

  return handler;
}
