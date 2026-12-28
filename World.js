//TO DO : make the world width and height private

export class World {
    
    constructor(width=10, height=10,cells=[],foods=[]) {

        this.width = width
        this.height = height
        this.cells = cells
        this.foods = foods
    }
    snapshot() {
        return {
            width: this.width,
            height: this.height,
            cells: this.cells,
            foods: this.foods
        }
    }
    toText(){
        let text = '';
        for (let y = 0; y < this.height; y++){
            for (let x = 0; x < this.width;x++){
                text += '.'
            }
            text += '\n';
        }
        return text;
    }
}