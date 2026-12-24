# Why Ants Never Get Stuck in Traffic

> **Pack humans bumper-to-bumper and a highway collapses into gridlock. Pack ants to 80% density — why does flow stay flat?**

Classic Greenshields human traffic collapses to 0 flow at jam density, whereas cooperative ant trails plateau near ~95% of peak capacity even at extreme crowding!

- **Live interactive site:** [https://sanh2o.github.io/ant-colony-highway-zero-jam-physics/](https://sanh2o.github.io/ant-colony-highway-zero-jam-physics/)
- **Study ID:** Tier 3 `#415` · Wild animal, insect & biomechanical engineering · Parent: `MargaGrid`
- **Coverage:** GLOBAL, BR, IN, DE

## Practical takeaway

- Autonomous platoon design borrows straight from ants: smooth spacing & tiny reaction delay double peak freeway flow.
- As a human driver, leaving a generous buffer and coasting instead of stabbing the brakes dissolves phantom jams behind you.

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Ant plateau is normalized and stylized; real ants eventually slow if physical body clogging exceeds ~90% occupancy.

## License

MIT License — see [`LICENSE`](LICENSE).
