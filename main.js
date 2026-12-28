console.log("Life Sim starting");
import { World } from './World.js';
import { Cell } from './Cell.js';

const world = new World(10,5);

// Create Cells
const cellA = new Cell(3, 2);
world.addCell(cellA);
console.log(world.toText());

while(cellA.alive){
    world.tick();
    console.log(world.toText());
    console.log(`Cell A age: ${cellA.age} and life: ${cellA.life}`);
}