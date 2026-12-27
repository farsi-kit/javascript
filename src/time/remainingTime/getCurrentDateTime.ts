/** Get the current date. Kept separate so tests can replace it. */
export const getCurrentDateTime = (): Date => new Date(Date.now());
