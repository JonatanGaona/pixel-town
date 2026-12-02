import Phaser from "phaser";

export default class WorldScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: {
    up: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
  };

  constructor() {
    super("WorldScene");
  }

  preload() {
    this.load.image("tiles", "/assets/tilesets/serene-village.png");
    this.load.tilemapTiledJSON("town", "/assets/maps/town.json");
  }

  create() {
    const map = this.make.tilemap({ key: "town" });

    // Toma el nombre exacto del tileset configurado en Tiled ("serene-village")
    const tilesetName = map.tilesets[0]?.name ?? "serene-village";
    const tileset = map.addTilesetImage(tilesetName, "tiles");

    if (!tileset) {
      console.error("No se pudo cargar el tileset:", tilesetName);
      return;
    }

    // Capas visuales ordenadas de abajo hacia arriba
    const groundLayer = map.createLayer("Ground", tileset, 0, 0);
    const pathsLayer = map.createLayer("Paths", tileset, 0, 0);
    const buildingsLayer = map.createLayer("Buildings", tileset, 0, 0);
    const decorationsLayer = map.createLayer("Decorations", tileset, 0, 0);
    const abovePlayerLayer = map.createLayer("AbovePlayer", tileset, 0, 0);

    groundLayer?.setDepth(0);
    pathsLayer?.setDepth(1);
    buildingsLayer?.setDepth(2);
    decorationsLayer?.setDepth(3);
    abovePlayerLayer?.setDepth(20);

    // Personaje provisional proporcionado a tiles de 16x16
    const graphics = this.make.graphics({ x: 0, y: 0 });
    graphics.fillStyle(0x8b4545);
    graphics.fillRect(0, 0, 14, 16);
    graphics.generateTexture("player", 14, 16);
    graphics.destroy();

    // Aparece sobre el camino frente a la casa central
    this.player = this.physics.add.sprite(400, 368, "player");
    this.player.setCollideWorldBounds(true);
    this.player.setDepth(10);

    // Convierte los rectángulos de la capa "Collisions" en obstáculos físicos
    const colliders = this.physics.add.staticGroup();
    const collisionLayer = map.getObjectLayer("Collisions");

    collisionLayer?.objects.forEach((obj) => {
      if (
        obj.x !== undefined &&
        obj.y !== undefined &&
        obj.width &&
        obj.height
      ) {
        const zone = this.add.zone(
          obj.x + obj.width / 2,
          obj.y + obj.height / 2,
          obj.width,
          obj.height
        );
        this.physics.add.existing(zone, true);
        colliders.add(zone);
      }
    });

    this.physics.add.collider(this.player, colliders);

    // Límites del mundo (800x640) y seguimiento de cámara sin sub-píxeles
    this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.cameras.main.startFollow(this.player, true);

    // Controles: Flechas + WASD
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wasd = {
      up: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      down: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      left: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      right: this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    };
  }

  update() {
    if (!this.player?.body) return;

    const speed = 110;
    const body = this.player.body as Phaser.Physics.Arcade.Body;

    body.setVelocity(0);

    const left = this.cursors.left.isDown || this.wasd.left.isDown;
    const right = this.cursors.right.isDown || this.wasd.right.isDown;
    const up = this.cursors.up.isDown || this.wasd.up.isDown;
    const down = this.cursors.down.isDown || this.wasd.down.isDown;

    if (left) {
      body.setVelocityX(-speed);
    } else if (right) {
      body.setVelocityX(speed);
    }

    if (up) {
      body.setVelocityY(-speed);
    } else if (down) {
      body.setVelocityY(speed);
    }

    body.velocity.normalize().scale(speed);
  }
}