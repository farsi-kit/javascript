import { plateDataset } from '../plateDataset.js';
import type {
  NormalizedPlate,
  PlateResultApi,
  PlateResultApiTypeString,
  PlateResultDetailModel,
} from '../types.js';

/**
 * Read a car plate with seven digits.
 *
 * @category Vehicle
 * @param plate - Separate digits and letter.
 * @returns Plate details. Unknown provinces are null.
 * @example
 * ```ts
 * carHandler({ numbers: '1214547', char: 'ب' }).province // 'مرکزی'
 * ```
 */
export function carHandler(plate: NormalizedPlate): PlateResultApi {
  const provinceCode = +plate.numbers.slice(5, 7);
  const type: PlateResultApiTypeString = 'Car';
  const template = `${plate.numbers.slice(0, 2)}${plate.char ? plate.char : null}${plate.numbers.slice(
    2,
    5,
  )}ایران${provinceCode}`;

  const province = plateDataset.Car[provinceCode];
  const category = plate.char ? plateDataset.Category[plate.char] : null;
  const details: PlateResultDetailModel = {
    firstTwoDigits: plate.numbers.slice(0, 2),
    plateCharacter: plate.char || null,
    nextThreeDigits: plate.numbers.slice(2, 5),
    provinceCode: provinceCode.toString(),
  };

  return {
    type,
    template,
    details,
    province: province || null,
    category,
  };
}
