import Phaser from "phaser";

export default class Player extends Phaser.Physics.Arcade.Sprite {

    constructor(scene, x, y) {

        // Generate texture only once

        if (!scene.textures.exists("player")) {

            const g = scene.make.graphics({
                x: 0,
                y: 0,
                add: false
            });

            // Hat
            g.fillStyle(0x8B4513);
            g.fillRect(18, 6, 28, 8);

            // Face
            g.fillStyle(0xffd6b3);
            g.fillCircle(32, 22, 10);

            // Shirt
            g.fillStyle(0x3498db);
            g.fillRect(20, 34, 24, 20);

            // Legs
            g.fillStyle(0x5d4037);
            g.fillRect(22, 54, 6, 10);
            g.fillRect(36, 54, 6, 10);

            g.generateTexture("player",64,64);

            g.destroy();
        }

        super(scene,x,y,"player");

        scene.add.existing(this);

        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);

        this.speed = 220;

        this.keys = scene.input.keyboard.addKeys({
            up:'W',
            down:'S',
            left:'A',
            right:'D'
        });

        this.cursors = scene.input.keyboard.createCursorKeys();

    }

    update(){

        this.setVelocity(0);

        if(this.keys.left.isDown || this.cursors.left.isDown){

            this.setVelocityX(-this.speed);

        }

        if(this.keys.right.isDown || this.cursors.right.isDown){

            this.setVelocityX(this.speed);

        }

        if(this.keys.up.isDown || this.cursors.up.isDown){

            this.setVelocityY(-this.speed);

        }

        if(this.keys.down.isDown || this.cursors.down.isDown){

            this.setVelocityY(this.speed);

        }

        this.body.velocity.normalize().scale(this.speed);
        if (this.body.velocity.length() > 0) {

    this.rotation = Math.sin(this.scene.time.now / 120) * 0.05;

    this.y += Math.sin(this.scene.time.now / 90) * 0.15;

} else {

    this.rotation = 0;

}

    }

}