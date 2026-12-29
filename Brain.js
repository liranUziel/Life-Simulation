import { ACTIONS } from './Actions.js';

export class Brain {

    constructor(random) {
        this.random = random;
        this.current = 0;
        this.nextId = 1;
        this.rules = { 0: {} };
    }

    decide(input) {

        const rule = this.rules[this.current][input];

        if (rule) {
            this.current = rule.next;
            return rule.action;
        }

        const names = Object.keys(ACTIONS);
        const action = names[this.random.int(names.length)];

        const ids = Object.keys(this.rules).map(Number);
        const buildNew = this.random.next() < 0.5;
        let next;

        if (buildNew && ids.length < 8) {
            next = this.nextId++;
            this.rules[next] = {};
        } else {
            next = ids[this.random.int(ids.length)];
        }
        
        this.rules[this.current][input] = { action, next };
        this.current = next;
        return action;
    }
}