import Phaser from "phaser";

export default class Tree extends Phaser.Physics.Arcade.Sprite {

    constructor(scene, x, y) {

        if (!scene.textures.exists("tree")) {

            const g = scene.make.graphics({
                x: 0,
                y: 0,
                add: false
            });

            // Trunk
            g.fillStyle(0x8B5A2B);
            g.fillRect(26, 42, 12, 20);

            // Leaves
            g.fillStyle(0x2E8B57);
            g.fillCircle(32, 22, 22);

            g.fillStyle(0x3CB371);
            g.fillCircle(18, 34, 16);

            g.fillCircle(46, 34, 16);

            g.generateTexture("tree", 64, 64);

            g.destroy();
        }

        super(scene, x, y, "tree");

        scene.add.existing(this);

        scene.physics.add.existing(this, true);

        // Make collision only around the trunk
this.body.setSize(18, 20);
this.body.setOffset(23, 42);

    }

}