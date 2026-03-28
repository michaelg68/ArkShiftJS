import Phaser from "phaser";

export class Brick extends Phaser.Physics.Arcade.Sprite {
  public hp: number;
  public readonly value: number;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    hp: number,
    tint: number,
    value: number,
  ) {
    super(scene, x, y, "brick");

    scene.add.existing(this);
    scene.physics.add.existing(this, true);

    this.hp = hp;
    this.value = value;
    this.setTint(tint);
  }

  hit(): boolean {
    this.hp -= 1;

    if (this.hp <= 0) {
      this.disableBody(true, true);
      return true;
    }

    this.setAlpha(0.75);
    return false;
  }
}
