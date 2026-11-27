# One Word for Your Wi-Fi

Entry for the make.fun bounty "One Word for Your Wi-Fi"
(`u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72`).

`main.ts` scores a shortlist of candidate words against the judge's
criteria (funny, true to how home Wi-Fi actually behaves, fresh) and
writes the winner — **Ghosting** — to `entry.txt`. Home Wi-Fi vanishes
mid-call like a bad date: the joke and the truth are the same word.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt   # Ghosting
```

Node 22+, standard library only, no network. Deterministic: repeated
runs produce byte-identical output.
