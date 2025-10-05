/*
  # Create User Profiles Tables

  ## 1. New Tables
  
  ### `profiles`
  Core user profile table linked to auth.users
  - `id` (uuid, primary key, references auth.users)
  - `role` (text, enum: barber, director, jobseeker)
  - `first_name` (text)
  - `last_name` (text)
  - `city` (text)
  - `avatar_url` (text, nullable)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `barber_profiles`
  Additional fields for barbers
  - `id` (uuid, primary key)
  - `profile_id` (uuid, references profiles)
  - `experience_years` (integer)
  - `specialty` (text, nullable)
  - `social_links` (text, nullable)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `director_profiles`
  Additional fields for directors
  - `id` (uuid, primary key)
  - `profile_id` (uuid, references profiles)
  - `shop_name` (text)
  - `employees_count` (integer)
  - `license_url` (text, nullable)
  - `contact_info` (text, nullable)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `jobseeker_profiles`
  Additional fields for jobseekers
  - `id` (uuid, primary key)
  - `profile_id` (uuid, references profiles)
  - `experience_level` (text, enum: none, low, want-to-learn)
  - `goal` (text, enum: internship, work)
  - `resume_url` (text, nullable)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ## 2. Security
  - Enable RLS on all tables
  - Add policies for authenticated users to read their own data
  - Add policies for authenticated users to update their own data
  - Add policies for authenticated users to insert their own data
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('barber', 'director', 'jobseeker')),
  first_name text NOT NULL,
  last_name text NOT NULL,
  city text NOT NULL,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create barber_profiles table
CREATE TABLE IF NOT EXISTS barber_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  experience_years integer NOT NULL DEFAULT 0,
  specialty text,
  social_links text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(profile_id)
);

-- Create director_profiles table
CREATE TABLE IF NOT EXISTS director_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  shop_name text NOT NULL,
  employees_count integer NOT NULL DEFAULT 0,
  license_url text,
  contact_info text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(profile_id)
);

-- Create jobseeker_profiles table
CREATE TABLE IF NOT EXISTS jobseeker_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  experience_level text NOT NULL CHECK (experience_level IN ('none', 'low', 'want-to-learn')),
  goal text NOT NULL CHECK (goal IN ('internship', 'work')),
  resume_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(profile_id)
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE barber_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE director_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobseeker_profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Barber profiles policies
CREATE POLICY "Users can view their own barber profile"
  ON barber_profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = barber_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  );

CREATE POLICY "Users can insert their own barber profile"
  ON barber_profiles FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = barber_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  );

CREATE POLICY "Users can update their own barber profile"
  ON barber_profiles FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = barber_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = barber_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  );

-- Director profiles policies
CREATE POLICY "Users can view their own director profile"
  ON director_profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = director_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  );

CREATE POLICY "Users can insert their own director profile"
  ON director_profiles FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = director_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  );

CREATE POLICY "Users can update their own director profile"
  ON director_profiles FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = director_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = director_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  );

-- Jobseeker profiles policies
CREATE POLICY "Users can view their own jobseeker profile"
  ON jobseeker_profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = jobseeker_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  );

CREATE POLICY "Users can insert their own jobseeker profile"
  ON jobseeker_profiles FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = jobseeker_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  );

CREATE POLICY "Users can update their own jobseeker profile"
  ON jobseeker_profiles FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = jobseeker_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = jobseeker_profiles.profile_id
      AND profiles.id = auth.uid()
    )
  );

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);
CREATE INDEX IF NOT EXISTS idx_barber_profiles_profile_id ON barber_profiles(profile_id);
CREATE INDEX IF NOT EXISTS idx_director_profiles_profile_id ON director_profiles(profile_id);
CREATE INDEX IF NOT EXISTS idx_jobseeker_profiles_profile_id ON jobseeker_profiles(profile_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_barber_profiles_updated_at BEFORE UPDATE ON barber_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_director_profiles_updated_at BEFORE UPDATE ON director_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_jobseeker_profiles_updated_at BEFORE UPDATE ON jobseeker_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
