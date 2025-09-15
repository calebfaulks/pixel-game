import { GameWindow, GameScene } from "./game.js";
import { PlayerCharacter } from "./game-objects.js";
import { App } from "./app.js";
import { KeyboardInput } from "./input.js";

export class Init {
    static canvas() {
        GameWindow.canvas = document.getElementById("game-canvas");
        GameWindow.ctx = GameWindow.canvas.getContext('2d', {
            antialias: false,
        });
    }

    static windowEvents() {
        window.addEventListener("keydown", KeyboardInput.keyDown)
        window.addEventListener("keyup", KeyboardInput.keyUp)
        window.addEventListener("resize", GameWindow.resize);
        GameWindow.resize();
    }

    static gameScene() {
        App.currentScene = new GameScene();
        App.currentScene.addPlayer(new PlayerCharacter({src:"man.png", scale: 8.0}));

        // add an NPC
    }

    static app() {
        this.canvas();
        this.windowEvents();
        this.gameScene();
    }
}