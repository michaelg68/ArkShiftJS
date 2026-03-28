import Phaser from "phaser";
import { Brick } from "./Brick";
import {
  BRICK_COLUMNS,
  BRICK_GAP,
  BRICK_HEIGHT,
  BRICK_WIDTH,
  TOP_GUTTER,
} from "../config";
import type { LevelLayout } from "../level-data";

export class BrickField {
  public readonly group: Phaser.Physics.Arcade.StaticGroup;

  constructor(private scene: Phaser.Scene) {
    this.group = this.scene.physics.add.staticGroup();
  }

  load(level: LevelLayout): void {
    this.group.clear(true, true);

    const totalWidth =
      BRICK_COLUMNS * BRICK_WIDTH + (BRICK_COLUMNS - 1) * BRICK_GAP;
    const startX = (this.scene.scale.width - totalWidth) / 2 + BRICK_WIDTH / 2;
    const startY = TOP_GUTTER + 40;

    for (let row = 0; row < level.length; row += 1) {
      for (let column = 0; column < level[row].length; column += 1) {
        const cell = level[row][column];
        if (!cell) {
          continue;
        }

        const x = startX + column * (BRICK_WIDTH + BRICK_GAP);
        const y = startY + row * (BRICK_HEIGHT + BRICK_GAP);
        const brick = new Brick(
          this.scene,
          x,
          y,
          cell.hp,
          cell.tint,
          cell.value,
        );
        this.group.add(brick);
      }
    }
  }

  remaining(): number {
    return this.group.countActive(true);
  }
}
