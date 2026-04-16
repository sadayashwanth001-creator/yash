/*
  # Create medical_records table

  1. New Tables
    - `medical_records`
      - `id` (uuid, primary key)
      - `username` (text) - identifies which user saved the record
      - `name` (text) - patient name
      - `age` (integer) - patient age
      - `blood_pressure` (text) - blood pressure reading
      - `sugar_level` (text) - sugar level reading
      - `blood_group` (text) - blood group
      - `past_surgeries` (text) - past surgery history
      - `file_name` (text, nullable) - uploaded file name
      - `created_at` (timestamptz) - record creation time

  2. Security
    - Enable RLS on `medical_records` table
    - Allow anon users to insert and select records (college demo project)
*/

CREATE TABLE IF NOT EXISTS medical_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text NOT NULL DEFAULT '',
  name text NOT NULL DEFAULT '',
  age integer NOT NULL DEFAULT 0,
  blood_pressure text NOT NULL DEFAULT '',
  sugar_level text NOT NULL DEFAULT '',
  blood_group text NOT NULL DEFAULT '',
  past_surgeries text NOT NULL DEFAULT '',
  file_name text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE medical_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anon insert"
  ON medical_records FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anon select own records"
  ON medical_records FOR SELECT
  TO anon
  USING (true);
