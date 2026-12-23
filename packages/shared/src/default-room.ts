import type { RoomState } from './room-state.js';

// SPEC section 4: the default room is version 0.
export const DEFAULT_ROOM_VERSION = 0;

export const DEFAULT_ROOM: Readonly<RoomState> = Object.freeze({
  colour: '#FFE8C7',
  brightness: 60,
  sound: null,
  volume: 20,
});
