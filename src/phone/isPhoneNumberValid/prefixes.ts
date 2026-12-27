import {
  Aptel,
  Espadan,
  Irancell,
  Kish,
  MCI,
  RightTel,
  ShatelMobile,
  Taliya,
} from '../phoneNumberDetail/operators.js';

export const prefixes: string[] = [
  ...Object.keys(MCI),
  ...Object.keys(Taliya),
  ...Object.keys(RightTel),
  ...Object.keys(Irancell),
  ...Object.keys(ShatelMobile),
  ...Object.keys(Aptel),
  ...Object.keys(Kish),
  ...Object.keys(Espadan),
];
