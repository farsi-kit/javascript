/** Remaining time split into units. */
export type RemainingTime = {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

/** Persian text output. */
export type ToString = { toString: () => string };

/** Whether the date has passed. */
export type IsFinished = { isFinished: boolean };
