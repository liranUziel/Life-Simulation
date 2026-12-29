import { World } from './World.js';
import { Cell } from './Cell.js';
import { Brain } from './Brain.js';
import { Random } from './lib/Math.js';

const SEED = 2;
const WIDTH = 40;
const HEIGHT = 20;
const FOOD_COUNT = 40;
const PRINT_EVERY = 10;
const MAX_TICKS = 2000; // safety stop

const world = new World(WIDTH, HEIGHT, SEED);
for (let i = 0; i < FOOD_COUNT; i++) {
    world.spawnFood();
}

const brain = new Brain(new Random(SEED));
const cell = new Cell(20, 10, 'IDLE', brain);
world.addCell(cell);

console.log('Life Sim starting\n');
console.log(world.toText());

const visited = new Set([`${cell.x},${cell.y}`]);

while (cell.alive && cell.age < MAX_TICKS) {
    const foodBefore = world.foods.length;
    world.tick();
    visited.add(`${cell.x},${cell.y}`);

    const ate = world.foods.length < foodBefore;
    if (cell.age % PRINT_EVERY === 0 || ate || !cell.alive) {
        console.log(
            `age ${cell.age} | state ${brain.current} | at ${cell.x},${cell.y}` +
            ` | hunger ${cell.hunger} | life ${cell.life.toFixed(0)}${ate ? ' | ATE!' : ''}`
        );
    }
}

console.log('\nend');
console.log(world.toText());

console.log(`died at age ${cell.age}`);
console.log(`food eaten: ${FOOD_COUNT - world.foods.length}`);
console.log(`squares visited: ${visited.size}`);
console.log(`states in its brain: ${Object.keys(brain.rules).length}`);
console.log('\nits rules:');
console.table(
    Object.entries(brain.rules).flatMap(([state, rules]) =>
        Object.entries(rules).map(([sees, rule]) => ({
            state, sees, action: rule.action, next: rule.next
        }))
    )
);