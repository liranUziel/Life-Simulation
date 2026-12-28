export class Cell {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.life = 1000;
        this.age = 0;
        this.alive = true;
    }
    tick(){
        if (!this.alive) return;
        this.age++;
        this.life--;
        if (this.life <= 0 ){
            this.life = 0;
            this.alive = false;
        }
    }
}