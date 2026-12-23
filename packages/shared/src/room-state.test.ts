import { describe, expect, it } from 'vitest';
import { DEFAULT_ROOM } from './default-room.js';
import { RoomState } from './room-state.js';

const valid = { colour: '#FF9A4D', brightness: 25, sound: 'rain', volume: 20 };

describe('RoomState', () => {
  it('accepts the example from SPEC section 4', () => {
    expect(RoomState.parse(valid)).toEqual(valid);
  });

  it('accepts null as silence', () => {
    expect(RoomState.safeParse({ ...valid, sound: null }).success).toBe(true);
  });

  it('stores lowercase colours as uppercase', () => {
    expect(RoomState.parse({ ...valid, colour: '#ff9a4d' }).colour).toBe('#FF9A4D');
  });

  it('accepts the edges 0 and 100', () => {
    expect(RoomState.safeParse({ ...valid, brightness: 0, volume: 100 }).success).toBe(true);
  });

  it.each(['#FFF', 'FF9A4D', '#GG9A4D', 'orange', '#FF9A4D0'])('rejects colour %s', (colour) => {
    expect(RoomState.safeParse({ ...valid, colour }).success).toBe(false);
  });

  it.each([101, -1, 2.5, Number.NaN, '50'])('rejects level %s', (level) => {
    expect(RoomState.safeParse({ ...valid, brightness: level }).success).toBe(false);
    expect(RoomState.safeParse({ ...valid, volume: level }).success).toBe(false);
  });

  it('rejects an unknown sound', () => {
    expect(RoomState.safeParse({ ...valid, sound: 'thunder' }).success).toBe(false);
  });

  it('rejects a missing sound, because silence must be said with null', () => {
    const withoutSound = { colour: '#FF9A4D', brightness: 25, volume: 20 };
    expect(RoomState.safeParse(withoutSound).success).toBe(false);
  });

  it('rejects extra fields', () => {
    expect(RoomState.safeParse({ ...valid, mood: 'calm' }).success).toBe(false);
  });

  it('rejects a change instead of a complete state', () => {
    expect(RoomState.safeParse({ brightness: 35 }).success).toBe(false);
  });

  it('passes the default room unchanged', () => {
    expect(RoomState.parse(DEFAULT_ROOM)).toEqual(DEFAULT_ROOM);
  });
});
