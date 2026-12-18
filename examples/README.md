# Gradient gallery

[Open all four studies](https://bnels23.github.io/my-skills/) or save [the standalone HTML](../docs/index.html) and open it offline. The same file includes all screens, controls, illustrations and fonts.

These are visual examples of the two skills applied to LineMint (SportsbookBeater) and FantasyPunting. The comparison tools work. The product screens inside them are static mockups using fictional data. Each Improve study starts from a recreation of the existing screen. The two skills use independent scenarios.

| Study | Prompt | Download the overview |
| --- | --- | --- |
| [LineMint · Mockup](https://bnels23.github.io/my-skills/#linemint-mockup) | Show ten new things LineMint could do with the odds board and ticket history, from a small annotation to a full replay. | [Phone](../docs/linemint-mockup-phone.png) · [Desktop](../docs/linemint-mockup-desktop.png) |
| [LineMint · Improve](https://bnels23.github.io/my-skills/#linemint-improve) | Show ten ways to make the illustrated EV tickets easier to scan. Keep the same selections and prices. | [Phone](../docs/linemint-improve-phone.png) · [Desktop](../docs/linemint-improve-desktop.png) |
| [FantasyPunting · Mockup](https://bnels23.github.io/my-skills/#fantasypunting-mockup) | Mock up ten new ways to manage a team, follow a punt and remember the week. | [Phone](../docs/fantasypunting-mockup-phone.png) · [Desktop](../docs/fantasypunting-mockup-desktop.png) |
| [FantasyPunting · Improve](https://bnels23.github.io/my-skills/#fantasypunting-improve) | Rework the same live matchup ten ways. Show who leads now, who is projected to win and what could change. | [Phone](../docs/fantasypunting-improve-phone.png) · [Desktop](../docs/fantasypunting-improve-desktop.png) |

Choose a tile to enlarge it. In **Compare**, choose the two numbers independently. The arrows move through the main selection. Select a screen to zoom, then press Escape to return.

## Rebuild

Edit the four studies in [src/](src/). From the repository root, run `node examples/build.mjs` to assemble the single file in [docs/](../docs/). GitHub Pages serves that directory.

To regenerate the PNGs, run `node examples/export.cjs` with Playwright available and Microsoft Edge installed. Set `PLAYWRIGHT_PATH` to an existing installation if needed. Set `BROWSER_CHANNEL` to use another installed Chromium channel. The exports use 390 × 740 and 1140 × 740 layouts.

The gallery was created with GPT-6.3 Astra and Gemini 4 Neon. Inter, DM Sans and Barlow Condensed are distributed under the SIL Open Font License. See [Inter](src/fonts/inter-LICENSE.txt) and [DM Sans and Barlow Condensed](src/fonts/LICENSES.txt) for the original notices.
