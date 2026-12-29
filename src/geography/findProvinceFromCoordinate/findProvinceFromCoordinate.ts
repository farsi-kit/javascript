import { KitError } from '../../_internal/kitError.js';
import { GeoJSONData } from './irGeoJSON.js';
import { pointInPolygon } from './pointInPolygon.js';
import type { GeoJSONFeature, Point, Province } from './types.js';

/**
 * Find the Iranian province that contains a coordinate.
 *
 * Importing this function adds the boundary data to the bundle.
 *
 * @category Geography
 * @param pointToCheck - Longitude and latitude in decimal degrees.
 * @returns The province name in Persian and English.
 * @throws KitError if no province contains the point.
 * @example
 * ```ts
 * findProvinceFromCoordinate({ latitude: 35.6892, longitude: 51.389 }).fa // 'تهران'
 * ```
 */
export const findProvinceFromCoordinate = (pointToCheck: Point): Province => {
  let foundProvince: GeoJSONFeature | undefined;
  for (let index = 0; index < GeoJSONData.features.length; index++) {
    const province = GeoJSONData.features[index];
    const provinceGeometryCoords = province.geometry.coordinates[0][0];
    const isInsideProvince = pointInPolygon(provinceGeometryCoords, pointToCheck);
    if (isInsideProvince) {
      foundProvince = province;
      break;
    }
  }
  if (foundProvince) {
    return {
      fa: foundProvince.properties.name || '',
      en: foundProvince.properties['name:en'] || '',
    };
  } else {
    throw new KitError(
      'findProvinceFromCoordinate',
      'Could not find province based on provided coordinates!',
    );
  }
};
