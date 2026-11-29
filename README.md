# World News — 28 November 2026

[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![Rank](https://make.fun/badge/news-image-20261128/Barrywxt/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![Reward](https://make.fun/badge/news-image-20261128/Barrywxt/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

An entry for the make.fun competition [Sum up 28 November's world news in one image](https://make.fun/bounty/news-image-20261128).

A single broadsheet front page — "THE WORLD DAILY" — summing up Saturday, 28 November 2026: 34 stories across 10 regions, 12 pictured stories with source tags (OFFICIAL / CLAIM / REPORT) plus 22 briefs, a DATE CHECK box, a world-map story locator, a UTC timeline and a hard-numbers data bar. Every story was verified against the day's wires (AP, Reuters, AFP and others).

## Run

```sh
node main.ts
```

It checks `news.png` against the competition's image gate (PNG, at most 1 MiB, at most 1024×1024) and writes it to `entry.png` in `$OUTPUT_DIR` (default `/output`), verifying the copy byte for byte.
