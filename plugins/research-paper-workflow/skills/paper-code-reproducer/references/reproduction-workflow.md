# End-To-End Paper Reproduction Workflow

## 1. Intake

Collect:

- PDF or extracted Markdown;
- official code and supplementary files;
- datasets or generation rules;
- current repository layout;
- expected metrics and experiment tables.

## 2. Paper Map

Create a table:

| Paper part | Claim / algorithm / experiment | Code target | Test target | Status |
| --- | --- | --- | --- | --- |

Use statuses:

- `done`
- `partial`
- `scaled`
- `blocked`
- `not-started`

## 3. Minimal Verifiable Path

Pick the smallest path that can prove the implementation direction:

1. one primitive;
2. one paper invariant;
3. one deterministic example;
4. one small experiment;
5. one negative or random case.

## 4. Expand To Paper Coverage

Implement remaining algorithms in dependency order. For each algorithm:

- identify inputs and outputs;
- implement helper functions;
- add tests;
- add experiment script;
- document parameters and result interpretation.

## 5. Paper-Scale Boundary

For each experiment, mark:

- exact paper scale runnable now;
- scaled version runnable now;
- scripted but too expensive;
- missing due to unavailable data or ambiguous paper details.

Never blur these categories.
