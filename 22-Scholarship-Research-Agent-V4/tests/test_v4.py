import csv,copy,json,sys,tempfile,unittest
from pathlib import Path
root=Path(__file__).resolve().parents[1];sys.path.insert(0,str(root/'scripts'))
from validate_evidence import check, S_FIELDS,C_FIELDS
from validate_coverage import check as coverage
from calculate_costs import calculate
from plan_documents import plan
class EvidenceTests(unittest.TestCase):
    def records(self):
        return [{k:'x' for k in S_FIELDS}|dict(source_id='E1',official_url='https://example.org',published_date='2026-12-01',access_date='2026-12-20',access_status='OPENED')],[{k:'x' for k in C_FIELDS}|dict(claim_id='C1',source_ids='E1',checked_date='2026-12-20',scope_match='YES',temporal_match='YES',support_match='YES',conflict_status='NONE',review_mode='SELF_REVIEW',evidence_status='CONFIRMED')]
    def run_records(self,s,c,fields=(S_FIELDS,C_FIELDS)):
        with tempfile.TemporaryDirectory() as td:
            for name,rows,header in zip(('sources','claims'),(s,c),fields):
                with (Path(td)/f'{name}.csv').open('w',newline='') as f:w=csv.DictWriter(f,header);w.writeheader();w.writerows(rows)
            return check(td)
    def test_synthetic_structure_pass(self):self.assertEqual(self.run_records(*self.records()),[])
    def test_empty_reject(self):self.assertTrue(self.run_records([],[]))
    def test_wrong_header(self):self.assertTrue(self.run_records([],[],(['wrong'],['wrong'])))
    def test_malformed_url(self):
        s,c=self.records();s[0]['official_url']='https://';self.assertTrue(self.run_records(s,c))
    def test_missing_authority(self):
        s,c=self.records();s[0]['authority']='';self.assertTrue(self.run_records(s,c))
    def test_snippet(self):
        s,c=self.records();s[0]['access_status']='SNIPPET';self.assertTrue(self.run_records(s,c))
    def test_unknown_reference(self):
        s,c=self.records();c[0]['source_ids']='ghost';self.assertTrue(self.run_records(s,c))
    def test_published_after_access(self):
        s,c=self.records();s[0]['published_date']='2027-01-01';self.assertTrue(self.run_records(s,c))
    def test_scope(self):
        s,c=self.records();c[0]['scope_match']='NO';self.assertTrue(self.run_records(s,c))
    def test_stale(self):
        s,c=self.records();c[0]['temporal_match']='NO';self.assertTrue(self.run_records(s,c))
    def test_conflict(self):
        s,c=self.records();c[0]['conflict_status']='UNRESOLVED';self.assertTrue(self.run_records(s,c))
    def test_missing_reviewer(self):
        s,c=self.records();c[0]['reviewer']='';self.assertTrue(self.run_records(s,c))
