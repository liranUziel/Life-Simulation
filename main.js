import { World } from './World.js';
import { Cell } from './Cell.js';

const SEED = 1;
const FOOD_COUNT = 10;
const FEED_AT_AGE = 50;
const MAX_TICKS = 2000; // safety stop, in case the cell never dies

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

// Build the world and put one cell in it
const world = buildWorld(SEED);
const cell = new Cell(3, 2);
world.addCell(cell);

console.log(world.toText());

// The same seed must always grow the same food
const twin = buildWorld(SEED);
const sameFood = JSON.stringify(world.foods) === JSON.stringify(twin.foods);

let hungerAfterEating = null;
let foodsAfterEating = null;

// Live until the cell dies
while (cell.alive && cell.age < MAX_TICKS) {
    if (cell.age === FEED_AT_AGE) {
        world.foods.push({ x: cell.x, y: cell.y });
        console.log(`--- food dropped on the cell, foods: ${world.foods.length}`);
    }

    world.tick();

    if (cell.age === FEED_AT_AGE + 1) {
        hungerAfterEating = cell.hunger;
        foodsAfterEating = world.foods.length;
    }

    const nearTheMeal = cell.age >= 49 && cell.age <= 52;
    if (cell.age % 25 === 0 || nearTheMeal || !cell.alive) {
        console.log(`age ${cell.age}  hunger ${cell.hunger}  life ${cell.life.toFixed(2)} sees ${cell.seen}`);
    }
}

console.log('\n' + world.toText());

console.log('Checks');
check('same seed, same food', sameFood, true);
check('hunger after eating', hungerAfterEating, 21);
check('foods after eating', foodsAfterEating, FOOD_COUNT);
check('snapshot has hunger', world.snapshot().cells[0].hunger, cell.hunger);
check('age at death', cell.age, 264);
check('life at death', cell.life, 0);

function countSeen(facing) {
    cell.facing = facing;
    return world.see(cell).length;
}

check('facing right', countSeen(0), 4);
check('facing down', countSeen(2), 3);
check('facing left', countSeen(4), 1);
check('facing up', countSeen(6), 2);