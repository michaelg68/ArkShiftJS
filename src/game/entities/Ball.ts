import Phaser from "phaser";
import {
  BALL_RADIUS,
  BALL_SPEED,
  MIN_BALL_HORIZONTAL_SPEED,
} from "../config";

export class Ball extends Phaser.Physics.Arcade.Image {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "ball");

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCircle(BALL_RADIUS);
    this.setBounce(1, 1);
    this.setCollideWorldBounds(true);
    this.setMaxVelocity(BALL_SPEED, BALL_SPEED);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setAllowGravity(false);
  }

  attachTo(x: number, y: number): void {
    this.setPosition(x, y);
    this.setVelocity(0, 0);
  }

  launch(): void {
    this.setVelocity(Phaser.Math.Between(-140, 140), -BALL_SPEED);
    this.normalizeVelocity();
  }

  bounceFromPaddle(paddleX: number, paddleWidth: number): void {
    const body = this.body as Phaser.Physics.Arcade.Body;
    const offset = (this.x - paddleX) / (paddleWidth / 2);

    this.setVelocity(
      Phaser.Math.Clamp(offset * BALL_SPEED, -BALL_SPEED, BALL_SPEED),
      -Math.abs(body.velocity.y || BALL_SPEED),
    );

    this.normalizeVelocity();
  }

  normalizeVelocity(): void {
    const body = this.body as Phaser.Physics.Arcade.Body;
    const velocity = body.velocity.clone().normalize().scale(BALL_SPEED);

    if (Math.abs(velocity.x) < MIN_BALL_HORIZONTAL_SPEED) {
      velocity.x = MIN_BALL_HORIZONTAL_SPEED * Math.sign(velocity.x || 1);
      velocity.normalize().scale(BALL_SPEED);
    }

    this.setVelocity(velocity.x, velocity.y);
  }
}
