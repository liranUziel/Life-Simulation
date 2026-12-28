import { sigmoid, lerp } from './lib/Math.js';

const MIN_COST = 1;
const MAX_COST = 5;
const MAX_LEVEL = 10;

function buildHungerCosts(){
    const lowCost = sigmoid(-5);
    const highCost = sigmoid(5);
    const costs = [];

    for (let i = 0; i <= MAX_LEVEL; i++){
        const curve = sigmoid(i - 5);
        const amount = (curve - lowCost) / (highCost - lowCost);
        const cost = lerp(MIN_COST, MAX_COST, amount);
        costs.push(Math.round(cost * 100) / 100);
    }
    return costs;
}
export const HUNGER_COSTS = buildHungerCosts();