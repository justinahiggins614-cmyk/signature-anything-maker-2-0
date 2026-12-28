#!/usr/bin/env python3
"""Skill Router: knows when each skill should be used. Selects/composes top 12,
never loads all 3,782 into a conversation. Reads the live sharded index.
By Anonymous of Peace. Free to use."""
import json,sys,re
from pathlib import Path
def route(task="build premium accessible dashboard website",budget=12):
    here=Path(__file__).parent; entries=[]
    for f in sorted((here/"data").glob("index-*.json")):
        entries+=json.load(open(f))["entries"]
    words=[w for w in re.findall(r"[a-z]{3,}",task.lower())]
    def score(e):
        hay=(e[1]+" "+e[3]+" "+e[6]).lower()
        return sum((3 if w in e[1].lower() else 1) for w in words if w in hay)
    ranked=sorted(((score(e),e) for e in entries),key=lambda x:(-x[0],x[1][0]))
    sel=[e for s,e in ranked if s>0][:budget]
    for lib in ("technical","ux","mission"):
        if not any(e[2]==lib for e in sel):
            cand=next((e for s,e in ranked if e[2]==lib and s>0),None)
            if cand: sel.append(cand)
    base="https://justinahiggins614-cmyk.github.io/signature-anything-maker-2-0/skills-store/"
    return {"task":task,"context_budget":budget,"registry_size":len(entries),
      "selected":[{"slug":e[0],"name":e[1],"library":e[2],"category":e[3],"level":e[4],
        "url_2_0":base+f"skill.html?slug={e[0]}&form=2.0",
        "url_database_2_0":base+f"database.html?slug={e[0]}&form=2.0"} for e in sel],
      "libraries":sorted(set(e[2] for e in sel)),
      "rule":"select by task; never load all 3782 into a conversation; compose, check conflicts, verify by tests"}
if __name__=="__main__":
    print(json.dumps(route(" ".join(sys.argv[1:]) or "build premium accessible dashboard website"),indent=1))
