import { App } from "./app.js";
import { GameWindow } from "./game.js";
import { KeyboardInput } from "./input.js";
import { Animation, MathExtras } from "./math.js";

export class GameObject {
    sprite = new Image();
    defaultDrawScale = 1.0;
    animationTimer = 0;
    animationType = 'idle';
    animationTransitionTimer = 0;
    direction = 0;
    tempDirection;
    position = {
        x: 0,
        y: 0,
    }
    drawModifiers = {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1.0,
    }

    constructor({src, scale = 1.0, xPos, yPos}) {
        this.sprite.style.imageRendering = "pixelated";
        this.sprite.src = `${App.directories.assets}${src}`;
        this.defaultDrawScale = scale;
        this.sprite.onload = () => {
            App.startAnimating();
        }
    }

    moveInDirection({direction = this.direction, speed}) {
        this.position.x += Math.cos(direction) * speed;
        this.position.y += Math.sin(direction) * speed;
    }

    /*
    WALKING ANIMATION
    The important breakpoints here to know are:
    0       perfectly in between left leg down and right leg down, heading towards right leg down
    0.25    right leg strikes the ground
    0.5     in between again, heading towards left leg down
    0.75    left leg strikes the ground
    */

    playAnimation({speed, decimalPlaces}) {
        if (this.animationType == 'idle')
            this.animationType = 'start-walk';

        this.animationTimer = MathExtras.round({input:(this.animationTimer + speed) % 1, decimalPlaces:decimalPlaces});

        if (this.animationType == "start-walk") {
            this.drawModifiers.y = Animation.bounce({input:(this.animationTimer + 0.25) * 4 % 1, scale:-15});

            if ((this.animationTimer + 0.25) % 0.5 == 0) {
                this.animationType = "walk";
            }
        }
        else if (this.animationType == "stop-walk") {
            this.drawModifiers.y = Animation.bounce({input:(this.animationTimer + 0.25) * 4 % 1, scale:-5});

            if (this.animationTimer % 0.5 == 0) {
                this.animationType = "start-walk";
            }
            else if (Math.abs(this.animationTimer - 0.5) <= 0.125) {
                this.animationType = "walk";
            }
        }
        else {
            this.drawModifiers.y = Animation.bounce({input:(this.animationTimer + 0.25) * 2 % 1, scale:-30});
        }
        
        this.drawModifiers.rotation = Animation.jagged({input:this.animationTimer, scale:Math.PI / 8});
    }

    settleAnimations() {
        if (this.animationType == 'start-walk' || this.animationType == 'walk' || this.animationType == 'stop-walk')
            this.settleAnimationWalk({speed:0.025, decimalPlaces:3});
    }

    settleAnimationWalk({speed, decimalPlaces}) {
        if (this.animationType != 'idle')
                this.animationTimer = MathExtras.round({input:(this.animationTimer + speed) % 1, decimalPlaces:decimalPlaces});
        if (this.animationType == 'walk' || this.animationType == 'start-walk') {
            if (this.animationType == 'walk')
                this.drawModifiers.y = Animation.bounce({input:(this.animationTimer + 0.25) * 2 % 1, scale:-30});
            else
                this.drawModifiers.y = Animation.bounce({input:(this.animationTimer + 0.25) * 2 % 1, scale:-15});
            
            if ((this.animationTimer + 0.25) % 0.5 == 0) {
                this.animationType = "stop-walk";
            }
        }
        else if (this.animationType == 'stop-walk') {
            this.drawModifiers.y = Animation.bounce({input:(this.animationTimer + 0.25) * 4 % 1, scale:-5});

            if (this.animationTimer % 0.5 == 0) {
                this.animationType = "idle";
            }
        }
        
        this.drawModifiers.rotation = Animation.jagged({input:this.animationTimer, scale:Math.PI / 8});
    }

    draw() {
        let drawWidth = this.sprite.naturalWidth * this.defaultDrawScale * this.drawModifiers.scale * GameWindow.camera.zoom;
        let drawHeight = this.sprite.naturalHeight * this.defaultDrawScale * this.drawModifiers.scale * GameWindow.camera.zoom;
        let drawX = (drawWidth) / -2;
        let drawY = (drawHeight) / -2;
        GameWindow.ctx.translate(GameWindow.canvas.width / 2 + (this.position.x - GameWindow.camera.x) * GameWindow.camera.zoom, GameWindow.canvas.height / 2 + (this.position.y - GameWindow.camera.y + this.drawModifiers.y) * GameWindow.camera.zoom);
        GameWindow.ctx.rotate(this.drawModifiers.rotation);
        GameWindow.ctx.drawImage(this.sprite, drawX, drawY, drawWidth, drawHeight);
        GameWindow.resetTransform();
    }
}

export class Npc extends GameObject {

}

export class PlayerCharacter extends GameObject {
    update() {
        let moving = false;
        let moveSpeed = 4;
        this.tempDirection = 0;

        if (App.inputMode == 'keyboard') {
            moving = this.updateKeyboardInput();
        }

        if (moving) {
            this.moveInDirection({direction: this.tempDirection, speed: moveSpeed});
            this.playAnimation({speed:0.025, decimalPlaces:3});
        }
        else {
            this.settleAnimations();
        }
    }

    updateKeyboardInput() {
        if (KeyboardInput.held.w && !KeyboardInput.held.s) {
            this.tempDirection = 6; // up
        }
        else if (KeyboardInput.held.s && !KeyboardInput.held.w) {
            this.tempDirection = 2; // up
        }
        if (KeyboardInput.held.a && !KeyboardInput.held.d) {
            if (this.tempDirection / 2 % 2) // moving up or down
                this.tempDirection = (this.tempDirection + 4) / 2; // average the move direction with 4 (left), producing a diagonal
            else
                this.tempDirection = 4; // left
        }
        if (KeyboardInput.held.d && !KeyboardInput.held.a) {
            if (this.tempDirection == 6) // moving up
                this.tempDirection = 7; // diagonal up/right
            else if (this.tempDirection == 2) // moveing down
                this.tempDirection = 1; // diagonal down/right
            // otherwise just leave zero, which means right
        }
        if ((KeyboardInput.held.w != KeyboardInput.held.s) || (KeyboardInput.held.a != KeyboardInput.held.d)) {
            this.tempDirection *= Math.PI / 4;
            return true;
        }
    }
}