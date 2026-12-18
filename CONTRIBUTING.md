# Adding a skill

Create one folder per skill under `skills/`. Use the same lowercase, hyphenated name for the folder and the `name` field. Start with just `SKILL.md`.

```markdown
---
name: release-notes
description: Draft user-facing release notes from a supplied changelog or set of commits. Use when preparing a release announcement.
license: MIT
---

# Release Notes

Group changes by what readers can now do. Tie each claim to a supplied change.
Give breaking changes a migration step and flag any missing details.
```

Follow the [Agent Skills specification](https://agentskills.io/specification). Make the instructions usable when the folder is copied by itself. Link optional worked examples from `references/` with relative paths. Add scripts or other files only when the skill needs them. Include a copy of [LICENSE](LICENSE) as `LICENSE.txt` when distributing a skill under this repo’s MIT license.

Link `skills/<name>/SKILL.md` from the table in [README.md](README.md). Check that examples and fixtures are safe to publish.

## Validate locally

With Python 3.11 or newer in a virtual environment, run these commands from the repo root.

```sh
python -m pip install -r requirements-dev.txt
python scripts/validate.py
```

This runs the [reference validator](https://github.com/agentskills/agentskills/tree/main/skills-ref) and checks for instructions, a catalog link, and correctly structured evaluation cases when present. The same checks run on pull requests and pushes to `main`.

To check what the installer discovers, run `npx skills add . --list`.

## Check the behavior

Use the [evaluation format](https://agentskills.io/skill-creation/evaluating-skills) in [this example](skills/gradient-improve/evals/evals.json). Include a realistic request and a case that could trip the skill up.

1. Start a fresh session with the skill available. Give the agent only the case’s prompt and input files. Keep the expected output for your own review.
2. Compare what the agent actually produced with the expected result. Open any generated artifact and try the main interaction when possible.
3. Try a neighboring request that should use a different skill. For example, adding a new game mechanic and rebalancing an existing one should take different paths.

The automated checks validate files. They do not call an AI model or grade its answers.
