import { angleBetween } from './lib/Math.js';

export class Vision {
    constructor(range, fov){
        this.range = range;
        this.fov = fov;

    }
    contains(cellX, cellY, facing, pointX, pointY) {
        const dx = pointX - cellX;
        const dy = pointY - cellY;

        const distance = Math.hypot(dx, dy);
        if (distance > this.range) return false;

        let angle = Math.atan2(dy, dx) * 180 / Math.PI;

        if (angle < 0) angle += 360;
        const facingAngle = facing * 45;
        return angleBetween(angle, facingAngle) <= this.fov / 2;

    }
}
