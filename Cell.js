import { HUNGER_COSTS } from './Hunger.js';
import { Vision } from './Vision.js';
import { ACTIONS } from './Actions.js';

const DIRECTIONS = [
    [1, 0],   
    [1, 1],   
    [0, 1],   
    [-1, 1],  
    [-1, 0],  
    [-1, -1], 
    [0, -1],  
    [1, -1]
];

export class Cell {
    world = null;
    constructor(x, y, habit = 'IDLE',brain = null) {
        this.x = x;
        this.y = y;
        this.life = 1000;
        this.age = 0;
        this.alive = true;
        this.hunger = 0;
        this.facing = 0;
        this.vision = new Vision(4, 90);
        this.seen = [];
        this.habit = habit;
        this.brain = brain;
    }

    tick(){
        if (!this.alive) return;

        const input = this.seen[0] ?? 'nothing';
        const action = this.brain ? this.brain.decide(input) : this.habit;

        if (action === 'TURN_LEFT') this.facing = (this.facing + 7) % 8;
        if (action === 'TURN_RIGHT') this.facing = (this.facing + 1) % 8;
        if (action === 'WALK') this.stepForward();
        if (action === 'RUN') {
            this.stepForward();
            this.stepForward();
        }
        this.age++;
        this.hunger = Math.min(this.hunger + 1, 100);
        const level = Math.floor(this.hunger / 10);
        this.life -= HUNGER_COSTS[level] * ACTIONS[action];
        if (this.life <= 0 ){
            this.life = 0;
            this.alive = false;
            return;
        }
        if (this.world ){
            const atLocation = this.world.whatIsAt(this.x, this.y);
            if (atLocation.includes('food')){
                this.consume();
            }
            this.seen = this.world.see(this);
        }

    }

    consume(){
        if (!this.world) return;
            const food = this.world.consumeFoodAt(this.x, this.y);
        if (food){
            this.hunger = Math.max(this.hunger - 30, 0);
        }
    }
    stepForward() {
        const [dx, dy] = DIRECTIONS[this.facing];
        const nextX = this.x + dx;
        const nextY = this.y + dy;
        if (this.world && this.world.isInside(nextX, nextY)) {
            this.x = nextX;
            this.y = nextY;
        }
    }
}