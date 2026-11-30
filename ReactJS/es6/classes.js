class Stationary {

    constructor(color) {
        this.color = color;
    }

    getColor() {
        return this.color;
    }
}

let pen = new Stationary("blue");
console.log(pen.getColor());

let pencil = new Stationary("black");
console.log(pencil.getColor());
