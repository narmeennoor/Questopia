import Phaser from "phaser";

import level1 from "../data/level1";

import Player from "../objects/Player";
import Tree from "../objects/Tree";
import Spirit from "../objects/Spirit";
import Decoration from "../objects/Decoration";

export default class GameScene extends Phaser.Scene {

    constructor() {
        super("GameScene");
    }

    create() {

        //---------------------------------------
        // SETTINGS
        //---------------------------------------

        this.tileSize = 64;

        this.player = null;

        this.trees = this.physics.add.staticGroup();

        this.spirits = this.physics.add.group();

        //---------------------------------------
        // WORLD SIZE
        //---------------------------------------

        this.worldWidth =
            level1[0].length * this.tileSize;

        this.worldHeight =
            level1.length * this.tileSize;

        this.physics.world.setBounds(
            0,
            0,
            this.worldWidth,
            this.worldHeight
        );

        this.cameras.main.setBounds(
            0,
            0,
            this.worldWidth,
            this.worldHeight
        );

        this.cameras.main.setBackgroundColor("#8fd47a");

        //---------------------------------------
        // DRAW MAP
        //---------------------------------------

        for (let row = 0; row < level1.length; row++) {

            for (let col = 0; col < level1[row].length; col++) {

                const tile = level1[row][col];

                const x =
                    col * this.tileSize +
                    this.tileSize / 2;

                const y =
                    row * this.tileSize +
                    this.tileSize / 2;

                switch (tile) {

                    //---------------------------------
                    // TREE
                    //---------------------------------

                    case "T": {

                        const tree = new Tree(
                            this,
                            x,
                            y
                        );

                        this.trees.add(tree);

                        break;
                    }

                    //---------------------------------
                    // PLAYER
                    //---------------------------------

                    case "P":

                        this.player = new Player(
                            this,
                            x,
                            y
                        );

                        break;

                    //---------------------------------
                    // SPIRIT
                    //---------------------------------

                    case "S": {

                        const spirit = new Spirit(
                            this,
                            x,
                            y
                        );

                        this.spirits.add(spirit);

                        break;
                    }

                    //---------------------------------
                    // FLOWER
                    //---------------------------------

                    case "F":

                        new Decoration(
                            this,
                            x,
                            y,
                            "flower"
                        );

                        break;

                    //---------------------------------
                    // MUSHROOM
                    //---------------------------------

                    case "M":

                        new Decoration(
                            this,
                            x,
                            y,
                            "mushroom"
                        );

                        break;
                }

            }

        }

        //---------------------------------------
        // COLLISION
        //---------------------------------------

        this.physics.add.collider(
            this.player,
            this.trees
        );

        //---------------------------------------
        // CAMERA
        //---------------------------------------

        this.cameras.main.startFollow(
            this.player,
            true,
            0.08,
            0.08
        );

        this.cameras.main.setZoom(1.2);
        //---------------------------------------
// SCORE
//---------------------------------------

this.collectedSpirits = 0;

this.totalSpirits = this.spirits.getChildren().length;

// HUD

this.scoreText = this.add.text(
    20,
    20,
    `Knowledge : 0 / ${this.totalSpirits}`,
    {
        fontSize: "22px",
        color: "#ffffff",
        backgroundColor: "#2E7D32",
        padding: {
            left: 12,
            right: 12,
            top: 8,
            bottom: 8
        }
    }
);

this.scoreText.setScrollFactor(0);

//---------------------------------------
// PLAYER TOUCHES SPIRIT
//---------------------------------------

this.physics.add.overlap(
    this.player,
    this.spirits,
    this.collectSpirit,
    null,
    this
);

    }

    update() {

        if (this.player) {

            this.player.update();

        }

    }
    collectSpirit(player, spirit) {

    spirit.disableBody(true, true);

    this.collectedSpirits++;

    this.scoreText.setText(
        `Knowledge : ${this.collectedSpirits} / ${this.totalSpirits}`
    );

    // Tiny camera shake

    this.cameras.main.shake(120, 0.002);

    // Tiny zoom

    this.cameras.main.zoomTo(
        1.35,
        180,
        "Linear",
        true,
        () => {

            this.cameras.main.zoomTo(1.2, 180);

        }
    );

    if (this.collectedSpirits >= this.totalSpirits) {

        this.time.delayedCall(700, () => {

            this.scene.start("GameOverScene");

        });

    }

}

}