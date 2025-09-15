export class GameWindow {
    static canvas;
    static ctx;
    static camera = {
        x: 0,
        y: 0,
        zoom: 1.0,
        moveSpeed: 4,
    };

    static resize(event) {
        GameWindow.canvas.width = window.innerWidth;
        GameWindow.canvas.height = window.innerHeight;
        GameWindow.ctx.imageSmoothingEnabled = false;
    }

    static clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    // Reset to the default transformation matrix
    static resetTransform() {
        this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
}

/*
Game Scene object
This object represents a scene loaded in the game
It includes all objects that must be drawn or updated
Only one Game Scene will be active at a time
*/
export class GameScene {
    objects = [];
    player;

    addObject(objectToAdd) {
        this.objects.push(objectToAdd);
    }

    addPlayer(playerToAdd) {
        this.player = playerToAdd;
    }

    update() {
        this.player.update();
    }

    draw() {
        this.player.draw();
        for (const gObject of this.objects) {
            gObject.draw();
        }
    }
}