import Phaser from "phaser";

export default class Spirit extends Phaser.Physics.Arcade.Sprite{

    constructor(scene,x,y){

        if(!scene.textures.exists("spirit")){

            const g=scene.make.graphics({
                x:0,
                y:0,
                add:false
            });

            g.fillStyle(0xffeb3b);

            g.fillCircle(32,32,14);

            g.lineStyle(4,0xffffff);

            g.strokeCircle(32,32,18);

            g.generateTexture("spirit",64,64);

            g.destroy();

        }

        super(scene,x,y,"spirit");

        scene.add.existing(this);

        scene.physics.add.existing(this);

        scene.tweens.add({

            targets:this,

            y:this.y-10,

            alpha:.5,

            duration:900,

            repeat:-1,

            yoyo:true

        });
this.body.setCircle(14);
    }

}