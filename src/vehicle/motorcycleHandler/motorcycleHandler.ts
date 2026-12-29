import { plateDataset } from '../plateDataset.js';
import type {
  NormalizedPlate,
  PlateResultApi,
  PlateResultApiTypeString,
  PlateResultMotorcycleDetailModel,
} from '../types.js';

/**
 * Read a motorcycle plate with eight digits.
 *
 * @category Vehicle
 * @param plate - Digits of the plate.
 * @returns Plate details. Unknown provinces are null.
 * @example
 * ```ts
 * motorcycleHandler({ numbers: '12145478', char: undefined }).template // '121-45478'
 * ```
 */
export function motorcycleHandler(plate: NormalizedPlate): PlateResultApi {
  const provinceCode = +plate.numbers.slice(0, 3);
  const type: PlateResultApiTypeString = 'Motorcycle';
  const template = `${provinceCode}-${plate.numbers.slice(3)}`;

  const province = plateDataset.Motorcycle[provinceCode];
  const details: PlateResultMotorcycleDetailModel = {
    digits: plate.numbers.slice(3),
    provinceCode: provinceCode.toString(),
  };

  return {
    type,
    template,
    province: province || null,
    details,
    category: null,
  };
}
