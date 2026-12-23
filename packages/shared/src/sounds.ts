// SPEC section 4. [OPEN 9]: the list is not reviewed yet.
// `null` (silence) is not in this list; the room state format allows it separately.
export const SOUNDS = ['rain', 'ocean', 'fireplace', 'brown_noise'] as const;

export type Sound = (typeof SOUNDS)[number];
