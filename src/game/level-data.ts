import { BRICK_COLUMNS, TOP_ZONE_ROWS } from "./config";

export type BrickCell = {
  hp: number;
  tint: number;
  value: number;
};

// Outer index = top-zone slot (row 0 = topmost), inner index = column.
// Only the top zone is defined; the bottom zone starts empty.
export type LevelLayout = BrickCell[][];

const BRICK_TIER_COLORS = [
  0xff6b6b,
  0xff9f43,
  0xf6e05e,
  0x48db7f,
  0x34ace0,
  0x706fd3,
  0xe056fd,
];

export const LEVELS: LevelLayout[] = [
  Array.from({ length: TOP_ZONE_ROWS }, (_, row) =>
    Array.from({ length: BRICK_COLUMNS }, (_, col) => ({
      hp: 1,
      tint: BRICK_TIER_COLORS[(row + col) % BRICK_TIER_COLORS.length],
      value: ((row + col) % BRICK_TIER_COLORS.length) + 1,
    })),
  ),
];
