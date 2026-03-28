import Phaser from "phaser";
import { MENU_SCENE } from "./scene-keys";

export class BootScene extends Phaser.Scene {
  constructor(key: string) {
    super(key);
  }

  create(): void {
    this.createTexture("ball", 18, 18, (graphics) => {
      graphics.fillStyle(0xf5f7fa, 1);
      graphics.fillCircle(9, 9, 9);
      graphics.lineStyle(2, 0x8fd3ff, 0.85);
      graphics.strokeCircle(9, 9, 8);
    });

    this.createTexture("paddle", 110, 20, (graphics) => {
      graphics.fillGradientStyle(0xf7d56b, 0xf7d56b, 0xd07e38, 0xd07e38, 1);
      graphics.fillRoundedRect(0, 0, 110, 20, 8);
      graphics.lineStyle(2, 0xffefc2, 0.9);
      graphics.strokeRoundedRect(1, 1, 108, 18, 8);
    });

    this.createTexture("brick", 64, 28, (graphics) => {
      graphics.fillStyle(0x4d2d1c, 0.35);
      graphics.fillRoundedRect(3, 4, 58, 22, 7);

      graphics.fillGradientStyle(0xffc89a, 0xf6c667, 0xb8683f, 0x7a3d22, 1);
      graphics.fillRoundedRect(0, 0, 64, 28, 7);

      graphics.fillStyle(0xffffff, 0.22);
      graphics.fillRoundedRect(4, 3, 56, 7, 5);

      graphics.fillStyle(0x000000, 0.16);
      graphics.fillRoundedRect(4, 17, 56, 7, 4);

      graphics.lineStyle(2, 0xfaf1e6, 0.9);
      graphics.strokeRoundedRect(1, 1, 62, 26, 7);

      graphics.lineStyle(2, 0x6d311f, 0.55);
      graphics.beginPath();
      graphics.moveTo(5, 23);
      graphics.lineTo(59, 23);
      graphics.strokePath();
    });

    this.scene.start(MENU_SCENE);
  }

  private createTexture(
    key: string,
    width: number,
    height: number,
    draw: (graphics: Phaser.GameObjects.Graphics) => void,
  ): void {
    const graphics = this.add.graphics({ x: 0, y: 0 });
    draw(graphics);
    graphics.generateTexture(key, width, height);
    graphics.destroy();
  }
}
