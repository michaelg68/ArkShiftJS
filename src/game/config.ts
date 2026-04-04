export const GAME_WIDTH = 480;
export const GAME_HEIGHT = 800;

export const ARENA_PADDING = 24;
export const TOP_GUTTER = 70;

export const BALL_RADIUS = 9;
export const BALL_SPEED = 360;
export const MIN_BALL_HORIZONTAL_SPEED = 90;
export const PADDLE_SPEED = 520;

export const BRICK_COLUMNS = 6;
export const BRICK_WIDTH = 64;
export const BRICK_HEIGHT = 28;
export const BRICK_GAP = 8;

// Each column is a ring of TOTAL_SLOT_ROWS positions.
// Slots 0..TOP_ZONE_ROWS-1  live in the top field (above the paddle).
// Slots TOP_ZONE_ROWS..TOTAL_SLOT_ROWS-1 live in the bottom field (below the paddle).
export const TOP_ZONE_ROWS = 5;
export const BOTTOM_ZONE_ROWS = 5;
export const TOTAL_SLOT_ROWS = TOP_ZONE_ROWS + BOTTOM_ZONE_ROWS;

export const TOP_ZONE_START_Y = TOP_GUTTER + 10;   // 80
export const PADDLE_Y = 550;
export const BOTTOM_ZONE_START_Y = 612;
