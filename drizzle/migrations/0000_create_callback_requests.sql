CREATE TABLE public.callback_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  city text,
  need text NOT NULL,
  time_slot text NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX callback_requests_created_at_idx ON public.callback_requests (created_at DESC);
GRANT ALL ON public.callback_requests TO service_role;
ALTER TABLE public.callback_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No public access to callback requests" ON public.callback_requests FOR SELECT TO anon, authenticated USING (false);