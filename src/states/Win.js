import Phaser from "phaser";

export default class Win extends Phaser.Scene {
    constructor() {
        super("Win");
    }

    create() {
        this.add.text(320, 250, "¡GANASTE!", { fontSize: "48px", fill: "#fff" });
        this.add.text(240, 330, "ENTER para volver al menú", { fontSize: "24px", fill: "#fff" });

        this.input.keyboard.on("keydown-ENTER", () => {
            this.scene.start("Menu");
        });
    }
}