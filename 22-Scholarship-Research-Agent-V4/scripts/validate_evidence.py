"""Strict record validation, NOT source authentication or proof of support."""
import csv,sys,re
from pathlib import Path
from datetime import date
from urllib.parse import urlsplit
S_FIELDS="source_id authority title official_url private_ref published_date access_date access_status section language".split()
C_FIELDS="claim_id candidate_id proposition programme applicant_scope intake source_ids section checked_date scope_match temporal_match support_match conflict_status reviewer review_mode evidence_status next_action".split()
STATUSES={"CONFIRMED","PARTIAL","HISTORICAL","NEEDS_CONFIRMATION","CONTRADICTED","NOT_FOUND"}
def dated(s):
    try: return date.fromisoformat(s)
    except (TypeError,ValueError): return None
def valid_url(s):
    try:
        u=urlsplit(s);h=u.hostname
        return bool(u.scheme in ("http","https") and h and "." in h and not u.username and not u.password and not re.search(r"\s",s) and not h.endswith((".invalid",".example",".test",".localhost")) and re.fullmatch(r"[a-zA-Z0-9.-]+",h) and all(re.fullmatch(r"[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?",p) for p in h.split(".")))
    except ValueError:return False
def read(path,fields,errors):
    with path.open(newline="",encoding="utf-8-sig") as f:
        reader=csv.DictReader(f)
        if set(reader.fieldnames or [])!=set(fields) or len(reader.fieldnames or [])!=len(fields):
            errors.append(f"{path.name}: wrong/missing header");return []
        rows=list(reader)
    if not rows: errors.append(f"{path.name}: no records")
    for row in rows:
        if None in row or any(v is None for v in row.values()):
            errors.append(f"{path.name}: malformed row")
    return [{k:(v or "").strip() for k,v in x.items() if k is not None} for x in rows]
def check(directory):
    d=Path(directory); errors=[]
    try: sources=read(d/"sources.csv",S_FIELDS,errors);claims=read(d/"claims.csv",C_FIELDS,errors)
    except OSError as e:return [str(e)]
    catalog={}
    for s in sources:
        sid=s["source_id"]
        if not sid or sid in catalog: errors.append(f"missing/duplicate source id: {sid}")
        catalog[sid]=s
        if not all(s[k] for k in ("authority","title","section","language")):errors.append(f"{sid}: missing authority/title/section/language")
        accessed=dated(s["access_date"]);published=dated(s["published_date"])
        if not accessed or (s["published_date"]!="UNKNOWN" and (not published or published>accessed)):errors.append(f"{sid}: invalid date fields")
        if s["access_status"] not in ("OPENED","WRITTEN_REPLY","SNIPPET","INACCESSIBLE","NOT_ACCESSED"):errors.append(f"{sid}: invalid access status")
        if s["access_status"]=="WRITTEN_REPLY":
            if not s["private_ref"]:errors.append(f"{sid}: missing redacted written reference")
        elif not valid_url(s["official_url"]):errors.append(f"{sid}: invalid public URL")
    seen=set()
    for c in claims:
        cid=c["claim_id"]
        if not cid or cid in seen:errors.append(f"missing/duplicate claim ID: {cid}")
        seen.add(cid)
        ids=[x.strip() for x in c["source_ids"].split(";") if x.strip()];checked=dated(c["checked_date"])
        if not checked or not all(c[k] for k in ("candidate_id","proposition","programme","applicant_scope","intake","section")):errors.append(f"{cid}: missing precise claim scope/date")
        if c["evidence_status"] not in STATUSES:errors.append(f"{cid}: invalid evidence status")
        if any(s not in catalog for s in ids):errors.append(f"{cid}: dangling source reference")
        if any(c[k] not in ("YES","NO","UNKNOWN") for k in ("scope_match","temporal_match","support_match")):errors.append(f"{cid}: invalid match flags")
        if c["conflict_status"] not in ("NONE","RESOLVED","UNRESOLVED","UNKNOWN"):errors.append(f"{cid}: invalid conflict status")
        if c["evidence_status"]=="CONFIRMED":
            if not ids or not any(catalog.get(s,{}).get("access_status") in ("OPENED","WRITTEN_REPLY") for s in ids):errors.append(f"{cid}: no inspected official source/reply reference")
            if any(c[k]!="YES" for k in ("scope_match","temporal_match","support_match")) or c["conflict_status"] not in ("NONE","RESOLVED"):errors.append(f"{cid}: unverified scope/time/support or conflict")
            if not c["reviewer"] or c["review_mode"] not in ("SELF_REVIEW","INDEPENDENT","HUMAN"):errors.append(f"{cid}: missing reviewer/mode")
            for sid in ids:
                a=dated(catalog.get(sid,{}).get("access_date"))
                if checked and a and a>checked:errors.append(f"{cid}: review precedes source access")
        elif not c["next_action"]:errors.append(f"{cid}: unresolved claim needs next action")
    return errors
if __name__=="__main__":
    if len(sys.argv)!=2:raise SystemExit("Usage: validate_evidence.py DIRECTORY")
    e=check(sys.argv[1]);print("\n".join(e) if e else "STRUCTURE PASS — factual support and source authenticity remain unverified.")
    raise SystemExit(bool(e))
