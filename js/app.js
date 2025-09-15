/*
SUPER SIMPLE PIXEL GAME
by Caleb Faulks

The goal:
1. Make a super simple game
2. Write the cleanest, most modular, most readable code I've ever written
3. Use comments? Or don't?
4. Learn how to use the canvas well

Walking:
- Eyes on the sprite will move slightly based on movement direction
- The sprite won't animate in any other way
- To make the character look like he's walking, he'll hop from one leg to the other

Fighting:
- Simple dash-based system
- Enemies will try to dash at you
- You want to dash out of the way, then dash back at them to hit them
- When two dashing things collide, whichever is more on-target deals damage
- Need some kind of rules around dashing to enable a dodge to go straight into an attack

*/

import { GameWindow } from "./game.js";

export class App {
    static assetsReady = false;
    static inputMode = 'keyboard';
    static currentScene;

    static directories = {
        root: "",
        assets: `assets/`,
    }

    static startAnimating() {
        if (!App.assetsReady) {
            App.assetsReady = true;
            App.animate();
        }
    }

    static animate() {
        window.requestAnimationFrame(App.animate);
        
        App.currentScene.update();
        App.updateCamera();

        App.draw();
    }

    static draw() {
        GameWindow.clear();
        App.currentScene.draw();
    }

    static updateCamera() {
        let cameraMoveDirection = Math.atan2(App.currentScene.player.position.y - GameWindow.camera.y, App.currentScene.player.position.x - GameWindow.camera.x);
        if (cameraMoveDirection < 0) cameraMoveDirection += Math.PI * 2;

        let cameraDistance = Math.sqrt((App.currentScene.player.position.x - GameWindow.camera.x) ** 2 + (App.currentScene.player.position.y - GameWindow.camera.y) ** 2);
        if (cameraDistance > 50) {
            GameWindow.camera.x += Math.cos(cameraMoveDirection) * GameWindow.camera.moveSpeed;
            GameWindow.camera.y += Math.sin(cameraMoveDirection) * GameWindow.camera.moveSpeed;
        }
        else if (cameraDistance > GameWindow.camera.moveSpeed / 2) {
            GameWindow.camera.x += Math.cos(cameraMoveDirection) * GameWindow.camera.moveSpeed / 2;
            GameWindow.camera.y += Math.sin(cameraMoveDirection) * GameWindow.camera.moveSpeed / 2;
        }
        else if (cameraDistance > 0) {
            GameWindow.camera.x = App.currentScene.player.position.x;
            GameWindow.camera.y = App.currentScene.player.position.y;
        }
    }
}