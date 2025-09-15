export class KeyboardInput {
    static held = {
        w: false,
        a: false,
        s: false,
        d: false,
    }

    static keyDown(event) {
        switch (event.key) {
            case 'w':
                KeyboardInput.held.w = true;
                break;
        
            case 'a':
                KeyboardInput.held.a = true;
                break;
        
            case 's':
                KeyboardInput.held.s = true;
                break;
        
            case 'd':
                KeyboardInput.held.d = true;
                break;
        
            default:
                break;
        }
    }
    static keyUp(event) {
        switch (event.key) {
            case 'w':
                KeyboardInput.held.w = false;
                break;
        
            case 'a':
                KeyboardInput.held.a = false;
                break;
        
            case 's':
                KeyboardInput.held.s = false;
                break;
        
            case 'd':
                KeyboardInput.held.d = false;
                break;
        
            default:
                break;
        }
    }
}