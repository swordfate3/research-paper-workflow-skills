---
name: paper-code-reproducer
description: Use when the user asks to implement, reproduce, verify, port, benchmark, or turn an academic paper into code, experiments, tests, documentation, or a runnable research project. Handles PDFs, paper_md folders, arXiv papers, algorithm descriptions, and existing repos. Produces paper-to-code maps, implementation gap checklists, verified code, experiment scripts, tests, README usage from environment setup, theory explanation docs, and honest reproduction reports.
---

# Paper Code Reproducer

## Goal

Convert a research paper into a runnable, tested, documented reproduction project while staying honest about what is implemented, what is verified, and what remains paper-scale or ambiguous.

This skill is for end-to-end paper reproduction: code, experiments, validation, explanation, and usage docs.

## Non-Negotiables

- Do not claim "complete reproduction" until the paper's algorithms, experiments, metrics, and scale are actually implemented or explicitly represented by verified scaled experiments.
- Always distinguish:
  - **mechanism reproduction**: the method is implemented and tested on controlled examples;
  - **scaled verification**: smaller experiments validate behavior;
  - **paper-scale reproduction**: original data sizes, metrics, and complexity are run or faithfully scripted.
- Prefer primary sources: the paper, official code, official datasets, and the local repo.
- Add tests before or alongside risky implementation.
- Produce usage docs that start from environment setup.

## Workflow

1. **Collect and normalize paper inputs**
   - Locate PDF, `paper_md/`, extracted Markdown, supplementary material, official code, and existing repo files.
   - If extraction is missing, extract or ask for the PDF only when local extraction is impossible.
   - Record source paths in the reproduction docs.

2. **Create a paper-to-code map**
   - Write or update `docs/paper_to_code_map.md`.
   - Map each paper section, theorem, algorithm, table, and experiment to code files, tests, scripts, or "not implemented".
   - Use this map as the project control surface.

3. **Create an implementation gap checklist**
   - Write or update `docs/implementation_gap_checklist.md`.
   - Separate gaps into: primitives, core algorithm, experiments, paper-scale runs, docs, and validation.
   - Prioritize the smallest verifiable path first.

4. **Design the reproduction architecture**
   - Keep primitives, model/algorithm logic, experiment drivers, evaluation, and docs separate.
   - Match the existing repo style.
   - Avoid framework overbuild unless the paper truly needs it.

5. **Implement in verified layers**
   - Layer 1: mathematical primitives and data structures.
   - Layer 2: core paper algorithms.
   - Layer 3: minimal deterministic examples.
   - Layer 4: scaled experiments.
   - Layer 5: paper-scale experiment scripts or explicit feasibility notes.

6. **Add experiments, not just library code**
   - Put runnable scripts under `experiments/`.
   - Each script must document parameters, defaults, output fields, and interpretation.
   - Prefer structured result objects over loose print statements.

7. **Add tests**
   - Unit-test primitives and helper functions.
   - Test theorem/invariant examples.
   - Test CLI smoke behavior where practical.
   - Test wrong or random cases, not just expected successes.

8. **Write the explanation and tutorials**
   - Create or update `docs/论文通俗解读.md` or `docs/paper_plain_language_explanation.md`.
   - Create or update `docs/usage_guide.md`.
   - Update `README.md` from environment setup through scripts, Python API, outputs, and current reproduction boundary.

9. **Verify before final answer**
   - Run the relevant test suite.
   - Run representative experiment scripts.
   - Run `scripts/check_reproduction_artifacts.py` from this skill when available.
   - Summarize verification results and residual gaps.

## Required Deliverables

For a normal reproduction repo, produce or update:

- `README.md`
- `docs/paper_to_code_map.md`
- `docs/implementation_gap_checklist.md`
- `docs/usage_guide.md`
- `docs/论文通俗解读.md` or English equivalent
- `src/` or project-native implementation modules
- `tests/`
- `experiments/`

## Documentation Standard

README and usage docs must include:

- environment requirements;
- installation commands;
- test commands;
- experiment commands;
- parameter explanations;
- sample outputs;
- how to interpret outputs;
- Python/API usage when relevant;
- what is implemented;
- what is not implemented;
- whether results are scaled or paper-scale.

## Reference Files

Load these only when needed:

- `references/reproduction-workflow.md`: full end-to-end workflow.
- `references/deliverables-checklist.md`: acceptance checklist.
- `references/experiment-design.md`: experiment script and result design.
- `references/documentation-template.md`: README and usage-guide template.
