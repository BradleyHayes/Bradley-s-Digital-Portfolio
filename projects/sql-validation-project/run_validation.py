"""Load the synthetic CSV data into SQLite and run every validation check."""
import csv, pathlib, sqlite3
base = pathlib.Path(__file__).parent
con = sqlite3.connect(":memory:")
con.executescript((base/"sql/01_schema_and_load.sql").read_text())
for table in ("patients", "encounters"):
    with open(base/f"data/{table}.csv", newline="") as f:
        rows = list(csv.reader(f))
    cols = ",".join(rows[0]); marks = ",".join("?"*len(rows[0]))
    con.executemany(f"INSERT INTO {table} ({cols}) VALUES ({marks})", rows[1:])
checks = [q.strip() for q in (base/"sql/02_validation_queries.sql").read_text().split(";") if "SELECT" in q.upper()]
for i, q in enumerate(checks, 1):
    # strip leading comment lines for display title
    title = [l[3:] for l in q.splitlines() if l.startswith("-- ")][-1] if "-- " in q else f"Check {i}"
    rows = con.execute(q).fetchall()
    print(f"\nCheck {i}: {title} -> {len(rows)} row(s)")
    for r in rows[:10]: print("  ", r)
