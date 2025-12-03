import Preload from "./states/Preload.js";
import Menu from "./states/Menu.js";
import Game from "./states/Game.js";
import GameOver from "./states/GameOver.js";
import Win from "./states/Win.js";
import Phaser from "phaser";

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    physics: {
        default: "arcade",
        arcade: { gravity: { y: 900 }, debug: false }
    },
    scene: [Preload, Menu, Game, GameOver, Win]
};

new Phaser.Game(config);