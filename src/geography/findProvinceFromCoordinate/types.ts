/** A coordinate in decimal degrees. */
export interface Point {
  longitude: number;
  latitude: number;
}

/** A province boundary with its names. */
export interface GeoJSONFeature {
  properties: Record<string, string | undefined>;
  geometry: {
    type: string;
    coordinates: object;
  };
}

/** Province name in Persian and English. */
export interface Province {
  fa: string;
  en: string;
}
