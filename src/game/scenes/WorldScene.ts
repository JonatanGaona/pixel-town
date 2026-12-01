
import Phaser from "phaser";

export default class WorldScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super("WorldScene");
  }

  create() {
    // Fondo provisional
    this.add.rectangle(
      400,
      300,
      800,
      600,
      0x78b957
    );

    // Caminos provisionales
    this.add.rectangle(
      400,
      300,
      800,
      100,
      0xc8b78b
    );

    this.add.rectangle(
      400,
      300,
      100,
      600,
      0xc8b78b
    );

    // Textura temporal del personaje
    const graphics = this.make.graphics({ x: 0, y: 0 });

    graphics.fillStyle(0x8b4545);
    graphics.fillRect(0, 0, 24, 32);

    graphics.generateTexture("player", 24, 32);
    graphics.destroy();

    this.player = this.physics.add.sprite(
      400,
      300,
      "player"
    );

    this.player.setCollideWorldBounds(true);
    this.player.setDepth(10);

    this.cursors = this.input.keyboard!.createCursorKeys();

    this.cameras.main.startFollow(this.player);
    this.cameras.main.setBounds(0, 0, 800, 600);
  }

  update() {
    const speed = 150;
    const body = this.player.body as Phaser.Physics.Arcade.Body;

    body.setVelocity(0);

    if (this.cursors.left.isDown) {
      body.setVelocityX(-speed);
    } else if (this.cursors.right.isDown) {
      body.setVelocityX(speed);
    }

    if (this.cursors.up.isDown) {
      body.setVelocityY(-speed);
    } else if (this.cursors.down.isDown) {
      body.setVelocityY(speed);
    }

    body.velocity.normalize().scale(speed);
  }
}
