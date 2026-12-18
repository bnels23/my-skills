"""Check the skill catalog and evaluation fixtures without running any skill."""

import json
import sys
from pathlib import Path

from skills_ref import validate


ROOT = Path(__file__).resolve().parents[1]


def check_evals(folder: Path) -> list[str]:
    path = folder / "evals" / "evals.json"
    if not path.exists():
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        return [f"Invalid evals.json: {exc}"]
    if not isinstance(data, dict) or data.get("skill_name") != folder.name:
        return ["The skill_name in evals.json must match the skill folder"]
    cases = data.get("evals")
    if not isinstance(cases, list) or not cases:
        return ["Expected a nonempty list of evals"]

    errors = []
    ids = set()
    for i, case in enumerate(cases, 1):
        if not isinstance(case, dict) or type(case.get("id")) is not int:
            errors.append(f"Case {i} needs an integer id")
            continue
        if case["id"] in ids:
            errors.append(f"Duplicate eval id {case['id']}")
        ids.add(case["id"])
        for field in ("prompt", "expected_output"):
            value = case.get(field)
            if not isinstance(value, str) or not value.strip():
                errors.append(f"Case {i} needs a {field}")
        files = case.get("files", [])
        if not isinstance(files, list):
            errors.append(f"Case {i} needs a list of files")
            continue
        for item in files:
            if not isinstance(item, str) or Path(item).is_absolute():
                errors.append(f"Case {i} needs a relative file path")
                continue
            target = (folder / item).resolve()
            if not target.is_relative_to(folder) or not target.is_file():
                errors.append(f"Case {i} cannot find {item} inside the skill")
    return errors


def main() -> int:
    catalog = (ROOT / "README.md").read_text(encoding="utf-8")
    folders = sorted(p for p in (ROOT / "skills").iterdir() if p.is_dir())
    if not folders:
        sys.exit("No skills found")
    failed = False
    for folder in folders:
        errors = validate(folder)
        entry = folder / "SKILL.md"
        if not errors and not entry.is_file():
            errors.append("Use uppercase SKILL.md for the entry point")
        elif not errors and not entry.read_text(encoding="utf-8").split("---", 2)[-1].strip():
            errors.append("Missing instructions after the frontmatter")
        if f"](skills/{folder.name}/SKILL.md)" not in catalog:
            errors.append("Missing README link to SKILL.md")
        errors.extend(check_evals(folder))
        if errors:
            failed = True
            for error in errors:
                print(f"{folder.name}: {error}", file=sys.stderr)
        else:
            print(f"{folder.name}: OK")
    return int(failed)


if __name__ == "__main__":
    sys.exit(main())
