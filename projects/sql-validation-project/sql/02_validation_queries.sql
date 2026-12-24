-- Each query returns one row per problem found. Zero rows = check passes.

-- 1. Duplicate medical record numbers (same person registered twice)
SELECT medical_record_number, COUNT(*) AS record_count
FROM patients
WHERE medical_record_number IS NOT NULL AND medical_record_number <> ''
GROUP BY medical_record_number
HAVING COUNT(*) > 1;

-- 2. Missing medical record numbers
SELECT patient_id
FROM patients
WHERE medical_record_number IS NULL OR medical_record_number = '';

-- 3. Invalid patient values (sex, birth year, record status)
SELECT patient_id, sex, birth_year, record_status
FROM patients
WHERE sex NOT IN ('F','M')
   OR birth_year < 1900 OR birth_year > 2026
   OR record_status NOT IN ('Active','Inactive');

-- 4. Duplicate encounter IDs in the source extract
SELECT encounter_id, COUNT(*) AS record_count
FROM encounters
GROUP BY encounter_id
HAVING COUNT(*) > 1;

-- 5. Orphan encounters (encounter points at a patient that does not exist)
SELECT e.encounter_id, e.patient_id
FROM encounters e
LEFT JOIN patients p ON p.patient_id = e.patient_id
WHERE p.patient_id IS NULL;

-- 6. Discharge before admission (impossible length of stay)
SELECT encounter_id, admit_date, discharge_date
FROM encounters
WHERE discharge_date < admit_date;

-- 7. Invalid encounter types or statuses
SELECT encounter_id, encounter_type, encounter_status
FROM encounters
WHERE encounter_type NOT IN ('Inpatient','Outpatient','Emergency','Observation')
   OR encounter_status NOT IN ('Completed','Cancelled');

-- 8. Reconciliation: row counts and completed-encounter count by type
SELECT encounter_type, COUNT(*) AS encounters,
       SUM(CASE WHEN encounter_status='Completed' THEN 1 ELSE 0 END) AS completed
FROM encounters
GROUP BY encounter_type
ORDER BY encounter_type;
