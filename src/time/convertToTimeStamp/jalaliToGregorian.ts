/** Convert a Jalali date to a Gregorian year, month and day. */
export function jalaliToGregorian(
  jYear: number,
  jMonth: number,
  jDay: number,
): [number, number, number] {
  const div = (a: number, b: number): number => Math.floor(a / b);

  const jy = jYear + 1595;
  let days =
    -355668 +
    365 * jy +
    div(jy, 33) * 8 +
    div((jy % 33) + 3, 4) +
    jDay +
    (jMonth < 7 ? (jMonth - 1) * 31 : (jMonth - 7) * 30 + 186);

  let gy = 400 * div(days, 146097);
  days %= 146097;
  if (days > 36524) {
    gy += 100 * div(--days, 36524);
    days %= 36524;
    if (days >= 365) days++;
  }
  gy += 4 * div(days, 1461);
  days %= 1461;
  if (days > 365) {
    gy += div(days - 1, 365);
    days = (days - 1) % 365;
  }
  let gd = days + 1;

  const isLeap = (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
  const monthLengths = [0, 31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let gm = 0;
  for (; gm < 13 && gd > monthLengths[gm]; gm++) {
    gd -= monthLengths[gm];
  }

  return [gy, gm, gd];
}
