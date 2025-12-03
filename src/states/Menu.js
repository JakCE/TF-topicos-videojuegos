import Phaser from "phaser";
export default class Menu extends Phaser.Scene {
    constructor() {
        super("Menu");
    }

    create() {
        this.add.text(220, 200, "ELEMENTAL SHIFT", {
            fontSize: "48px",
            fill: "#fff"
        });

        this.add.text(250, 350, "Presiona ENTER para comenzar", {
            fontSize: "24px",
            fill: "#fff"
        });

        this.input.keyboard.on("keydown-ENTER", () => {
            this.scene.start("Game");
        });
    }
}