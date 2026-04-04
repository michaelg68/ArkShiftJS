import Phaser from "phaser";
import { Brick } from "./Brick";
import {
  BOTTOM_ZONE_START_Y,
  BRICK_COLUMNS,
  BRICK_GAP,
  BRICK_HEIGHT,
  BRICK_WIDTH,
  TOP_ZONE_ROWS,
  TOP_ZONE_START_Y,
  TOTAL_SLOT_ROWS,
} from "../config";
import type { LevelLayout } from "../level-data";

export class BrickField {
  public readonly group: Phaser.Physics.Arcade.StaticGroup;

  // columns[colIndex][slotIndex]: slot 0 is topmost in the top zone,
  // slot TOTAL_SLOT_ROWS-1 is bottommost in the bottom zone.
  private columns: (Brick | null)[][];
  private startX = 0;

  // Per-column cooldown after a shift to prevent the same column firing twice
  // in one physics step when bricks teleport into the ball's path.
  private shiftCooldowns = new Set<number>();

  constructor(private scene: Phaser.Scene) {
    this.group = this.scene.physics.add.staticGroup();
    this.columns = [];
  }

  load(level: LevelLayout): void {
    this.group.clear(true, true);
    this.shiftCooldowns.clear();

    this.columns = Array.from({ length: BRICK_COLUMNS }, () =>
      Array<Brick | null>(TOTAL_SLOT_ROWS).fill(null),
    );

    const totalWidth = BRICK_COLUMNS * BRICK_WIDTH + (BRICK_COLUMNS - 1) * BRICK_GAP;
    this.startX = (this.scene.scale.width - totalWidth) / 2 + BRICK_WIDTH / 2;

    for (let row = 0; row < level.length && row < TOP_ZONE_ROWS; row++) {
      for (let col = 0; col < BRICK_COLUMNS; col++) {
        const cell = level[row]?.[col];
        if (!cell) continue;

        const pos = this.slotToPosition(col, row);
        const brick = new Brick(this.scene, pos.x, pos.y, cell.hp, cell.tint, cell.value);
        this.group.add(brick);
        this.columns[col][row] = brick;
      }
    }
  }

  // Called when the ball touches any brick.  Rotates the owning column upward:
  // every brick moves one slot toward the top, and the brick that was at slot 0
  // wraps around to slot TOTAL_SLOT_ROWS-1 (bottom of the bottom zone).
  shiftColumn(hitBrick: Brick): void {
    let colIndex = -1;
    for (let c = 0; c < this.columns.length; c++) {
      if (this.columns[c].includes(hitBrick)) {
        colIndex = c;
        break;
      }
    }
    if (colIndex === -1 || this.shiftCooldowns.has(colIndex)) return;

    this.shiftCooldowns.add(colIndex);
    this.scene.time.delayedCall(150, () => this.shiftCooldowns.delete(colIndex));

    const column = this.columns[colIndex];

    // Rotate the ring: save slot 0, shift everything down by one index, wrap.
    const top = column[0];
    for (let s = 0; s < TOTAL_SLOT_ROWS - 1; s++) {
      column[s] = column[s + 1];
    }
    column[TOTAL_SLOT_ROWS - 1] = top;

    // Teleport each brick to its new physical position.
    for (let s = 0; s < TOTAL_SLOT_ROWS; s++) {
      const brick = column[s];
      if (!brick) continue;
      const pos = this.slotToPosition(colIndex, s);
      (brick.body as Phaser.Physics.Arcade.StaticBody).reset(pos.x, pos.y);
    }
  }

  private slotToPosition(col: number, slot: number): { x: number; y: number } {
    const x = this.startX + col * (BRICK_WIDTH + BRICK_GAP);
    const y =
      slot < TOP_ZONE_ROWS
        ? TOP_ZONE_START_Y + BRICK_HEIGHT / 2 + slot * (BRICK_HEIGHT + BRICK_GAP)
        : BOTTOM_ZONE_START_Y + BRICK_HEIGHT / 2 + (slot - TOP_ZONE_ROWS) * (BRICK_HEIGHT + BRICK_GAP);
    return { x, y };
  }
}
