from pathlib import Path
import re, json
r=Path(__file__).resolve().parents[1]
files=list(r.glob("skills/*/SKILL.md"))
assert len(files)==30
ids=set();procedures=set()
for p in files:
    t=p.read_text()
    assert t.startswith("---\n"),p
    assert re.search(r"(?m)^name: "+re.escape(p.parent.name)+r"$",t),p
    assert re.search(r"(?m)^description: .+",t),p
    assert "## Distinct execution procedure" in t and "## Deliverable" in t,p
    ids.add(re.search(r"(?m)^# (S\d{2}) ",t)[1]);procedures.add(t.split("## Distinct execution procedure",1)[1].split("## Deliverable",1)[0].strip())
assert len(procedures)==30
assert ids=={f"S{i:02}" for i in range(1,31)}
assert len(list(r.glob("agents/A*-*.md")))==8
assert len(list(r.glob("countries/*.md")))==10
assert len(json.loads((r/"evaluation/fixtures.json").read_text()))==18
for p in r.rglob("*.md"):
    assert p.read_text().count("```")%2==0,p
assert (r/"MASTER_PROMPT.md").is_file()
assert (r/"REFEREE_PROMPT.md").is_file()
print("PASS: 30 skills, 8 agent roles, 10 country modules (9+other), 18 evaluation cases, Markdown fence and required-file checks.")
