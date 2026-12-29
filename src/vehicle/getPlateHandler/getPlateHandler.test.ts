import { expect, it } from 'vitest';
import { KitError } from '../../_internal/kitError.js';
import { carHandler } from '../carHandler/carHandler.js';
import { motorcycleHandler } from '../motorcycleHandler/motorcycleHandler.js';
import { getPlateHandler } from './getPlateHandler.js';

it('chooses a handler from the number of digits', () => {
  expect(getPlateHandler({ numbers: '1214547', char: 'ب' })).toBe(carHandler);
  expect(getPlateHandler({ numbers: '12145478', char: undefined })).toBe(motorcycleHandler);
});

it('throws for any other length', () => {
  const call = () => getPlateHandler({ numbers: '121454789', char: undefined });
  expect(call).toThrow(KitError);
  expect(call).toThrow('plate must be 7 or 8 digits long, but 9');
});
