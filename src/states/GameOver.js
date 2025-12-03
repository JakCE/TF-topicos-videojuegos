import Phaser from "phaser";
export default class GameOver extends Phaser.Scene {
    constructor() {
        super("GameOver");
    }

    create() {
        this.add.text(320, 250, "GAME OVER", { fontSize: "48px", fill: "#fff" });
        this.add.text(240, 330, "ENTER para reiniciar", { fontSize: "24px", fill: "#fff" });

        this.input.keyboard.on("keydown-ENTER", () => {
            this.scene.start("Game");
        });
    }
}
