import { HUNGER_COSTS } from './Hunger.js';

export class Cell {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.life = 1000;
        this.age = 0;
        this.alive = true;
        this.hunger = 0;
    }
    tick(){
        if (!this.alive) return;
        this.age++;
        this.hunger = Math.min(this.hunger + 1, 100);
        const level = Math.floor(this.hunger / 10);
        this.life -= HUNGER_COSTS[level];
        if (this.life <= 0 ){
            this.life = 0;
            this.alive = false;
        }
    }
}