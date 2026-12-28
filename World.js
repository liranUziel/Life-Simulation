//TO DO : make the world width and height private

export class World {
    
    constructor(width=10, height=10,cells=[],foods=[]) {

        this.width = width
        this.height = height
        this.cells = cells
        this.foods = foods
    }

    addCell(cell) {
        this.cells.push(cell);
    }

    snapshot() {
        return {
            width: this.width,
            height: this.height,
            cells: this.cells.map(cell => ({
                x: cell.x,
                y: cell.y,
                life: cell.life,
                age: cell.age,
                alive: cell.alive
            })),
            foods: this.foods
        }
    }
    toText(){
        let text = '';
        for (let y = 0; y < this.height; y++){
            for (let x = 0; x < this.width;x++){
                for (let cell of this.cells){
                    if(cell.x === x && cell.y === y){
                        if(cell.alive){
                            text += 'C';
                        }else{
                            text += 'X';
                        }
                    }else{
                        text += '.';
                    }
                }
            }
            text += '\n';
        }
        return text;
    }
    tick(){
        for (let cell of this.cells){
            cell.tick();
        }
    }
}