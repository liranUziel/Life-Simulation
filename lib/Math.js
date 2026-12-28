export function lerp(start,end,step){
    return start + (end - start) * step;
}

export function sigmoid(x){
    return 1 / (1 + Math.exp(-x));
}
