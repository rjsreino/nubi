// SPEC section 8, "Limits". These are the values Nubi (the AI) may send.
// A user's own slider may use 0 to 100 at any hour.

/** Local hour at which Nubi's day limits start. Night runs from NIGHT_STARTS_AT to DAY_STARTS_AT. */
export const DAY_STARTS_AT_HOUR = 7;
export const NIGHT_STARTS_AT_HOUR = 22;

export const AI_LIMITS = {
  day: { brightness: 100, volume: 60 },
  night: { brightness: 60, volume: 30 },
} as const;

/** Range for brightness and volume in any room state, whoever set it. */
export const LEVEL_MIN = 0;
export const LEVEL_MAX = 100;
