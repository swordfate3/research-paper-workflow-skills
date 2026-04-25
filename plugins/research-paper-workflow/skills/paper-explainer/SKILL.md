---
name: paper-explainer
description: Use when the user asks to explain, summarize, teach, translate, or deeply analyze an academic paper, PDF, paper_md extraction, arXiv paper, technical report, or research article in a complete but plain-language way. Produces full-paper walkthroughs, section-by-section explanations, theorem/algorithm tables, examples, complexity interpretation, limitations, and implementation mapping when a codebase exists.
---

# Paper Explainer

## Goal

Turn any research paper into a complete, plain-language explanation that a motivated reader can follow without losing the paper's real technical content.

Prefer Chinese output when the user writes Chinese. Preserve paper titles, symbols, function names, theorem numbers, and code identifiers exactly when useful.

## Workflow

1. **Collect source material**
   - Prefer the user's provided PDF, `paper_md/`, extracted Markdown, repo docs, and local code over memory.
   - If only a PDF exists, extract text before explaining.
   - If a codebase exists, inspect docs/tests/scripts enough to connect paper ideas to implementation.

2. **Build a paper map before writing**
   - Identify abstract, introduction, preliminaries, related work, methods, algorithms, experiments, complexity, limitations, appendices, and references that matter.
   - List every theorem, lemma, proposition, algorithm, table, figure, and appendix.
   - Mark OCR-noisy passages and avoid overclaiming exact formulas when extraction is unclear.

3. **Explain in two passes**
   - Pass 1: Write the story line: problem, old method, new insight, core mechanism, result.
   - Pass 2: Add section-by-section coverage, concrete examples, theorem/algorithm quick tables, complexity interpretation, and limitations.

4. **Use examples aggressively**
   - Create toy examples when the paper is abstract.
   - Use real numbers from the paper or code outputs when available.
   - For algorithms, show a minimal input, intermediate state, output, and how to read the result.

5. **Preserve rigor without dumping formulas**
   - Translate each important formula into "what this is checking" and "why it matters".
   - Keep exact notation only where needed to map back to the paper.
   - Explain assumptions, independence claims, probability statements, and complexity units.

6. **Write the document**
   - Default path for a repo: `docs/论文通俗解读.md` for Chinese, or `docs/paper_plain_language_explanation.md` for English.
   - If that file already exists, rewrite or extend it into a complete version rather than appending disconnected notes.
   - Include a coverage checklist near the end so the user can see what is covered and what remains only briefly summarized.

7. **Validate coverage**
   - Confirm every major paper section appears in the explanation.
   - Confirm every theorem/lemma/algorithm has at least a one-line plain-language meaning.
   - Confirm complexity numbers are explained with units.
   - Confirm the final document clearly separates paper claims, implementation status, and your own inference.

## Required Output Shape

Use this order unless the paper needs a clearly better structure:

1. One-sentence summary
2. Why the paper matters
3. Background concepts
4. Old/baseline method
5. New idea
6. Core technical mechanism with examples
7. Algorithm walkthroughs
8. Experiment and complexity interpretation
9. Limitations and assumptions
10. Appendix/extra material explained
11. Theorem/lemma/algorithm quick table
12. Codebase mapping, if a repository exists
13. What to read next

## Reference Files

Load these only when useful:

- `references/explanation-template.md`: reusable full-paper explanation outline.
- `references/coverage-checklist.md`: final completeness checklist.
- `references/example-mixture-differential.md`: worked pattern based on the AES mixture differential paper.
