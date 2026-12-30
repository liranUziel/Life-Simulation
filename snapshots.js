// Prints the pictures from the blog post, in colour, straight from the simulation.
//
//   node snapshots.js      all nine
//   node snapshots.js 4    only picture 4
import { World } from './World.js';
import { Cell } from './Cell.js';
import { Brain } from './Brain.js';
import { HUNGER_COSTS } from './Hunger.js';
import { Random } from './lib/Math.js';

const SEED = 2;
const HABITS = ['IDLE', 'WALK', 'RUN'];

// ANSI escape codes: hidden text that tells the terminal to change colour
const RESET = '\x1b[0m';
const BOLD = '\x1b[1m';
const rgb = (r, g, b) => `\x1b[38;2;${r};${g};${b}m`;

const GREEN = BOLD + rgb(110, 231, 168);
const RED = BOLD + rgb(255, 107, 107);
const ORANGE = BOLD + rgb(255, 180, 84);
const YELLOW = BOLD + rgb(255, 224, 138);
const CORAL = rgb(255, 143, 107);
const GREY = rgb(154, 159, 184);
const DIM = rgb(74, 78, 102);

const paint = (color, text) => color + text + RESET;

const SQUARE_COLORS = { C: GREEN, X: RED, F: ORANGE, o: YELLOW, '.': DIM };

// Colours every square of a map, with a space between them so it looks less squeezed
function paintMap(text) {
    return text
        .trimEnd()
        .split('\n')
        .map(row => [...row].map(square => paint(SQUARE_COLORS[square], square)).join(' '))
        .join('\n');
}

// ---------- the worlds in the post ----------

function emptyWorld() {
    const world = new World(10, 5, SEED, [], []);
    const cell = new Cell(3, 2);
    world.addCell(cell);
    return { world, cell };
}

function thinkingWorld(width, height, foodCount, x, y) {
    const world = new World(width, height, SEED, [], []);
    for (let i = 0; i < foodCount; i++) world.spawnFood();
    const brain = new Brain(new Random(SEED));
    const cell = new Cell(x, y, 'IDLE', brain);
    world.addCell(cell);
    return { world, cell, brain };
}

// ---------- the starving cells ----------

// My first idea, kept only for picture 4: moving makes the cell hungrier, and nothing else
function firstIdea(habit, hunger, life) {
    const hungerAdded = { IDLE: 1, WALK: 2, RUN: 3 };
    let ticks = 0;
    while (life > 0) {
        ticks++;
        hunger = Math.min(hunger + hungerAdded[habit], 100);
        life -= HUNGER_COSTS[Math.floor(hunger / 10)];
    }
    return ticks;
}

// The real cell: the action multiplies the price of hunger
function realCell(habit, hunger, life) {
    const cell = new Cell(0, 0, habit);
    cell.hunger = hunger;
    cell.life = life;
    while (cell.alive) cell.tick();
    return cell.age;
}

function printTicks(title, ticksFor) {
    console.log(title);
    for (const habit of HABITS) {
        console.log(
            `  ${habit.padEnd(6)} ` +
            paint(GREY, 'dies after ') + paint(YELLOW, ticksFor(habit)) + paint(GREY, ' ticks')
        );
    }
}

// ---------- the nine pictures ----------

const pictures = {
    1: ['A cell with nothing to do', () => {
        const { world } = emptyWorld();
        console.log(paintMap(world.toText()));
    }],

    2: ['The same cell, at the end of its life', () => {
        const { world, cell } = emptyWorld();
        while (cell.alive) world.tick();
        console.log(paintMap(world.toText()));
    }],

    3: ['The price of hunger', () => {
        console.log('hunger      life lost per tick');
        HUNGER_COSTS.forEach((cost, level) => {
            const stars = '*'.repeat(Math.round(cost * 6)).padEnd(32);
            console.log(`level ${String(level).padStart(2)}    ${paint(CORAL, stars)}${cost}`);
        });
    }],

    4: ['Starving cells, first idea', () => {
        printTicks('Not hungry yet:', habit => firstIdea(habit, 0, 1000));
        printTicks('\nAlready starving:', habit => firstIdea(habit, 100, 500));
    }],

    5: ['Starving cells, after the fix', () => {
        printTicks('Already starving, after the fix:', habit => realCell(habit, 100, 500));
    }],

    6: ['Everything the cell can see', () => {
        const cell = new Cell(4, 4);
        let map = '';
        for (let y = 0; y < 9; y++) {
            for (let x = 0; x < 13; x++) {
                if (x === cell.x && y === cell.y) map += 'C';
                else map += cell.vision.contains(cell.x, cell.y, cell.facing, x, y) ? 'o' : '.';
            }
            map += '\n';
        }
        console.log(paintMap(map));
    }],

    7: ['A small world', () => {
        const { world, cell } = thinkingWorld(10, 5, 10, 3, 2);
        while (cell.alive) world.tick();
        console.log(paintMap(world.toText()));
        console.log(`\ndied at age ${cell.age}, food left: ${world.foods.length}`);
    }],

    8: ['Its first meal', () => {
        const { world, cell, brain } = thinkingWorld(40, 20, 40, 20, 10);
        const line = paint(DIM, ' | ');
        while (cell.age < 50) {
            const foodBefore = world.foods.length;
            world.tick();
            const ate = world.foods.length < foodBefore;
            if ((cell.age >= 30 && cell.age % 10 === 0) || ate) {
                const parts = [
                    `age ${cell.age}`,
                    `state ${brain.current}`,
                    `at ${cell.x},${cell.y}`,
                    `hunger ${cell.hunger}`
                ];
                if (ate) parts.push(paint(GREEN, 'ATE!'));
                console.log(parts.join(line));
            }
        }
    }],

    9: ['So close', () => {
        const { world, cell } = thinkingWorld(40, 20, 40, 20, 10);
        while (cell.alive) world.tick();
        console.log(paintMap(world.toText()));
        console.log(`\ndied at age ${cell.age}`);
    }]
};

// ---------- run ----------

const choice = process.argv[2];

if (choice !== undefined && !pictures[choice]) {
    console.log('Choose a picture from 1 to 9, for example: node snapshots.js 4');
} else {
    const numbers = choice ? [choice] : Object.keys(pictures);
    for (const number of numbers) {
        const [title, draw] = pictures[number];
        console.log(paint(GREY, `\n${number}. ${title}\n`));
        draw();
    }
}
