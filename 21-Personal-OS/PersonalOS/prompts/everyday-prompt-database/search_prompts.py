import argparse, sqlite3
from pathlib import Path
p=argparse.ArgumentParser(description="Search PersonalOS prompt database")
p.add_argument("query")
p.add_argument("--category",default=None)
p.add_argument("--db",default=str(Path(__file__).with_name("PersonalOS_Everyday_Prompts.sqlite")))
a=p.parse_args()
con=sqlite3.connect(a.db); con.row_factory=sqlite3.Row
fts=con.execute("SELECT 1 FROM sqlite_master WHERE name='prompts_fts'").fetchone() is not None
if fts:
    sql="""SELECT p.prompt_id,p.title,c.category_name,p.subcategory,p.description,p.prompt_text,p.validation_status
    FROM prompts_fts f JOIN prompts p ON p.prompt_id=f.prompt_id JOIN categories c ON c.category_id=p.category_id
    WHERE prompts_fts MATCH ?"""
    params=[a.query]
    if a.category: sql+=" AND p.category_id=?"; params.append(a.category)
    sql+=" ORDER BY rank LIMIT 30"
else:
    sql="""SELECT p.prompt_id,p.title,c.category_name,p.subcategory,p.description,p.prompt_text,p.validation_status
    FROM prompts p JOIN categories c ON c.category_id=p.category_id
    WHERE (p.title LIKE ? OR p.description LIKE ? OR p.prompt_text LIKE ?)"""
    q="%"+a.query+"%"; params=[q,q,q]
    if a.category: sql+=" AND p.category_id=?"; params.append(a.category)
    sql+=" ORDER BY p.title LIMIT 30"
for r in con.execute(sql,params):
    print(f"\\n[{r['prompt_id']}] {r['title']} — {r['category_name']} / {r['subcategory']}")
    print(r["description"]); print(r["prompt_text"]); print("Status:",r["validation_status"])
con.close()
