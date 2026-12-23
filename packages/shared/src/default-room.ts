// SPEC section 4: the default room is version 0.
// Typed as RoomState once the RoomState format exists (Reino's attempt first).
export const DEFAULT_ROOM_VERSION = 0;

export const DEFAULT_ROOM = {
  colour: '#FFE8C7',
  brightness: 60,
  sound: null,
  volume: 20,
} as const;
