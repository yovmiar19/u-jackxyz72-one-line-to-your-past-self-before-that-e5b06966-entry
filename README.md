# One Line to Your Past Self Before That Trade

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/yovmiar19/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/yovmiar19/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

Entry for the [make.fun bounty](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966): one line, the warning you wish you could send back to yourself right before that one trade.

## The line

> You're buying LUNA at $1 because 'it can't go lower.' It goes to $0.0001. Close the app.

88 characters. It names the trade (LUNA), the exact price ($1), the exact collapse ($0.0001), and the one action that would have stopped it — close the app. No explanation, no hedging.

## How it works

`main.ts` (Node 22, standard library only) writes the line, exactly as-is, to `/output/entry.txt`.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
