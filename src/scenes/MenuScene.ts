import Phaser from "phaser";
import { GAME_SCENE } from "./scene-keys";

export class MenuScene extends Phaser.Scene {
  constructor(key: string) {
    super(key);
  }

  create(): void {
    const { width, height } = this.scale;

    this.add
      .text(width / 2, 140, "ARKSHIFT", {
        fontFamily: "Trebuchet MS",
        fontSize: "52px",
        fontStyle: "bold",
        color: "#f7df8d",
        stroke: "#3c1f11",
        strokeThickness: 8,
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, 215, "Browser Rewrite", {
        fontFamily: "Trebuchet MS",
        fontSize: "22px",
        color: "#b7d0dd",
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, 370, "Break every brick.\nKeep the ball alive.", {
        align: "center",
        fontFamily: "Trebuchet MS",
        fontSize: "30px",
        color: "#f4efe2",
        lineSpacing: 12,
      })
      .setOrigin(0.5);

    const startLabel = this.add
      .text(width / 2, 580, "Press Space or click to start", {
        fontFamily: "Trebuchet MS",
        fontSize: "26px",
        color: "#08141f",
        backgroundColor: "#f7d56b",
        padding: { left: 18, right: 18, top: 12, bottom: 12 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    startLabel.on("pointerup", () => {
      this.scene.start(GAME_SCENE);
    });

    this.input.keyboard?.once("keydown-SPACE", () => {
      this.scene.start(GAME_SCENE);
    });
  }
}
