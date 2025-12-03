import Phaser from "phaser";

export default class Player extends Phaser.Physics.Arcade.Sprite {

    constructor(scene, x, y) {
        super(scene, x, y, "player");
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setScale(1.2);

        // Estado elemental
        this.element = "fire";

        // Saltos
        this.jumpCount = 0;
        this.maxJumps = 2;

        // Vida
        this.hp = 3;

        // Crear animaciones si no existen
        this.createAnimations(scene);
    }

    createAnimations(scene) {

        // IDLE (usar 1er frame de Magic Sphere)
        scene.anims.create({
            key: "idle",
            frames: [{ key: "player", frame: 0 }],
            frameRate: 1,
            repeat: -1
        });

        // WALK / RUN (fila 3)
        scene.anims.create({
            key: "walk",
            frames: scene.anims.generateFrameNumbers("player", { start: 16, end: 20 }),
            frameRate: 10,
            repeat: -1
        });

        // JUMP
        scene.anims.create({
            key: "jump",
            frames: [{ key: "player", frame: 12 }],
            frameRate: 1
        });

        // HURT
        scene.anims.create({
            key: "hurt",
            frames: scene.anims.generateFrameNumbers("player", { start: 21, end: 23 }),
            frameRate: 8,
            repeat: 0
        });

        // DEAD
        scene.anims.create({
            key: "dead",
            frames: scene.anims.generateFrameNumbers("player", { start: 24, end: 27 }),
            frameRate: 6,
            repeat: 0
        });
    }

    switchElement() {
        this.element = this.element === "fire" ? "water" : "fire";
    }

    update(cursors, keySwitch) {

        // CAMBIO ELEMENTAL
        if (Phaser.Input.Keyboard.JustDown(keySwitch)) {
            this.switchElement();
        }

        // MOVIMIENTO
        if (cursors.left.isDown) {
            this.setVelocityX(-180);
            this.flipX = true;
            if (this.body.onFloor()) this.play("walk", true);
        }
        else if (cursors.right.isDown) {
            this.setVelocityX(180);
            this.flipX = false;
            if (this.body.onFloor()) this.play("walk", true);
        }
        else {
            this.setVelocityX(0);
            if (this.body.onFloor()) this.play("idle", true);
        }

        // SALTO DOBLE
        if (Phaser.Input.Keyboard.JustDown(cursors.up)) {
            if (this.jumpCount < this.maxJumps) {
                this.setVelocityY(-350);
                this.jumpCount++;
            }
        }

        if (this.body.onFloor()) {
            this.jumpCount = 0;
        }
    }
}