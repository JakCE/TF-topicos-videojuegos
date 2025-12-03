import Player from "./Player.js";
import Enemy from "./Enemy.js";
import Phaser from "phaser";

export default class Game extends Phaser.Scene {

    constructor() {
        super("Game");
    }

    create() {

        // ========================
        // CONFIG MUNDO Y CÁMARA
        // ========================
        this.worldWidth = 4000;
        this.physics.world.setBounds(0, 0, this.worldWidth, 600);
        this.cameras.main.setBounds(0, 0, this.worldWidth, 600);

        // ========================
        // FONDO
        // ========================
        this.bg = this.add.tileSprite(0, 0, this.worldWidth, 600, "background")
            .setOrigin(0)
            .setDepth(0);

        // ========================
        // PISO
        // ========================
        this.floor = this.physics.add.staticGroup();

        for (let x = 0; x < this.worldWidth; x += 128) {
            this.floor.create(x, 580, "tileset")
                .setOrigin(0, 0)
                .setVisible(false)   // Ocultamos imagen gigante
                .refreshBody()
                .setDepth(5);
        }

        // ========================
        // CONTROLES
        // ========================
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keySwitch = this.input.keyboard.addKey("Q");

        // ========================
        // JUGADOR
        // ========================
        this.player = new Player(this, 200, 450);
        this.player.setScale(1.8).setDepth(20);
        this.physics.add.collider(this.player, this.floor);

        // Cámara sigue al jugador
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

        // ========================
        // GRUPO DE OBSTÁCULOS
        // ========================
        this.obstacles = this.physics.add.staticGroup();
        this.obstacles.setDepth(15);

        this.spawnObstacles();

        // COLISIÓN CON OBSTÁCULOS
        this.physics.add.collider(this.player, this.obstacles, (player, block) => {

            // SI SE PUEDE DESTRUIR
            if (block.type === "ice" && player.element === "fire") {
                block.destroy();
                return;
            }
            if (block.type === "fire" && player.element === "water") {
                block.destroy();
                return;
            }

            // SI NO → DAÑO
            player.hp--;
            player.play("hurt");

            if (player.hp <= 0) {
                this.scene.start("GameOver");
            }
        });

        // ========================
        // ENEMIGO ADELANTE
        // ========================
        this.enemy = new Enemy(this, 2500, 450);
        this.enemy.setScale(0.8).setDepth(20);

        this.physics.add.collider(this.enemy, this.floor);

        this.physics.add.overlap(this.player, this.enemy, () => {
            this.player.hp--;
            this.player.play("hurt");

            if (this.player.hp <= 0) this.scene.start("GameOver");
        });

        // ========================
        // GEMA FINAL
        // ========================
        this.fragment = this.physics.add.staticImage(this.worldWidth - 200, 450, "fragment")
            .setScale(0.4)
            .setDepth(25);

        this.physics.add.overlap(this.player, this.fragment, () => {
            this.scene.start("Win");
        });

        // ========================
        // HUD
        // ========================
        this.elementText = this.add.text(20, 20, "", {
            fontSize: "22px",
            fill: "#fff"
        }).setDepth(50).setScrollFactor(0);

        this.hpText = this.add.text(20, 50, "", {
            fontSize: "22px",
            fill: "#fff"
        }).setDepth(50).setScrollFactor(0);
    }

    // ================================
    // GENERA OBSTÁCULOS
    // ================================
    spawnObstacles() {

        let x = 600; // primer obstáculo cerca del jugador

        while (x < this.worldWidth - 500) {

            const tipo = Phaser.Math.Between(1, 2);

            let block;

            if (tipo === 1) {
                block = this.obstacles.create(x, 520, "ice")
                    .setScale(0.22)
                    .refreshBody();
                block.type = "ice";

            } else {
                block = this.obstacles.create(x, 520, "fire")
                    .setScale(0.22)
                    .refreshBody();
                block.type = "fire";
            }

            block.setDepth(15);

            x += Phaser.Math.Between(350, 550);
        }
    }

    // ================================
    // UPDATE
    // ================================
    update() {

        // Movimiento del jugador
        this.player.update(this.cursors, this.keySwitch);

        // Patrulla del enemigo
        if (this.enemy) this.enemy.patrol();

        // HUD
        this.elementText.setText("Elemento: " + this.player.element.toUpperCase());
        this.hpText.setText("HP: " + this.player.hp);
    }
}