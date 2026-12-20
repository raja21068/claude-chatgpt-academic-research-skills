import csv,sys
CATEGORIES=("recognition_programme","regional_institutions","national_funding","regional_funding","institution_funding","faculty_external_funding","grade_award","discounts","continuing_awards","actual_fees_low_cost","local_language","additional_rounds","tests_documents","visa_financial","temporal_conflict")
FIELDS=("category","status","query","source_ids","result","reason","next_action")
def check(path):
    with open(path,newline="",encoding="utf-8-sig") as f:
        reader=csv.DictReader(f)
        if set(reader.fieldnames or [])!=set(FIELDS):return ["wrong coverage header"]
        rows=list(reader)
    errors=[];seen=set()
    for row in rows:
        cat=row["category"];status=row["status"]
        if cat not in CATEGORIES or cat in seen:errors.append(f"unknown or duplicate category: {cat}")
        seen.add(cat)
        if status=="SEARCHED":
            if not all(row[k].strip() for k in ("query","source_ids","result")):errors.append(f"{cat}: actual query, sources and result required")
        elif status in ("NOT_APPLICABLE","NOT_SEARCHED","BLOCKED"):
            if not row["reason"].strip() or (status!="NOT_APPLICABLE" and not row["next_action"].strip()):errors.append(f"{cat}: reason and applicable next action required")
        else:errors.append(f"{cat}: invalid status")
    for c in CATEGORIES:
        if c not in seen:errors.append(f"{c}: missing coverage row")
    return errors
if __name__=="__main__":
    if len(sys.argv)!=2:raise SystemExit("Usage: validate_coverage.py CSV")
    e=check(sys.argv[1]);print("\n".join(e) if e else "COVERAGE RECORD STRUCTURE PASS — does not prove searching or completeness.")
    raise SystemExit(bool(e))
