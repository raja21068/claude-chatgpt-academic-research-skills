"""Calendar-day dependency scheduling; durations are supplied assumptions."""
from datetime import date,timedelta
import json,sys
def plan(d):
    start=date.fromisoformat(d["start_date"]);tasks={}
    for t in d["tasks"]:
        if set(t)!={"id","duration_days","prerequisites","deadline","basis"} or not t["id"] or t["id"] in tasks or type(t["duration_days"])!=int or t["duration_days"]<0 or not t["basis"]:raise ValueError("invalid task, duplicate ID or unknown duration/basis")
        if not isinstance(t["prerequisites"],list) or len(set(t["prerequisites"]))!=len(t["prerequisites"]):raise ValueError("invalid prerequisites")
        tasks[t["id"]]=t
    if not tasks:raise ValueError("no tasks")
    if any(p not in tasks for t in tasks.values() for p in t["prerequisites"]):raise ValueError("missing prerequisite")
    order=[];pending=set(tasks)
    while pending:
        ready=sorted(i for i in pending if all(p in order for p in tasks[i]["prerequisites"]))
        if not ready:raise ValueError("dependency cycle")
        order+=ready;pending.difference_update(ready)
    earliest={};finish={};latest={}
    for i in order:
        t=tasks[i];earliest[i]=max([start]+[finish[p] for p in t["prerequisites"]]);finish[i]=earliest[i]+timedelta(days=t["duration_days"])
    for i in reversed(order):
        t=tasks[i];c=[latest[k] for k in tasks if i in tasks[k]["prerequisites"]]
        if t["deadline"]:c.append(date.fromisoformat(t["deadline"]))
        if not c:raise ValueError(f"terminal task {i} requires deadline")
        latest[i]=min(c)-timedelta(days=t["duration_days"])
    return [{"id":i,"earliest_start":str(earliest[i]),"earliest_finish":str(finish[i]),"latest_start":str(latest[i]),"slack_days":(latest[i]-earliest[i]).days,"status":"BLOCKED_BY_TIMING" if latest[i]<earliest[i] else "PLANNED","duration_basis":tasks[i]["basis"]} for i in order]
if __name__=="__main__":
    if len(sys.argv)!=2:raise SystemExit("Usage: plan_documents.py JSON")
    with open(sys.argv[1],encoding="utf-8") as f:print(json.dumps(plan(json.load(f)),indent=2))
