import Phaser from "phaser";
import {
  ARENA_PADDING,
  BALL_SPEED,
  PADDLE_SPEED,
  PADDLE_Y,
  TOP_GUTTER,
} from "../game/config";
import { LEVELS } from "../game/level-data";
import { Ball } from "../game/entities/Ball";
import { Paddle } from "../game/entities/Paddle";
import { BrickField } from "../game/entities/BrickField";
import { Brick } from "../game/entities/Brick";

export class GameScene extends Phaser.Scene {
  private paddle!: Paddle;
  private ball!: Ball;
  private brickField!: BrickField;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private spaceKey!: Phaser.Input.Keyboard.Key;
  private scoreText!: Phaser.GameObjects.Text;
  private livesText!: Phaser.GameObjects.Text;
  private centerText!: Phaser.GameObjects.Text;
  private pointerX = 0;
  private pointerActive = false;
  private score = 0;
  private lives = 3;
  private levelIndex = 0;
  private waitingToLaunch = true;

  constructor(key: string) {
    super(key);
  }

  create(): void {
    this.score = 0;
    this.lives = 3;
    this.waitingToLaunch = true;

    this.createBackdrop();
    this.createHud();
    this.createWorldBounds();
    this.createPaddle();
    this.createBall();
    this.createBricks();
    this.createCollisions();

    this.cursors = this.input.keyboard?.createCursorKeys() as Phaser.Types.Input.Keyboard.CursorKeys;
    this.spaceKey = this.input.keyboard?.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE,
    ) as Phaser.Input.Keyboard.Key;
    this.pointerX = this.paddle.x;
    this.pointerActive = false;

    this.input.on("pointermove", (pointer: Phaser.Input.Pointer) => {
      this.pointerX = pointer.x;
      this.pointerActive = true;
    });

    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      this.pointerX = pointer.x;
      this.pointerActive = true;

