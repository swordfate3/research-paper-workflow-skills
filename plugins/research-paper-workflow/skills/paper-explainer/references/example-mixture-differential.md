# Example Pattern: Mixture Differential Paper

Use this as a pattern for cryptography and algorithm papers.

## Good Explanation Shape

1. State that full AES is not broken; the work studies reduced-round AES.
2. Explain the old `multiple-of-8` property as "counting special collisions".
3. Explain the new idea as "mix generating variables and check whether a subspace event stays synchronized".
4. Introduce subspaces as "allowed active byte positions".
5. Show a concrete pair:

```text
P1 = (z1,w1)
P2 = (z2,w2)
Q1 = (z1,w2)
Q2 = (z2,w1)
```

6. Emphasize that the ciphertext differences need not be equal; only membership in `M_J` must match.
7. Explain key recovery as "guess one key diagonal, peel off one round, reuse the 4-round checker".
8. End with reproduction boundary: scaled verification is not the same as paper-scale complexity.

## Avoid

- Saying "AES is broken".
- Treating reduced-round results as practical full AES attacks.
- Dumping formulas without telling the reader what is being checked.
- Omitting data/time/memory units.
