
import Phaser from "phaser";
import WorldScene from "./scenes/WorldScene";

export function createGame(parent: HTMLElement) {
  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent,
    width: 800,
    height: 600,
    backgroundColor: "#78b957",

    pixelArt: true,
    roundPixels: true,

    physics: {
      default: "arcade",
      arcade: {
        debug: true,
      },
    },

    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },

    scene: [WorldScene],
  };

  return new Phaser.Game(config);
}