      if (this.waitingToLaunch) {
        this.launchBall();
      }
    });

    this.spaceKey.on("down", () => {
      if (this.waitingToLaunch && this.physics.world.isPaused) {
        this.scene.restart();
        return;
      }

      if (this.waitingToLaunch) {
        this.launchBall();
      }
    });
  }

  update(_: number, delta: number): void {
    const dt = delta / 1000;
    const halfPaddleWidth = this.paddle.displayWidth / 2;
    const leftBound = ARENA_PADDING + halfPaddleWidth;
    const rightBound = this.scale.width - ARENA_PADDING - halfPaddleWidth;
    const paddleBody = this.paddle.body as Phaser.Physics.Arcade.Body;
    let nextX = this.paddle.x;

    if (this.cursors.left.isDown) {
      this.pointerActive = false;
      nextX -= PADDLE_SPEED * dt;
    } else if (this.cursors.right.isDown) {
      this.pointerActive = false;
      nextX += PADDLE_SPEED * dt;
    } else if (this.pointerActive) {
      const deltaX = this.pointerX - this.paddle.x;
      if (Math.abs(deltaX) > 6) {
        nextX += Phaser.Math.Clamp(deltaX, -PADDLE_SPEED * dt, PADDLE_SPEED * dt);
      }
    }

    this.paddle.setVelocityX(0);
    this.paddle.setX(Phaser.Math.Clamp(nextX, leftBound, rightBound));
    paddleBody.updateFromGameObject();

    if (this.waitingToLaunch) {
      this.ball.setPosition(this.paddle.x, this.paddle.y - 26);
    }

    if (this.ball.y > this.scale.height + 40) {
      this.handleLostBall();
    }
  }

  private createBackdrop(): void {
    const { width, height } = this.scale;

    this.add.rectangle(width / 2, height / 2, width, height, 0x08141f);
    // Subtle glow behind the top brick zone
    this.add.ellipse(width / 2, 110, width * 1.1, 190, 0x1d4d63, 0.28);
    // Subtle glow behind the bottom brick zone
    this.add.ellipse(width / 2, height - 90, width * 1.1, 190, 0x1d4d63, 0.28);
  }

  private createHud(): void {
    this.scoreText = this.add.text(24, 26, "Score: 0", {
      fontFamily: "Trebuchet MS",
      fontSize: "28px",
      color: "#f4efe2",
    });

    this.livesText = this.add.text(this.scale.width - 24, 26, "Lives: 3", {
      fontFamily: "Trebuchet MS",
      fontSize: "28px",
      color: "#f4efe2",
    });
    this.livesText.setOrigin(1, 0);

    this.centerText = this.add
      .text(this.scale.width / 2, this.scale.height / 2, "Press Space or click", {
        fontFamily: "Trebuchet MS",
        fontSize: "30px",
        color: "#f7df8d",
        stroke: "#08141f",
        strokeThickness: 6,
        align: "center",
      })
      .setOrigin(0.5);
  }

  private createWorldBounds(): void {
    const bounds = this.physics.world.bounds;
    bounds.x = ARENA_PADDING;
    bounds.y = TOP_GUTTER;
    bounds.width = this.scale.width - ARENA_PADDING * 2;
    // Extend well below the screen so the ball can exit through the bottom
    // (below the bottom brick zone) for the lose-life event.
    bounds.height = this.scale.height - TOP_GUTTER + 300;
  }

  private createPaddle(): void {
    this.paddle = new Paddle(this, this.scale.width / 2, PADDLE_Y);
  }

  private createBall(): void {
    this.ball = new Ball(this, this.paddle.x, this.paddle.y - 26);
  }

  private createBricks(): void {
    this.brickField = new BrickField(this);
    this.brickField.load(LEVELS[this.levelIndex]);
  }

  private createCollisions(): void {
    this.physics.add.collider(this.ball, this.paddle, (object1, object2) => {
      this.handleBallPaddle(
        object1 as Ball,
        object2 as Paddle,
      );
    });
    this.physics.add.collider(this.ball, this.brickField.group, (object1, object2) => {
      this.handleBallBrick(
        object1 as Ball,
        object2 as Phaser.Physics.Arcade.Sprite,
      );
    });
  }

  private handleBallPaddle(ball: Ball, paddle: Paddle): void {
    ball.bounceFromPaddle(paddle.x, paddle.displayWidth);
  }

  private handleBallBrick(ball: Ball, brickSprite: Phaser.Physics.Arcade.Sprite): void {
    const brick = brickSprite as Brick;

    this.score += brick.value;
    this.scoreText.setText(`Score: ${this.score}`);
    ball.setTintFill(0xffffff);
    this.time.delayedCall(60, () => ball.clearTint());

    // Shift the column: all bricks move up one slot, the top brick wraps
    // to the bottom zone beneath the paddle.
    this.brickField.shiftColumn(brick);
  }

  private launchBall(): void {
    this.waitingToLaunch = false;
    this.centerText.setVisible(false);
    this.ball.launch();
  }

  private handleLostBall(): void {
    if (this.waitingToLaunch) {
      return;
    }

    this.lives -= 1;
    this.livesText.setText(`Lives: ${this.lives}`);

    if (this.lives <= 0) {
      this.endRound(false);
      return;
    }

    this.waitingToLaunch = true;
      this.ball.attachTo(this.paddle.x, this.paddle.y - 26);
    this.centerText.setText("Press Space or click").setVisible(true);
  }

  private endRound(won: boolean): void {
    this.waitingToLaunch = true;
    this.physics.pause();
    this.centerText
      .setText(
        won
          ? "Stage clear\nPress Space or click"
          : "Game over\nPress Space or click",
      )
      .setVisible(true);

    this.input.once("pointerdown", () => this.scene.restart());
    this.input.keyboard?.once("keydown-SPACE", () => this.scene.restart());
  }
}
