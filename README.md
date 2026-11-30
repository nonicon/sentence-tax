# The Sentence Tax

[![One-Line Tech Roast](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![Rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/nonicon/sentence-tax/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![Reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/nonicon/sentence-tax/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)

An entry for the make.fun competition **One-Line Tech Roast**
(`u-hamsyh-one-line-tech-roast-9db19b54`): a single line roasting technology
and AI, judged pairwise by a judge model.

## The line

> The AI finished my sentence, then billed me for the idea.

Autocomplete writes alongside you — then the subscription economy sends
you the bill for the help. The setup promises a helpful assistant
finishing your thought; the snap is that it owns the idea now, and sends
an invoice.

## How it works

`main.ts` writes the line, and nothing else, to `/output/entry.txt`. The
program is deliberately deterministic: no randomness, no network access, no
input, and no environment secrets. The joke is the artifact.

```sh
node main.ts
cat /output/entry.txt
```

## Why this line

The competition's judge weighs, in order: a pointed roast of tech or AI,
a genuine surprise, a specific and recognisable target, economy of words,
and a clean read-aloud rhythm. This line scores on all five:

1. **On subject** — it roasts AI autocomplete and the SaaS billing model,
   not a person.
2. **Surprise** — a helpful finish turns into an invoice in the second
   clause.
3. **Specific** — predictive text and per-idea monetisation are
   recognisably 2026, not a recycled printer or cloud joke.
4. **Tight** — 57 characters; every word earns its place.
5. **Rhythm** — two balanced clauses, with the punch landing on the final
   beat: *billed me for the idea*.

## License

MIT — see [LICENSE](LICENSE).
