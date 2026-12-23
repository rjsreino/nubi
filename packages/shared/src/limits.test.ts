import { describe, expect, it } from 'vitest';
import { AI_LIMITS, DAY_STARTS_AT_HOUR, LEVEL_MAX, NIGHT_STARTS_AT_HOUR } from './limits.js';

describe('AI limits', () => {
  it('are never looser at night than in the day', () => {
    expect(AI_LIMITS.night.brightness).toBeLessThanOrEqual(AI_LIMITS.day.brightness);
    expect(AI_LIMITS.night.volume).toBeLessThanOrEqual(AI_LIMITS.day.volume);
  });

  it('stay inside the 0 to 100 range', () => {
    for (const period of [AI_LIMITS.day, AI_LIMITS.night]) {
      expect(period.brightness).toBeLessThanOrEqual(LEVEL_MAX);
      expect(period.volume).toBeLessThanOrEqual(LEVEL_MAX);
    }
  });

  it('night starts after day', () => {
    expect(NIGHT_STARTS_AT_HOUR).toBeGreaterThan(DAY_STARTS_AT_HOUR);
  });
});
