/** A province or city with its code. */
export interface IProvince {
  code: number | string;
  city: string;
}

/** A city with its national ID prefixes and province code. */
export interface INationalId extends IProvince {
  parentCode: number;
}

/** City, province and prefixes of a national ID. */
export interface IPlaceByNationalId {
  codes: number[] | string[];
  city: string;
  province: string;
}
