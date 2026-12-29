import { expect, it } from 'vitest';
import { findProvinceFromCoordinate } from './findProvinceFromCoordinate.js';
import { pointInPolygon } from './pointInPolygon.js';

it("should throw an error when there isn't any coordinate", () => {
  expect(() => {
    findProvinceFromCoordinate({
      longitude: 1,
      latitude: 2,
    });
  }).toThrow();
});

it('Should return the correct province for a given coordinate', () => {
  const pointToCheck = { longitude: 51.38897, latitude: 35.6892 };

  const { fa, en } = findProvinceFromCoordinate(pointToCheck);

  expect(fa).toBe('تهران');
  expect(en).toBe('Tehran');
});

it('Should return the correct province for a coordinate in Isfahan', () => {
  const pointToCheck = { longitude: 51.666, latitude: 32.6546 };

  const { fa, en } = findProvinceFromCoordinate(pointToCheck);

  expect(fa).toBe('اصفهان');
  expect(en).toBe('Esfahan');
});

it('describes a point outside Iran', () => {
  expect(() => findProvinceFromCoordinate({ longitude: 0, latitude: 0 })).toThrow(
    'Could not find province based on provided coordinates!',
  );
});

it('tests a point against a polygon', () => {
  const square = [
    [0, 0],
    [0, 2],
    [2, 2],
    [2, 0],
  ];
  expect(pointInPolygon(square, { longitude: 1, latitude: 1 })).toBe(true);
  expect(pointInPolygon(square, { longitude: 3, latitude: 1 })).toBe(false);
});
