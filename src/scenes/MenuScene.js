import Phaser from "phaser";

export default class MenuScene extends Phaser.Scene{

    constructor(){

        super("MenuScene");

    }

    create(){

        const {width,height}=this.scale;

        this.add.text(

            width/2,

            180,

            "🌳 WONDER QUEST",

            {
                fontSize:"54px",
                color:"#ffffff",
                fontStyle:"bold"
            }

        ).setOrigin(.5);

        this.add.text(

            width/2,

            260,

            "Learn • Explore • Discover",

            {
                fontSize:"24px",
                color:"#ffffff"
            }

        ).setOrigin(.5);

        const play=this.add.text(

            width/2,

            420,

            "▶ PLAY",

            {
                fontSize:"36px",
                backgroundColor:"#2e7d32",
                padding:20,
                color:"#ffffff"
            }

        ).setOrigin(.5);

        play.setInteractive({useHandCursor:true});

        play.on("pointerdown",()=>{

            this.scene.start("GameScene");

        });

    }

}