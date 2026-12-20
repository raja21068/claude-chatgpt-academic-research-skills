"""Dated cash-flow arithmetic. Inputs are scenarios, not verified offers."""
import json,sys,re
from decimal import Decimal, InvalidOperation
from datetime import date
def dec(v):
    if isinstance(v,bool) or v is None:raise ValueError("unknown or invalid amount")
    try:d=Decimal(str(v))
    except InvalidOperation:raise ValueError("invalid amount") from None
    if not d.is_finite() or d<0:raise ValueError("amount must be finite/nonnegative")
    return d
def iso(s):
    try:return date.fromisoformat(s)
    except (TypeError,ValueError):raise ValueError("invalid ISO date") from None
def keys(obj,required,optional=()):
    if not isinstance(obj,dict) or not set(required)<=set(obj) or set(obj)-set(required)-set(optional):raise ValueError(f"missing or unexpected fields; expected {required}, optional {optional}")
def calculate(d):
    keys(d,["currency","planning_start","programme_years","opening_cash","charges","benefits"],["fx","offer_records","stacking_records"])
    base=d["currency"];start=iso(d["planning_start"]);years=d["programme_years"]
    if not isinstance(base,str) or not re.fullmatch("[A-Z]{3}",base):raise ValueError("currency ISO code required")
    if type(years)!=int or years<1:raise ValueError("programme_years positive integer")
    opening=dec(d["opening_cash"]);fx=d.get("fx",{})
    def rate(cur):
        if cur==base:return Decimal(1)
        if cur not in fx:raise ValueError(f"missing dated FX for {cur}")
        rec=fx[cur];keys(rec,["rate","date","source"]);t=iso(rec["date"])
        if t>start or not rec["source"] or dec(rec["rate"])==0:raise ValueError("invalid FX quote or provenance")
        return dec(rec["rate"])
    offers=d.get("offer_records",{});stacks=d.get("stacking_records",{})
    charges={};seen=set();ys=set()
    categories={"tuition","housing","living","insurance","application","documents","tests","visa","travel","deposit","other"}
    for c in d["charges"]:
        keys(c,["id","year","date","category","amount","currency","basis","evidence"])
        if not c["id"] or c["id"] in seen:raise ValueError("duplicate/blank ID")
        if type(c["year"])!=int or not 1<=c["year"]<=years or iso(c["date"])<start or c["category"] not in categories:raise ValueError("invalid charge year/date/category")
        if c["basis"] not in ("verified","estimate","synthetic") or not c["evidence"]:raise ValueError("fee basis/reference required")
        seen.add(c["id"]);ys.add(c["year"]);charges[c["id"]]=dict(c,net=dec(c["amount"])*rate(c["currency"]),offsets=[])
    if ys!=set(range(1,years+1)):raise ValueError("missing programme year charges")
    if any(not {"tuition","housing","living"}<={c["category"] for c in charges.values() if c["year"]==y} for y in ys):raise ValueError("each year needs tuition, housing and living records; explicitly justified zero allowed")
    payments=[]
    for b in d["benefits"]:
        keys(b,["id","year","date","kind","value","currency","status","evidence"],["charge_id","offer_id","stacking_id"])
        if not b["id"] or b["id"] in seen:raise ValueError("duplicate/blank ID")
        seen.add(b["id"])
        if type(b["year"])!=int or b["year"] not in ys or iso(b["date"])<start or b["status"] not in ("hypothetical","written_offer") or not b["evidence"]:raise ValueError("invalid benefit year/date/status/evidence")
        if b["status"]=="written_offer":
            offer=offers.get(b.get("offer_id"))
            if not isinstance(offer,dict) or offer.get("status")!="WRITTEN_OFFER" or not offer.get("source_ref") or b["id"] not in offer.get("benefit_ids",[]):raise ValueError("written benefit must cross-reference matching offer record")
        kind=b["kind"];value=dec(b["value"])
        if kind in ("percent_waiver","fixed_waiver","in_kind"):
            c=charges.get(b.get("charge_id"))
            if not c or c["year"]!=b["year"] or c["date"]!=b["date"]:raise ValueError("offset must match charge/year/date")
            if kind in ("percent_waiver","fixed_waiver") and c["category"]!="tuition":raise ValueError("tuition waiver must offset tuition")
            if kind=="percent_waiver":
                if value>100 or b["currency"]!=c["currency"]:raise ValueError("invalid % or currency")
                amount=dec(c["amount"])*rate(c["currency"])*value/100
            else:amount=value*rate(b["currency"])
            c["offsets"].append((b,amount))
        elif kind in ("cash_grant","stipend","reimbursement"):
            if kind=="reimbursement":
                c=charges.get(b.get("charge_id"))
                if not c or c["year"]!=b["year"] or iso(b["date"])<=iso(c["date"]):raise ValueError("reimbursement needs earlier charge in same year")
            payments.append((b,value*rate(b["currency"])))
        else:raise ValueError("unknown benefit kind")
    def run(include):
        events=[];annual={y:Decimal(0) for y in ys};total=Decimal(0)
        for cid,c in charges.items():
            offsets=[(b,a) for b,a in c["offsets"] if include(b)]
            linked=[b for b,a in offsets]+[b for b,a in payments if include(b) and b["kind"]=="reimbursement" and b.get("charge_id")==cid]
            if len(linked)>1:
                ids={b.get("stacking_id") for b in linked}
                if len(ids)!=1 or None in ids:raise ValueError("multiple benefits on same charge need shared stacking record")
                stack=stacks.get(next(iter(ids)),{})
                if not stack.get("source_ref") or not set(b["id"] for b in linked)<=set(stack.get("benefit_ids",[])):raise ValueError("stacking record must reference all benefits and source")
            direct=sum((a for b,a in offsets),Decimal(0))
            refunds=sum((a for b,a in payments if include(b) and b["kind"]=="reimbursement" and b.get("charge_id")==cid),Decimal(0))
            if direct+refunds>c["net"]:raise ValueError("benefit exceeds linked charge")
            amt=c["net"]-direct
            events.append((c["date"],0,cid,-amt,c["year"]));annual[c["year"]]+=amt;total+=amt
        for b,a in payments:
            if include(b):events.append((b["date"],1,b["id"],a,b["year"]));annual[b["year"]]-=a;total-=a
        balance=opening;low=opening;first_year_low=opening;rows=[]
        for dt,order,id,amount,year in sorted(events):
            balance+=amount;low=min(low,balance)
            if year==1:first_year_low=min(first_year_low,balance)
            rows.append({"date":dt,"id":id,"year":year,"cash_delta":str(amount),"balance":str(balance)})
        return {"net_degree_cost":str(total),"annual_net_cost":{str(y):str(v) for y,v in sorted(annual.items())},"maximum_cash_shortfall":str(max(Decimal(0),-low)),"first_year_maximum_cash_shortfall":str(max(Decimal(0),-first_year_low)),"ending_cash":str(balance),"events":rows}
    return {"currency":base,"no_award":run(lambda b:False),"written_only":run(lambda b:b["status"]=="written_offer"),"scenario_including_hypothetical":run(lambda b:True),"warning":"Scenario arithmetic only. Inspect every charge/benefit, timing, sources and FX independently. Same-day charges conservatively before receipts. No guarantee of funds; housing/living estimates may change. Opening cash only; additional family funding not modeled unless represented by documented receipts."}
if __name__=="__main__":
    if len(sys.argv)!=2:raise SystemExit("Usage: calculate_costs.py JSON")
    with open(sys.argv[1],encoding="utf-8") as f:print(json.dumps(calculate(json.load(f)),indent=2))
