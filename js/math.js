export class Animation {
    static modifyFromParams({input, scale = 1, outputOffset = 0, decimalPlaces}) {
        return MathExtras.round({input:scale * (input + outputOffset), decimalPlaces:decimalPlaces});
    }

    static jagged({input, scale, inputOffset = 0, outputOffset, decimalPlaces}) {
        // between 0-0.25, starting from 0 and moving to 1
        // between 0.25-0.75, starting from 1 and moving to -1
        // between 0.75-1, starting from -1 and moving to 0
        let output = 0;
        if (input >= 0.75)
            output = -1 + input % 0.25 * 4;
        else if (input >= 0.25)
            output = 1 - (input - 0.25) * 4;
        else
            output = input * 4;

        return this.modifyFromParams({input:output, scale:scale, outputOffset:outputOffset, decimalPlaces:decimalPlaces});
    }

    static bounce({input, scale, inputOffset = 0, outputOffset, decimalPlaces}) {
        // at 0, we're on the ground (0)
        // at 0.5, we're at our peak (1)
        // at 1, we're back on the ground (0)
        let output = Math.abs(Math.sin(input * 10 / Math.PI))
        return this.modifyFromParams({input:output, scale:scale, outputOffset:outputOffset, decimalPlaces:decimalPlaces});
    }
}

export class MathExtras {
    static round({input, decimalPlaces}) {
        if (decimalPlaces === undefined) return input;
        return Math.round(input * 10 ** decimalPlaces) / 10 ** decimalPlaces;
    }
}