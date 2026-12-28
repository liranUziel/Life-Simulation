//TO DO : make the world width and height private
import { Random } from './lib/Math.js';

export class World {
    
    constructor(width=10, height=10,seed=0,cells=[],foods=[]) {

        this.width = width
        this.height = height
        this.cells = cells
        this.foods = foods
        this.random = new Random(seed);
    }
    spawnFood() {
        const x = Math.floor(this.random.next() * this.width);
        const y = Math.floor(this.random.next() * this.height);
        this.foods.push({x, y});
    }
    addCell(cell) {
        cell.world = this;
        this.cells.push(cell);
    }

    isInside(x, y) {
        return x >= 0 && x < this.width && y >= 0 && y < this.height;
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
                alive: cell.alive,
                hunger: cell.hunger
            })),
            foods: this.foods.map(food => ({
                x: food.x,
                y: food.y
            }))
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
                    }else if (this.foods.some(food => food.x === x && food.y === y)){
                        text += 'F';
                    }else{
                        text += '.';
                    }
                }
            }
            text += '\n';
        }
        return text;
    }
    whatIsAt(x, y){
        const seenObject = []
        for (let cell of this.cells){
            if(cell.x === x && cell.y === y){
                seenObject.push('cell');
            }
        }
        for (let food of this.foods){
            if(food.x === x && food.y === y){
                seenObject.push('food');
            }
        }
        return seenObject;
    }

    consumeFoodAt(x, y){
        for (let i = 0; i < this.foods.length; i++){
            const food = this.foods[i];
            if (food.x === x && food.y === y){
                return this.foods.splice(i, 1)[0];
            }
        }
    }

    tick(){
        for (let cell of this.cells){
            cell.tick();
        }
    }

    see(viewer){
        const seen = [];
        for (const food of this.foods) {
            if (viewer.vision.contains(viewer.x, viewer.y, viewer.facing, food.x, food.y)) {
                seen.push({ type: 'food', distance: Math.hypot(food.x - viewer.x, food.y - viewer.y) });
            }
        }
        for (const other of this.cells) {
            if (other === viewer) continue;
            if (viewer.vision.contains(viewer.x, viewer.y, viewer.facing, other.x, other.y)) {
                seen.push({ type: 'cell', distance: Math.hypot(other.x - viewer.x, other.y - viewer.y) });
            }
        }
        seen.sort((a, b) => a.distance - b.distance);
        return seen.map(thing => thing.type);
    }
}