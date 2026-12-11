# OpenSauce project page

Static site (HTML/CSS/JS, no build step). All text, links, numbers and the video list live in `js/config.js`.

## Preview locally

```bash
npx --yes http-server@14.1.1 . -a 127.0.0.1 -p 4180 -c-1
# open http://127.0.0.1:4180
```

The preview server supports HTTP byte ranges so the player can seek to parts of a video that have yet to load.

## Adding media

Put clips in `assets/videos/` using the file names listed in `js/config.js`. Until a file exists, its slot shows a placeholder tile, and the hero shows the animated transfer scene.

| Slot | File | Notes |
| --- | --- | --- |
| Opening (hero) | `hero.mp4` | real-robot clip, 10–20 s, loops muted behind the title |
| Hard tasks (Sec. 02) | set `src` in `hardDemos.items` (tangram, portrait) | empty `src` shows a "video coming soon" tile; optional `poster` image |
| Sim-to-real demos | `sim2real_pickplace.mp4`, `sim2real_push_grasp.mp4`, `sim2real_pour.mp4` | 5–15 s loops. Add or remove entries in `demos`. |
| Real-to-real pairs | NERO: `real2real_pour.mp4` | For each task in `demos`, set `clips.from` for LIFT3 and `clips.to` for NERO. Empty paths show placeholders. |
| Sim-to-sim pairs | `sim2sim/<task>-source.mp4`, `sim2sim/<task>-target.mp4` | In `demos`, `clips.from` is RoboDojo and `clips.to` is RoboSuite or RLBench. |
| Out-of-distribution pairs | `ofd/{drawer,mug,kettle}-{source,target}.mp4` | In `demos`, `clips.from` is RoboCasa and `clips.to` is LIBERO. |
| Walkthrough | `walkthrough.mp4` | longer clip; set chapter times in `walkthrough.chapters` |
| WeChat QR (Community) | `assets/images/wechat-qr.png` | square PNG, at least 600×600; set `updated` on the `wechat` entry of `community.channels` to the date you replaced it |
| Feishu QR (Community) | `assets/images/feishu-qr.png` | square PNG, at least 600×600; the invite link goes in `url` of the `feishu` entry |
| Discord invite (Community) | `url` of the `discord` entry in `community.channels` | a non-expiring invite link; `qr` is optional |

Web-friendly encoding (H.264, no audio, starts playing before fully downloaded):

```bash
ffmpeg -i input.mov -an -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p \
  -vf "scale=1920:-2" -movflags +faststart assets/videos/hero.mp4
```

Use `scale=1280:-2` and `-crf 26` for demo-grid clips to keep the page light.

WeChat group QR codes expire after 7 days and stop accepting scans once a group passes 200 members. To avoid weekly updates, use the QR code of an assistant account that invites people into the group, and change `titleZh` of the `wechat` entry accordingly (e.g. 扫码添加小助手，邀请你进群). Feishu group QR codes and links can be set to never expire in the group settings; for Discord, create an invite with "Expire after: Never". A channel with neither `qr` nor `url` shows a "coming soon" placeholder.

## Results and figures

Numbers in `headline`, `transferTable`, `comparison`, `models` and `principles` follow the OpenSauce technical report (Overleaf, commit 7e4e852). `null` renders as "TBD". Figures in `assets/images/` (`overview.png` = paper teaser, `transfer-routes.jpg` = skill-transfer figure) are rendered from the paper PDFs; the affiliation list follows the paper's `authors.tex`. University emblems are taken from the paper's logo assets. Spirit AI uses its official wordmark and symbol as shown on the OpenSauce Community page.

## Before publishing

- Fill in the arXiv and Code links (empty links render as "soon"), the arXiv id and year in `bibtex`, and the placeholders in `openSource.info`.

## License

Apache License 2.0 — see [LICENSE](LICENSE).
