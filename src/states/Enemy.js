import Phaser from "phaser";
export default class Enemy extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, "enemy");
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setScale(1.2);

        this.speed = 60;
        this.direction = 1;

        this.createAnimations(scene);

        this.play("enemy-walk", true);
    }

    createAnimations(scene) {
        scene.anims.create({
            key: "enemy-walk",
            frames: scene.anims.generateFrameNumbers("enemy", { start: 0, end: 5 }),
            frameRate: 8,
            repeat: -1
        });
    }

    patrol() {
        this.setVelocityX(this.speed * this.direction);

        if (this.body.blocked.left || this.body.touching.left) {
            this.direction = 1;
            this.flipX = false;
        }
        else if (this.body.blocked.right || this.body.touching.right) {
            this.direction = -1;
            this.flipX = true;
        }
    }
}