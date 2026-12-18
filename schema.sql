-- =====================================================================
-- Home care: schedule, shifts, evolutions, RBAC, records, notifications
-- PostgreSQL 13+ | snake_case | English
-- =====================================================================

-- ---------------------------------------------------------------------
-- ENUMS
-- ---------------------------------------------------------------------
CREATE TYPE shift_status AS ENUM ('scheduled', 'in_progress', 'completed', 'absent', 'cancelled');
CREATE TYPE punch_type AS ENUM ('check_in', 'check_out');
CREATE TYPE evolution_status AS ENUM ('draft', 'signed');
CREATE TYPE signer_type AS ENUM ('professional', 'patient', 'family');
CREATE TYPE notification_event AS ENUM (
    'clinical_sheet_created',
    'clinical_sheet_updated',
    'professional_late_count',
    'patient_alone_changed',
    'shift_completed',
    'time_punched',
    'attendance_signed'
);

-- ---------------------------------------------------------------------
-- COMMON
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ---------------------------------------------------------------------
-- TENANT
-- ---------------------------------------------------------------------
CREATE TABLE clinics (
    id                              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name                            text NOT NULL,
    city                            text NOT NULL,
    uf                              text NOT NULL,
    email                           text NOT NULL,
    document_number                 text UNIQUE,
    timezone                        text NOT NULL DEFAULT 'America/Sao_Paulo',
    default_late_tolerance_minutes  integer NOT NULL DEFAULT 10 CHECK (default_late_tolerance_minutes >= 0),
    created_at                      timestamptz NOT NULL DEFAULT now(),
    updated_at                      timestamptz NOT NULL DEFAULT now(),
    UNIQUE (email)
);

-- ---------------------------------------------------------------------
-- RBAC
-- ---------------------------------------------------------------------
CREATE TABLE users (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    clinic_id       uuid NOT NULL REFERENCES clinics(id),
    name            text NOT NULL,
    email           text NOT NULL,
    phone           text,
    password_hash   text NOT NULL,
    is_active       boolean NOT NULL DEFAULT true,
    created_at      timestamptz NOT NULL DEFAULT now(),
    updated_at      timestamptz NOT NULL DEFAULT now(),
    UNIQUE (clinic_id, email)
);

-- ---------------------------------------------------------------------
-- UPDATE PASSOWRD CODE
-- ---------------------------------------------------------------------
CREATE TABLE password_reset_codes (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    code_hash       text NOT NULL,
    attempts        smallint NOT NULL DEFAULT 0,
    valid_until     timestamptz NOT NULL,
    created_at      timestamptz NOT NULL DEFAULT now()
);

-- Examples: owner, scheduler, nurse, nursing_technician, caregiver, family
CREATE TABLE roles (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code        text NOT NULL,
    name        text NOT NULL,
    is_system   boolean NOT NULL DEFAULT false,
    UNIQUE (code)
);

-- Examples: schedule.manage, shift.view_values, evolution.view_all,
-- procedure.handle_invasive_devices (sonda etc.), clinical_sheet.edit
CREATE TABLE permissions (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code        text NOT NULL UNIQUE,
    description text
);

