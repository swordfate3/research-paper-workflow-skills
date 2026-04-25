# Experiment Design For Paper Reproduction

## Script Requirements

Each experiment script should:

- live under `experiments/`;
- expose meaningful CLI arguments;
- validate argument ranges;
- print or save structured results;
- use deterministic seeds where randomness is involved;
- document default parameters in README or usage guide.

## Output Requirements

Prefer dataclasses, JSON, CSV, or clearly named result fields.

Every output field needs an explanation:

- what it counts or measures;
- what units it uses;
- what value supports the paper claim;
- what value indicates failure or random behavior.

## Scale Labels

Use these labels consistently:

- `demo`: tiny sample for interface sanity.
- `scaled`: smaller but meaningful version of paper experiment.
- `paper-scripted`: original parameters are represented but not run.
- `paper-run`: original scale was actually executed.

## Comparison

When possible, compare:

- correct vs random;
- correct vs wrong key;
- proposed method vs baseline;
- small-scale vs full-size behavior.
