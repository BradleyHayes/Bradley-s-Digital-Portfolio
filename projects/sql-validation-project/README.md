# Healthcare Data Validation — SQL Project

A small, runnable SQL project that validates healthcare-style data the way a
quality engineer or data analyst would before a system conversion or go-live:
duplicate registrations, missing identifiers, invalid values, broken
relationships between tables, impossible dates, and count reconciliation.

**All data in this project is synthetic.** It was generated for this project
and contains no real patient, employer, or confidential information. A handful
of bad records were planted on purpose so every check has something to catch.

## What is in here

- `data/patients.csv` — 123 synthetic patient records
- `data/encounters.csv` — 304 synthetic encounter records
- `sql/01_schema_and_load.sql` — table definitions
- `sql/02_validation_queries.sql` — the eight validation checks
- `run_validation.py` — loads the data into SQLite and runs every check

## How to run it

```bash
python3 run_validation.py
```

No installs needed beyond Python 3 (SQLite is built in). The queries use
standard SQL and adapt easily to Microsoft SQL Server, Oracle, or MySQL.

## What each check catches

Each of checks 1–7 returns one row per problem found; zero rows means the
check passes. Check 8 is a reconciliation summary.

| # | Check | Why it matters | Expected result on this data |
|---|-------|----------------|------------------------------|
| 1 | Duplicate medical record numbers | The same person registered twice splits their history across records | 1 row: `MRN100001` appears 2 times |
| 2 | Missing medical record numbers | A record with no identifier cannot be matched to anything | 1 row: patient 122 |
| 3 | Invalid patient values (sex, birth year, status) | Out-of-range values break reporting and downstream extracts | 1 row: patient 123 (`X`, 1800, `Unknown`) |
| 4 | Duplicate encounter IDs | Duplicated extracts double-count visits | 1 row: encounter 1 appears 2 times |
| 5 | Orphan encounters | An encounter pointing at a patient that does not exist fails referential integrity | 1 row: encounter 301 → patient 9999 |
| 6 | Discharge before admission | Impossible dates corrupt length-of-stay and billing logic | 1 row: encounter 302 |
| 7 | Invalid encounter types/statuses | Free-text values outside the allowed list break grouping and filters | 1 row: encounter 303 (`Clinic`) |
| 8 | Reconciliation by encounter type | Confirms totals match expectations after a load or conversion | Emergency 80, Inpatient 76, Observation 76, Outpatient 71, Clinic 1 (the planted invalid row) |

## Skills demonstrated

SQL querying and validation (joins, grouping, conditional aggregation),
data profiling, duplicate and orphan detection, referential-integrity checks,
and reconciliation — the same techniques used in healthcare system
conversion and release validation work.
