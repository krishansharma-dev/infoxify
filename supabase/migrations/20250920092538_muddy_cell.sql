/*
  # Create submissions table

  1. New Tables
    - `submissions`
      - `id` (bigint, primary key, auto-increment)
      - `name` (text, required)
      - `email` (text, required)
      - `created_at` (timestamptz, default now())
  
  2. Security
    - Enable RLS on `submissions` table
    - Add policy for authenticated users to read all submissions
    - Add policy for anonymous users to insert submissions
*/

CREATE TABLE IF NOT EXISTS submissions (
  id bigserial PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

-- Policy to allow anonymous users to insert submissions
CREATE POLICY "Anyone can insert submissions"
  ON submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Policy to allow authenticated users to read all submissions
CREATE POLICY "Authenticated users can read all submissions"
  ON submissions
  FOR SELECT
  TO authenticated
  USING (true);