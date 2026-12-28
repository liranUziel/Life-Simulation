import { World } from './World.js';
import { Cell } from './Cell.js';

const SEED = 1;
const FOOD_COUNT = 10;
const STEPS = 10;

function check(name, got, expected) {
    const result = got === expected ? 'ok  ' : 'FAIL';
    console.log(`${result} ${name}: got ${got}, expected ${expected}`);
}

function buildWorld(seed) {
    const world = new World(10, 5, seed);
    for (let i = 0; i < FOOD_COUNT; i++) {
        world.spawnFood();
    }
    return world;
}

console.log('Life Sim starting\n');

const world = buildWorld(SEED);
const walker = new Cell(3, 2, 'WALK');
world.addCell(walker);

console.log('start');
console.log(world.toText());

for (let i = 1; i <= STEPS; i++) {
    world.tick();
    console.log(`step ${i}: x ${walker.x}, y ${walker.y}, hunger ${walker.hunger}, foods ${world.foods.length}`);
    console.log(world.toText());
}

console.log('Checks');
check('ate the food at 4, 2', world.foods.length, FOOD_COUNT - 1);
check('stopped at the right edge', walker.x, 9);
check('stayed on its row', walker.y, 2);