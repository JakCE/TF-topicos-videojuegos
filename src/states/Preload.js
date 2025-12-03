import Phaser from "phaser";

export default class Preload extends Phaser.Scene {
    constructor() {
        super("Preload");
    }

    preload() {

        this.load.spritesheet("player", "assets/player.png", {
            frameWidth: 71.62,
            frameHeight: 87
        });

        // ENEMY (spritesheet salamandra)
        this.load.spritesheet("enemy", "assets/enemy.png", {
            frameWidth: 64,
            frameHeight: 64
        });

        // OBSTÁCULOS ELEMENTALES
        this.load.image("ice", "assets/ice.png");
        this.load.image("fire", "assets/fire.png");

        // OBJETO DE VICTORIA
        this.load.image("fragment", "assets/fragment.png");
        // FONDO Y TILESET
        this.load.image("background", "assets/background.png");
        this.load.image("tileset", "assets/tileset.png");
        this.load.image("decor", "assets/decor.png");
    }

    create() {
        this.scene.start("Menu");
    }
}