CREATE TABLE role_permissions (
    role_id         uuid NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    permission_id   uuid NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
    PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE user_roles (
    user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id uuid NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

-- ---------------------------------------------------------------------
-- RECORDS: PROFESSIONALS
-- ---------------------------------------------------------------------
-- Type drives council requirement (nurse -> COREN, physio -> CREFITO, caregiver -> none)
CREATE TABLE professional_types (
    id                          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    clinic_id                   uuid NOT NULL REFERENCES clinics(id),
    code                        text NOT NULL,
    name                        text NOT NULL,
    requires_council_registration boolean NOT NULL DEFAULT false,
    council_name                text,  -- COREN, CREFITO, CRM...
    created_at                  timestamptz NOT NULL DEFAULT now(),
    updated_at                  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (clinic_id, code),
    CHECK (NOT requires_council_registration OR council_name IS NOT NULL)
);

CREATE TABLE professionals (
    id                      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    clinic_id               uuid NOT NULL REFERENCES clinics(id),
    user_id                 uuid NOT NULL UNIQUE REFERENCES users(id),
    professional_type_id    uuid NOT NULL REFERENCES professional_types(id),
    document_number         text,
    council_number          text,
    council_state           char(2),
    is_active               boolean NOT NULL DEFAULT true,
    created_at              timestamptz NOT NULL DEFAULT now(),
    updated_at              timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_professionals_clinic ON professionals (clinic_id);

-- Saved signature so the professional does not redraw it every time
CREATE TABLE professional_signatures (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    professional_id uuid NOT NULL REFERENCES professionals(id) ON DELETE CASCADE,
    image_url       text NOT NULL,
    is_default      boolean NOT NULL DEFAULT true,
    created_at      timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX uq_professional_default_signature
    ON professional_signatures (professional_id) WHERE is_default;

-- Resume entered manually (no PDF)
CREATE TABLE professional_resumes (
    professional_id     uuid PRIMARY KEY REFERENCES professionals(id) ON DELETE CASCADE,
    summary             text,
    is_visible_to_patient boolean NOT NULL DEFAULT true,
    updated_at          timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE professional_resume_experiences (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    professional_id uuid NOT NULL REFERENCES professionals(id) ON DELETE CASCADE,
    organization    text NOT NULL,
    job_title       text NOT NULL,
    description     text,
    started_on      date,
    ended_on        date,
    position        integer NOT NULL DEFAULT 0
);

CREATE TABLE professional_resume_educations (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    professional_id uuid NOT NULL REFERENCES professionals(id) ON DELETE CASCADE,
    institution     text NOT NULL,
    course          text NOT NULL,
    started_on      date,
    ended_on        date,
    position        integer NOT NULL DEFAULT 0
);

CREATE TABLE professional_resume_certifications (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    professional_id uuid NOT NULL REFERENCES professionals(id) ON DELETE CASCADE,
    name            text NOT NULL,
    issuer          text,
    issued_on       date,
    position        integer NOT NULL DEFAULT 0
);

-- Default pay per shift (can be overridden on the shift itself)
CREATE TABLE professional_pay_rates (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    professional_id uuid NOT NULL REFERENCES professionals(id) ON DELETE CASCADE,
    amount          numeric(12,2) NOT NULL CHECK (amount >= 0),
    valid_from      date NOT NULL DEFAULT current_date,
    UNIQUE (professional_id, valid_from)
);

-- ---------------------------------------------------------------------
-- RECORDS: PATIENTS
-- ---------------------------------------------------------------------
CREATE TABLE patients (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    clinic_id       uuid NOT NULL REFERENCES clinics(id),
    full_name       text NOT NULL,
    birth_date      date,
    document_number text,
    address_line    text,
    address_city    text,
    address_state   char(2),
    address_zip     text,
    address_lat     numeric(9,6),
    address_lng     numeric(9,6),
    is_active       boolean NOT NULL DEFAULT true,
    created_at      timestamptz NOT NULL DEFAULT now(),
    updated_at      timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_patients_clinic ON patients (clinic_id);

-- Family contacts (optionally with a login to sign / view resume)
CREATE TABLE patient_contacts (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id      uuid NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    user_id         uuid REFERENCES users(id),
    full_name       text NOT NULL,
    relationship    text,
    phone           text NOT NULL,
    email           text,
    is_primary      boolean NOT NULL DEFAULT false,
    can_sign_attendance boolean NOT NULL DEFAULT true
);
CREATE INDEX idx_patient_contacts_patient ON patient_contacts (patient_id);

-- Clinical sheet (ficha tecnica): one per patient
CREATE TABLE patient_clinical_sheets (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id  uuid NOT NULL UNIQUE REFERENCES patients(id) ON DELETE CASCADE,
    notes       text,
    created_by  uuid REFERENCES users(id),
    updated_by  uuid REFERENCES users(id),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE patient_medications (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    sheet_id    uuid NOT NULL REFERENCES patient_clinical_sheets(id) ON DELETE CASCADE,
    name        text NOT NULL,
    dosage      text,
    route       text,
    frequency   text,
    schedule_times time[],
    instructions text,
    is_active   boolean NOT NULL DEFAULT true
);

CREATE TABLE patient_allergies (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    sheet_id    uuid NOT NULL REFERENCES patient_clinical_sheets(id) ON DELETE CASCADE,
    substance   text NOT NULL,
    reaction    text,
    severity    text
);

CREATE TABLE patient_care_instructions (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    sheet_id    uuid NOT NULL REFERENCES patient_clinical_sheets(id) ON DELETE CASCADE,
    title       text NOT NULL,
    description text,
    requires_invasive_procedure boolean NOT NULL DEFAULT false, -- sonda etc. (technician only)
    is_active   boolean NOT NULL DEFAULT true
);

CREATE TABLE patient_wound_dressings (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    sheet_id        uuid NOT NULL REFERENCES patient_clinical_sheets(id) ON DELETE CASCADE,
    body_location   text NOT NULL,
    description     text,
    product_used    text,
    frequency       text,
    is_active       boolean NOT NULL DEFAULT true
);

-- Questions to ask the patient (checklist for the professional)
CREATE TABLE patient_clinical_questions (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    sheet_id    uuid NOT NULL REFERENCES patient_clinical_sheets(id) ON DELETE CASCADE,
    question    text NOT NULL,
    position    integer NOT NULL DEFAULT 0,
    is_active   boolean NOT NULL DEFAULT true
);

-- Full history: snapshot on every change to the sheet or its children
CREATE TABLE patient_clinical_sheet_revisions (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    sheet_id    uuid NOT NULL REFERENCES patient_clinical_sheets(id) ON DELETE CASCADE,
    revision    integer NOT NULL,
    snapshot    jsonb NOT NULL,
    changed_by  uuid REFERENCES users(id),
    changed_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (sheet_id, revision)
);

-- ---------------------------------------------------------------------
-- SCHEDULE / SHIFTS
-- ---------------------------------------------------------------------
CREATE TABLE shifts (
    id                      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    clinic_id               uuid NOT NULL REFERENCES clinics(id),
    patient_id              uuid NOT NULL REFERENCES patients(id),
    professional_id         uuid NOT NULL REFERENCES professionals(id),
    scheduled_start         timestamptz NOT NULL,
    scheduled_end           timestamptz NOT NULL,
    status                  shift_status NOT NULL DEFAULT 'scheduled',
    is_one_shot             boolean NOT NULL DEFAULT false, -- single shift, not a recurring assignment
    late_tolerance_minutes  integer NOT NULL CHECK (late_tolerance_minutes >= 0), -- snapshot of clinic default
    charge_amount           numeric(12,2) CHECK (charge_amount >= 0),             -- value of the shift
    professional_pay_amount numeric(12,2) CHECK (professional_pay_amount >= 0),   -- what the clinic pays
    checked_in_at           timestamptz,
    checked_out_at          timestamptz,
    late_minutes            integer NOT NULL DEFAULT 0,
    completed_at            timestamptz,
    created_by              uuid REFERENCES users(id),
    created_at              timestamptz NOT NULL DEFAULT now(),
    updated_at              timestamptz NOT NULL DEFAULT now(),
    CHECK (scheduled_end > scheduled_start)
);
CREATE INDEX idx_shifts_clinic_start ON shifts (clinic_id, scheduled_start);
CREATE INDEX idx_shifts_professional ON shifts (professional_id, scheduled_start);
CREATE INDEX idx_shifts_patient ON shifts (patient_id, scheduled_start);

-- Absence / replacement done by the scheduler
CREATE TABLE shift_replacements (
    id                      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    shift_id                uuid NOT NULL REFERENCES shifts(id) ON DELETE CASCADE,
    original_professional_id uuid NOT NULL REFERENCES professionals(id),
    new_professional_id     uuid NOT NULL REFERENCES professionals(id),
    reason                  text,
    reported_by             uuid REFERENCES users(id),
    replaced_by             uuid NOT NULL REFERENCES users(id),
    created_at              timestamptz NOT NULL DEFAULT now(),
    CHECK (original_professional_id <> new_professional_id)
);

-- Time punches with geolocation
CREATE TABLE shift_time_punches (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    shift_id        uuid NOT NULL REFERENCES shifts(id) ON DELETE CASCADE,
    professional_id uuid NOT NULL REFERENCES professionals(id),
    punch_type      punch_type NOT NULL,
    punched_at      timestamptz NOT NULL DEFAULT now(),
    latitude        numeric(9,6) NOT NULL,
    longitude       numeric(9,6) NOT NULL,
    accuracy_meters numeric(8,2),
    distance_from_patient_meters numeric(10,2),
    UNIQUE (shift_id, punch_type)
);

-- Updates shift status on punch; marks late minutes beyond tolerance
CREATE OR REPLACE FUNCTION apply_time_punch() RETURNS trigger AS $$
DECLARE
    s shifts%ROWTYPE;
    delay_minutes integer;
BEGIN
    SELECT * INTO s FROM shifts WHERE id = NEW.shift_id FOR UPDATE;

    IF NEW.punch_type = 'check_in' THEN
        delay_minutes := GREATEST(0, floor(extract(epoch FROM (NEW.punched_at - s.scheduled_start)) / 60)::int);
        UPDATE shifts
           SET checked_in_at = NEW.punched_at,
               status = 'in_progress',
               late_minutes = CASE WHEN delay_minutes > s.late_tolerance_minutes THEN delay_minutes ELSE 0 END
         WHERE id = s.id;
    ELSE
        UPDATE shifts SET checked_out_at = NEW.punched_at WHERE id = s.id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_apply_time_punch
AFTER INSERT ON shift_time_punches
FOR EACH ROW EXECUTE FUNCTION apply_time_punch();

-- Patient or family signature (same screen, same content)
CREATE TABLE shift_attendance_signatures (
    id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    shift_id            uuid NOT NULL REFERENCES shifts(id) ON DELETE CASCADE,
    signer_type         signer_type NOT NULL CHECK (signer_type IN ('patient', 'family')),
    patient_contact_id  uuid REFERENCES patient_contacts(id),
    signer_name         text NOT NULL,
    signature_image_url text NOT NULL,
    signed_at           timestamptz NOT NULL DEFAULT now(),
    latitude            numeric(9,6),
    longitude           numeric(9,6),
    UNIQUE (shift_id)
);

CREATE TABLE vital_signs (
    id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    shift_id            uuid NOT NULL REFERENCES shifts(id) ON DELETE CASCADE,
    patient_id          uuid NOT NULL REFERENCES patients(id),
    recorded_by         uuid NOT NULL REFERENCES professionals(id),
    measured_at         timestamptz NOT NULL DEFAULT now(),
    systolic_mmhg       smallint,
    diastolic_mmhg      smallint,
    heart_rate_bpm      smallint,
    respiratory_rate_rpm smallint,
    temperature_celsius numeric(4,1),
    oxygen_saturation_pct smallint CHECK (oxygen_saturation_pct BETWEEN 0 AND 100),
    glucose_mg_dl       smallint,
    pain_scale          smallint CHECK (pain_scale BETWEEN 0 AND 10),
    notes               text
);
CREATE INDEX idx_vital_signs_patient ON vital_signs (patient_id, measured_at DESC);

-- ---------------------------------------------------------------------
-- EVOLUTIONS
-- ---------------------------------------------------------------------
-- Pre-filled per professional type, editable by the clinic owner
CREATE TABLE evolution_templates (
    id                      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    clinic_id               uuid NOT NULL REFERENCES clinics(id),
    professional_type_id    uuid NOT NULL REFERENCES professional_types(id),
    name                    text NOT NULL,
    content                 text NOT NULL,
    is_active               boolean NOT NULL DEFAULT true,
    updated_by              uuid REFERENCES users(id),
    updated_at              timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX uq_evolution_template_active
    ON evolution_templates (clinic_id, professional_type_id) WHERE is_active;

CREATE TABLE evolutions (
    id                      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    shift_id                uuid NOT NULL UNIQUE REFERENCES shifts(id) ON DELETE CASCADE,
    patient_id              uuid NOT NULL REFERENCES patients(id),
    professional_id         uuid NOT NULL REFERENCES professionals(id),
    template_id             uuid REFERENCES evolution_templates(id),
    content                 text NOT NULL,
    status                  evolution_status NOT NULL DEFAULT 'draft',
    signature_id            uuid REFERENCES professional_signatures(id),
    signature_image_url     text,  -- snapshot at signing time
    signed_at               timestamptz,
    created_at              timestamptz NOT NULL DEFAULT now(),
    updated_at              timestamptz NOT NULL DEFAULT now(),
    CHECK (status = 'draft' OR (signed_at IS NOT NULL AND signature_image_url IS NOT NULL))
);
CREATE INDEX idx_evolutions_patient ON evolutions (patient_id, created_at DESC);

-- Who can read the evolutions of a patient and until when.
-- Recurring assignment: expires_at NULL. One-shot at another patient: shift end + 24h.
-- Populated by the app (or trigger) when a shift is created/replaced.
CREATE TABLE patient_evolution_access (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id      uuid NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    professional_id uuid NOT NULL REFERENCES professionals(id) ON DELETE CASCADE,
    source_shift_id uuid REFERENCES shifts(id) ON DELETE CASCADE,
    expires_at      timestamptz,
    created_at      timestamptz NOT NULL DEFAULT now(),
    UNIQUE (patient_id, professional_id, source_shift_id)
);
CREATE INDEX idx_evolution_access_lookup ON patient_evolution_access (professional_id, patient_id);

-- ---------------------------------------------------------------------
-- NOTIFICATIONS
-- ---------------------------------------------------------------------
-- Which roles receive which event
CREATE TABLE notification_rules (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    clinic_id   uuid NOT NULL REFERENCES clinics(id),
    event       notification_event NOT NULL,
    role_id     uuid NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    is_enabled  boolean NOT NULL DEFAULT true,
    UNIQUE (clinic_id, event, role_id)
);

CREATE TABLE notifications (
    id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    clinic_id           uuid NOT NULL REFERENCES clinics(id),
    recipient_user_id   uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    event               notification_event NOT NULL,
    title               text NOT NULL,
    body                text,
    payload             jsonb NOT NULL DEFAULT '{}'::jsonb, -- ids to deep-link (shift_id, patient_id...)
    read_at             timestamptz,
    created_at          timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_notifications_inbox ON notifications (recipient_user_id, read_at, created_at DESC);

-- ---------------------------------------------------------------------
-- DERIVED VIEWS
-- ---------------------------------------------------------------------
-- Attendance status; 'overdue' = past tolerance without punch (render red)
CREATE VIEW v_shift_attendance_status AS
SELECT
    s.id AS shift_id,
    s.clinic_id,
    s.patient_id,
    s.professional_id,
    s.scheduled_start,
    s.late_tolerance_minutes,
    CASE
        WHEN s.status IN ('cancelled', 'absent') THEN s.status::text
        WHEN s.checked_in_at IS NOT NULL AND s.late_minutes > 0 THEN 'checked_in_late'
        WHEN s.checked_in_at IS NOT NULL THEN 'checked_in_on_time'
        WHEN now() > s.scheduled_start + make_interval(mins => s.late_tolerance_minutes) THEN 'overdue'
        ELSE 'waiting'
    END AS attendance_status
FROM shifts s;

-- Patient alone = nobody currently checked in
CREATE VIEW v_patient_presence AS
SELECT
    p.id AS patient_id,
    p.clinic_id,
    NOT EXISTS (
        SELECT 1 FROM shifts s
         WHERE s.patient_id = p.id
           AND s.status = 'in_progress'
           AND s.checked_in_at IS NOT NULL
           AND s.checked_out_at IS NULL
    ) AS is_alone
FROM patients p
WHERE p.is_active;

-- Late count per professional (late check-ins + overdue without punch)
CREATE VIEW v_professional_late_counts AS
SELECT
    professional_id,
    count(*) FILTER (WHERE attendance_status IN ('checked_in_late', 'overdue')) AS late_count
FROM v_shift_attendance_status
GROUP BY professional_id;

-- Amount to pay each professional per month
CREATE VIEW v_professional_payables AS
SELECT
    s.clinic_id,
    s.professional_id,
    date_trunc('month', s.scheduled_start)::date AS reference_month,
    count(*) AS completed_shifts,
    sum(s.professional_pay_amount) AS total_to_pay,
    sum(s.charge_amount) AS total_charged
FROM shifts s
WHERE s.status = 'completed'
GROUP BY s.clinic_id, s.professional_id, date_trunc('month', s.scheduled_start);

-- ---------------------------------------------------------------------
-- updated_at TRIGGERS
-- ---------------------------------------------------------------------
DO $$
DECLARE t text;
BEGIN
    FOREACH t IN ARRAY ARRAY[
        'clinics', 'users', 'professionals', 'patients',
        'patient_clinical_sheets', 'shifts', 'evolutions'
    ] LOOP
        EXECUTE format(
            'CREATE TRIGGER trg_%1$s_updated_at BEFORE UPDATE ON %1$s
             FOR EACH ROW EXECUTE FUNCTION set_updated_at()', t);
    END LOOP;
END $$;

-- ---------------------------------------------------------------------
-- ---------------------------------------------------------------------

-- ---------------------------------------------------------------------
-- INITAL INSERTS
-- ---------------------------------------------------------------------
INSERT INTO roles (code, name, is_system)
VALUES
    ('admin',          'Administrador',        true),
    ('professional',   'Profissional',         true),
    ('patient',        'Paciente',             true),
    ('patient_family', 'Familiar do paciente', true)
ON CONFLICT (code) DO NOTHING;

WITH new_clinic AS (
    INSERT INTO clinics (name, city, uf, email, document_number)
    VALUES (
        'Clínica Vida Home Care',
        'Porto Alegre',
        'RS',
        'contato@gmail.com',
        '12345678000190'
    )
    RETURNING id
),
new_user AS (
    INSERT INTO users (clinic_id, name, email, phone, password_hash)
    SELECT
        nc.id,
        'Gabriel Admin',
        'gabriel@gmail.com',
        '51999999999',
        '$2b$12$5MC5uiUkrzV7XYpH1iKNzuI6qtOBL9G2RM/ldOKk2O7dZOgXSSOs6'
    FROM new_clinic nc
    RETURNING id
)
INSERT INTO user_roles (user_id, role_id)
SELECT nu.id, r.id
FROM new_user nu
JOIN roles r ON r.code = 'admin';

















WITH c AS (
    SELECT id FROM clinics LIMIT 1
)
INSERT INTO professional_types (clinic_id, code, name, requires_council_registration, council_name)
SELECT c.id, v.code, v.name, v.requires_council_registration, v.council_name
FROM c
CROSS JOIN (VALUES
    ('NURSE',          'Enfermeiro(a)',           true,  'COREN'),
    ('NURSING_TECH',   'Técnico(a) de Enfermagem', true,  'COREN'),
    ('PHYSIO',         'Fisioterapeuta',          true,  'CREFITO'),
    ('DOCTOR',         'Médico(a)',               true,  'CRM'),
    ('CAREGIVER',      'Cuidador(a) de Idosos',   false, NULL)
) AS v(code, name, requires_council_registration, council_name);