class CostsTests(unittest.TestCase):
    def data(self):return json.loads((root/'examples/cost_input.json').read_text())
    def test_no_award(self):self.assertEqual(calculate(self.data())['no_award']['net_degree_cost'],'64000')
    def test_delayed_reimbursement(self):
        r=calculate(self.data())['scenario_including_hypothetical'];self.assertEqual(r['net_degree_cost'],'54000');self.assertEqual(r['maximum_cash_shortfall'],'42000');self.assertEqual(r['events'][2]['balance'],'-20000')
    def test_written_excludes_hypothetical(self):self.assertEqual(calculate(self.data())['written_only']['net_degree_cost'],'64000')
    def test_missing_year(self):
        d=self.data();d['charges']=d['charges'][:3]
        with self.assertRaises(ValueError):calculate(d)
    def test_missing_cost(self):
        d=self.data();d['charges'][0]['amount']=None
        with self.assertRaises(ValueError):calculate(d)
    def test_false_offer(self):
        d=self.data();d['benefits'][0].update(status='written_offer',offer_id='ghost')
        with self.assertRaises(ValueError):calculate(d)
    def test_offer_link(self):
        d=self.data();d['benefits'][0].update(status='written_offer',offer_id='O1');d['offer_records']={'O1':dict(status='WRITTEN_OFFER',source_ref='synthetic record',benefit_ids=['b1'])}
        self.assertEqual(calculate(d)['written_only']['net_degree_cost'],'54000')
    def test_fixed_grant(self):
        d=self.data();d['benefits'][0].update(kind='fixed_waiver',date='2027-09-01')
        self.assertEqual(calculate(d)['scenario_including_hypothetical']['net_degree_cost'],'54000')
    def test_percentage_waiver(self):
        d=self.data();d['benefits'][0].update(kind='percent_waiver',date='2027-09-01',value=50)
        self.assertEqual(calculate(d)['scenario_including_hypothetical']['net_degree_cost'],'54000')
    def test_in_kind(self):
        d=self.data();d['benefits'][0].update(kind='in_kind',date='2027-09-01',value=3000,charge_id='h1')
        self.assertEqual(calculate(d)['scenario_including_hypothetical']['net_degree_cost'],'61000')
    def test_stipend(self):
        d=self.data();b=d['benefits'][0];b.pop('charge_id');b.update(kind='stipend',value=2000)
        self.assertEqual(calculate(d)['scenario_including_hypothetical']['net_degree_cost'],'62000')
    def test_stacking_and_overclaim(self):
        d=self.data();b=copy.deepcopy(d['benefits'][0]);b.update(id='b2');d['benefits'].append(b)
        with self.assertRaises(ValueError):calculate(d)
        for b in d['benefits']:b['stacking_id']='S1';b['value']=15000
        d['stacking_records']={'S1':{'source_ref':'synthetic','benefit_ids':['b1','b2']}}
        with self.assertRaises(ValueError):calculate(d)
    def test_unknown_field(self):
        d=self.data();d['charges'][0]['fixed_grant']=100
        with self.assertRaises(ValueError):calculate(d)
    def test_missing_fx(self):
        d=self.data();d['charges'][1]['currency']='USD'
        with self.assertRaises(ValueError):calculate(d)
    def test_dated_fx(self):
        d=self.data();d['charges'][1].update(currency='USD',amount=500);d['fx']={'USD':{'rate':6,'date':'2027-06-30','source':'synthetic'}}
        self.assertEqual(calculate(d)['no_award']['net_degree_cost'],'64000')
class ScheduleTests(unittest.TestCase):
    def data(self):return json.loads((root/'examples/document_plan.json').read_text())
    def test_valid_plan(self):self.assertEqual(plan(self.data())[-1]['earliest_finish'],'2027-01-20')
    def test_cycle(self):
        d=self.data();d['tasks'][0]['prerequisites']=['submit']
        with self.assertRaises(ValueError):plan(d)
    def test_missing_dependency(self):
        d=self.data();d['tasks'][0]['prerequisites']=['ghost']
        with self.assertRaises(ValueError):plan(d)
    def test_impossible_deadline(self):
        d=self.data();d['tasks'][-1]['deadline']='2027-01-05'
        self.assertTrue(any(t['status']=='BLOCKED_BY_TIMING' for t in plan(d)))
class CoverageTests(unittest.TestCase):
    def test_explicit_unsearched(self):self.assertEqual(coverage(root/'examples/coverage.csv'),[])
    def test_missing_category(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/'coverage.csv';p.write_text('category,status,query,source_ids,result,reason,next_action\n')
            self.assertTrue(coverage(p))
    def test_no_search_proof_record(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/'coverage.csv';s=(root/'examples/coverage.csv').read_text();p.write_text(s.replace('NOT_SEARCHED','SEARCHED',1))
            self.assertTrue(coverage(p))
if __name__=='__main__':unittest.main()
