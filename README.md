# My Skills

[![Validate skills](https://github.com/bnels23/my-skills/actions/workflows/validate.yml/badge.svg)](https://github.com/bnels23/my-skills/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A collection of [Agent Skills](https://agentskills.io/specification) for exploring creative choices with an AI agent. The **Gradient** pair shows ten concrete options, from a small change you can try today to the most ambitious idea that fits your constraints.

## Choose a skill

| Skill | Use it when you want to… | See all ten options |
| --- | --- | --- |
| [gradient-mockup](skills/gradient-mockup/SKILL.md) | Add new features, game mechanics, or content. Each idea comes with a sample you can judge. | [A lighthouse puzzle game](skills/gradient-mockup/references/example.md) |
| [gradient-improve](skills/gradient-improve/SKILL.md) | Rework something you already have. Compare each revision with the same original. | [A mobile rail alert](skills/gradient-improve/references/example.md) |

## Visual examples

[Open the interactive gallery](https://bnels23.github.io/my-skills/) to compare 40 concepts in phone and desktop layouts. The screens use fictional data. Each Improve study includes the original layout for comparison.

[![LineMint market consensus and ticket redesign beside the FantasyPunting landing atlas and matchup scoreboard](examples/preview.png)](https://bnels23.github.io/my-skills/)

| Project | Ten new features | Ten revisions |
| --- | --- | --- |
| LineMint | [Odds and ticket tools](https://bnels23.github.io/my-skills/#linemint-mockup) | [Ticket board](https://bnels23.github.io/my-skills/#linemint-improve) |
| FantasyPunting | [Game day and league history](https://bnels23.github.io/my-skills/#fantasypunting-mockup) | [Live matchup](https://bnels23.github.io/my-skills/#fantasypunting-improve) |

[Download the PNG overviews, browse the source, or run the gallery offline.](examples/)

## Install

With Node.js installed, run the [Skills CLI](https://github.com/vercel-labs/skills) in the project where you want to use the skills.

```sh
npx skills add bnels23/my-skills --project --skill gradient-mockup gradient-improve
```

Keep just one skill name to install it alone. Use `--global` in place of `--project` to make your selection available across projects.

For a manual install, copy the whole folder for each skill from [skills/](skills/) into your agent’s skills directory. For example, Codex can load `~/.agents/skills/gradient-mockup/SKILL.md`. Start a fresh session if needed.

**Plain chat works too.** Paste the contents of the chosen `SKILL.md` before your brief. Both skills work without scripts, API keys, or other skills. An agent with visual tools can create a gallery. A text-only agent can show wireframes, sample prose, or a turn of play.

## Try it

Use the skill name in your request. In Codex, you can invoke it with `$`.

> $gradient-mockup — Show me ten new things to add to my hiking app. It already has offline maps and saved trails. Keep everything usable without cell service. Show the options in one mobile gallery.

> $gradient-improve — Here’s our empty state. “No trails. [Search]” The button opens trail search. Show ten ways to make this clearer for a first-time hiker. Keep the same action.

Follow up by number. For example, “Combine #2 and #7, keep the one-screen layout, and show me the result.” You can also request a shorter range or ask the agent to implement a specific option.

## Add a skill

See [CONTRIBUTING.md](CONTRIBUTING.md) for the folder layout, local validation, and instructions for trying a skill in a fresh session.

Released under the [MIT License](LICENSE).
