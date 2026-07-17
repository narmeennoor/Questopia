import Phaser from "phaser";

export default class Decoration extends Phaser.GameObjects.Image {

    constructor(scene, x, y, type) {

        if (type === "flower" && !scene.textures.exists("flower")) {

            const g = scene.make.graphics({ x: 0, y: 0, add: false });

            g.fillStyle(0xff69b4);

            g.fillCircle(16, 10, 4);
            g.fillCircle(10, 16, 4);
            g.fillCircle(22, 16, 4);
            g.fillCircle(16, 22, 4);

            g.fillStyle(0xffff00);
            g.fillCircle(16, 16, 4);

            g.generateTexture("flower", 32, 32);

            g.destroy();

        }

        if (type === "mushroom" && !scene.textures.exists("mushroom")) {

            const g = scene.make.graphics({ x: 0, y: 0, add: false });

            g.fillStyle(0xffffff);
            g.fillRect(14, 18, 4, 10);

            g.fillStyle(0xff4444);
            g.fillCircle(16, 15, 10);

            g.generateTexture("mushroom", 32, 32);

            g.destroy();

        }

        super(scene, x, y, type);

        scene.add.existing(this);
    }
}