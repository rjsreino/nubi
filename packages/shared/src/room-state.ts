import { z } from 'zod';
import { LEVEL_MAX, LEVEL_MIN } from './limits.js';
import { SOUNDS } from './sounds.js';

// SPEC section 4: always the complete room state, never a change.

const Level = z.int().min(LEVEL_MIN).max(LEVEL_MAX);

export const RoomState = z.strictObject({
  // Accept either case, store uppercase, so wanted and reported compare as equal strings.
  colour: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .transform((value) => value.toUpperCase()),
  brightness: Level,
  // The key is required; `null` means silence.
  sound: z.enum(SOUNDS).nullable(),
  volume: Level,
});

export type RoomState = z.infer<typeof RoomState>;
