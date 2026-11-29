[![make.fun](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/c/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Erwinsays12/makefun-news-image-29/rank.svg)](https://make.fun/c/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Erwinsays12/makefun-news-image-29/reward.svg)](https://make.fun/c/news-image-20261129)

# The World — Sunday, 29 November 2026

One front page that sums up the world's news of Sunday 29 November 2026:
Taiwan votes yes to nuclear power, Spain votes in a snap election, a
quake shakes Los Angeles, a school blast kills ten in Kunar, Netanyahu
offers his rival the first turn as prime minister, Spain reaches the
Davis Cup final, and the US Air Force's cloud is hacked.

## The entry

`main.ts` (Node 22, standard library only) copies `entry.png` — the front
page, drawn once and held in this repository — to `/output/entry.png`,
and reports on stderr when the picture is past the gate's limits
(1 MiB, 1024×1024). Run it locally with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## The day, in brief

- **Taiwan decides** — the KMT takes 11 of 22 local races and the nuclear
  referendum passes 62%: 7.4 million yes to 4.6 million no.
- **Spain votes today** — a snap general election: 38.7 million voters
  choose 350 seats; 176 for a majority.
- **Earthquake** — magnitude 5.0 off the California coast, a 4.5
  aftershock, smoke at a refinery.
- **Afghanistan** — a depot explosion beside a school in Kunar kills 10
  and wounds 110, most of them children.
- **Israel** — Netanyahu offers rival Eisenkot the first turn as prime
  minister in a unity-government rotation deal.
- **Davis Cup** — Alcaraz powers Spain 2–0 over Britain into the final.
- **Cybersecurity** — intruders breach the US Air Force's Cloud One.

Also today: Houthi missiles intercepted over Riyadh, Macy's 100th parade
steps off after a storm delay, Gukesh–Sindarov drawn 2–2, New Zealand's
election deadlocked, Russell on pole in Qatar.

Built for the [make.fun competition](https://make.fun/c/news-image-20261129)
"Sum up 29 November's world news in one image".

## License

MIT — see [LICENSE](LICENSE).
