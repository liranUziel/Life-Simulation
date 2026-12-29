# Life Sim

Life Sim is an artificial life experiment, where tiny, simple cells with self-growing brains learn how to survive, with no behaviour or algorithm written by hand. The goal is to tweak the parameters of the world's rules and watch patterns emerge, like foraging, hoarding, stealing, and more.

## Run it

You need [Node.js](https://nodejs.org). Then:

```
node main.js
```

## What you will see

- `C` is a living cell, `X` is a dead one, and `F` is food.
- Each line shows the cell's age, its brain's current state, where it is, how hungry it is, and how much life it has left.
- At the end you see every rule the brain invented.

Change `SEED` in `main.js` to get a different world and a different brain. The same seed always gives the same life.

## Follow it step by step

Every step of the project has its own version:

```
git tag
git switch --detach v0.1.0-alpha.3
git switch main
```

| Version | What was added |
| --- | --- |
| alpha.1 | Project setup |
| alpha.2 | A blank world |
| alpha.3 | A cell that ages and dies |
| alpha.4 | Hunger |
| alpha.5 | Food |
| alpha.6 | Eyes |
| alpha.7 | Turning, walking and running |
| alpha.8 | A brain that invents its own rules |