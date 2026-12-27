import { NationalIdJSON } from './cities.js';
import { ProvincesJSON } from './provinces.js';
import type { INationalId, IPlaceByNationalId, IProvince } from './types.js';

/**
 * Find the city and province that issued a national ID.
 *
 * @category Identity
 * @param nationalId - Ten ASCII digits. The checksum is not checked.
 * @returns The place, null if it is unknown or the length is wrong, or undefined for empty input.
 * @example
 * ```ts
 * getPlaceByIranNationalId('0499370899')?.city // 'شهرری'
 * ```
 */
export function getPlaceByIranNationalId(
  nationalId?: string,
): IPlaceByNationalId | null | undefined {
  if (!nationalId) return;

  if (nationalId && nationalId.length === 10) {
    const code = nationalId.toString().substring(0, 3);
    const find = (NationalIdJSON as INationalId[]).filter((row) =>
      row.code.toString().includes(code),
    );

    if (find.length) {
      const findProvinces = (ProvincesJSON as IProvince[]).filter(
        (province) => province.code === find[0].parentCode,
      );
      const code = find[0].code.toString();

      return {
        city: find[0].city,
        province: findProvinces.length ? findProvinces[0].city : 'unknown',
        codes: code.includes('-') ? code.split('-') : [code],
      };
    } else {
      return null;
    }
  } else {
    return null;
  }
}
