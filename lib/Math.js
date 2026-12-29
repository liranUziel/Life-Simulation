export function lerp(start,end,step){
    return start + (end - start) * step;
}

export function sigmoid(x){
    return 1 / (1 + Math.exp(-x));
}

// Mulberry32: a small, well-known seeded random generator
export class Random {
    constructor(seed) {
        this.state = seed;
    }
    // Returns a number from 0 up to, but not including, 1
    next() {
        this.state = (this.state + 0x6D2B79F5) | 0;
        let t = this.state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    int(max) {
        return Math.floor(this.next() * max);
    }
}

export function angleBetween(alpha, beta) {
    const diff = Math.abs(alpha - beta);
    return Math.min(diff, 360 - diff);
}