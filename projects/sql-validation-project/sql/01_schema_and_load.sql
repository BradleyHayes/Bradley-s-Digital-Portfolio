-- Healthcare Data Validation Project (synthetic data only)
-- SQLite dialect; queries use standard SQL that adapts easily to SQL Server.
DROP TABLE IF EXISTS encounters;
DROP TABLE IF EXISTS patients;
CREATE TABLE patients (
  patient_id INTEGER,
  medical_record_number TEXT,
  sex TEXT,
  birth_year INTEGER,
  record_status TEXT
);
CREATE TABLE encounters (
  encounter_id INTEGER,
  patient_id INTEGER,
  admit_date TEXT,
  discharge_date TEXT,
  encounter_type TEXT,
  encounter_status TEXT
);
-- Load data/patients.csv and data/encounters.csv with your SQL tool's import,
-- or simply run: python3 run_validation.py
