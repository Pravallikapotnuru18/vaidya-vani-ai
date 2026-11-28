CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT '',
  age smallint CHECK (age IS NULL OR age BETWEEN 1 AND 120),
  conditions text NOT NULL DEFAULT '',
  allergies text NOT NULL DEFAULT '',
  preferred_language text NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'te', 'hi')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Profile owners can view their profile" ON public.profiles FOR SELECT TO authenticated USING (id = auth.uid());
CREATE POLICY "Profile owners can create their profile" ON public.profiles FOR INSERT TO authenticated WITH CHECK (id = auth.uid());
CREATE POLICY "Profile owners can update their profile" ON public.profiles FOR UPDATE TO authenticated USING (id = auth.uid()) WITH CHECK (id = auth.uid());

CREATE TABLE public.medical_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  report_type text NOT NULL DEFAULT 'Medical report',
  report_date date,
  language text NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'te', 'hi')),
  summary text NOT NULL,
  parameters jsonb NOT NULL DEFAULT '[]'::jsonb,
  recommendations jsonb NOT NULL DEFAULT '[]'::jsonb,
  urgency text NOT NULL DEFAULT 'uncertain' CHECK (urgency IN ('routine', 'follow_up', 'urgent', 'uncertain')),
  quality_score smallint NOT NULL DEFAULT 0 CHECK (quality_score BETWEEN 0 AND 100),
  reupload_recommended boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.medical_reports TO authenticated;
GRANT ALL ON public.medical_reports TO service_role;
ALTER TABLE public.medical_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Report owners can view their reports" ON public.medical_reports FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Report owners can add reports" ON public.medical_reports FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Report owners can update their reports" ON public.medical_reports FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Report owners can delete their reports" ON public.medical_reports FOR DELETE TO authenticated USING (user_id = auth.uid());
CREATE INDEX medical_reports_user_date_idx ON public.medical_reports (user_id, report_date DESC, created_at DESC);

CREATE OR REPLACE FUNCTION public.create_vai_profile_for_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (
    NEW.id,
    COALESCE(
      NULLIF(NEW.raw_user_meta_data ->> 'full_name', ''),
      NULLIF(NEW.raw_user_meta_data ->> 'name', ''),
      split_part(COALESCE(NEW.email, ''), '@', 1)
    )
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.create_vai_profile_for_auth_user() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER on_vai_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.create_vai_profile_for_auth_user();

CREATE POLICY "Report owners can upload temporary files" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'report-processing' AND split_part(name, '/', 1) = auth.uid()::text);
CREATE POLICY "Report owners can read temporary files" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'report-processing' AND split_part(name, '/', 1) = auth.uid()::text);
CREATE POLICY "Report owners can remove temporary files" ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'report-processing' AND split_part(name, '/', 1) = auth.uid()::text);