import { HUNGER_COSTS } from './Hunger.js';
import { Vision } from './VIstion.js';

export class Cell {
    world = null;
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.life = 1000;
        this.age = 0;
        this.alive = true;
        this.hunger = 0;
        this.facing = 0;
        this.vision = new Vision(4, 90);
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
}