import Phaser from "phaser";
import "./style.css";
import { GAME_HEIGHT, GAME_WIDTH } from "./game/config";
import { BOOT_SCENE, GAME_SCENE, MENU_SCENE } from "./scenes/scene-keys";
import { BootScene } from "./scenes/BootScene";
import { MenuScene } from "./scenes/MenuScene";
import { GameScene } from "./scenes/GameScene";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("Missing #app root element");
}

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: app,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: "#08141f",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: "arcade",
    arcade: {
      debug: false,
    },
  },
  scene: [
    new BootScene(BOOT_SCENE),
    new MenuScene(MENU_SCENE),
    new GameScene(GAME_SCENE),
  ],
};

new Phaser.Game(config);
