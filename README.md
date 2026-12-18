# My Skills

A public collection of reusable skills for AI coding agents. Each skill lives in its own folder under `skills/` and contains a `SKILL.md` file with its instructions.

## Skills

No skills have been published yet.

## Add a skill

1. Create a folder named for the skill using lowercase letters, numbers, and hyphens: `skills/my-skill/`.
2. Add a `SKILL.md` file with a name, a description of when to use it, and the instructions:

   ```markdown
   ---
   name: my-skill
   description: Describe what this skill does and when to use it.
   ---

   # My skill

   Add the instructions here.
   ```

3. Include any scripts, references, or assets the skill needs in its folder. Test the skill and update the list above before committing it.

This repository is public. Review every file for secrets, private information, and content you have permission to share before pushing.

## Use a skill with Codex

Clone this repository, then copy the desired skill folder into your Codex skills directory (`~/.codex/skills/` by default). Restart Codex so it can discover the skill. Keep any supporting files alongside `SKILL.md`.

```sh
git clone https://github.com/bnels23/my-skills.git
```

On Windows, the default Codex skills directory is `%USERPROFILE%\.codex\skills\`.
