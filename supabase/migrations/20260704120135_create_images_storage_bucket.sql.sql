-- Create storage bucket for blog images
INSERT INTO storage.buckets (id, name, public)
VALUES ('images', 'images', true)
ON CONFLICT (id) DO NOTHING;

-- Allow public uploads (for this no-auth admin scenario)
CREATE POLICY "Allow public uploads" ON storage.objects
  FOR INSERT TO anon, authenticated
  WITH CHECK (bucket_id = 'images');

-- Allow public reads
CREATE POLICY "Allow public reads" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'images');

-- Allow public deletes
CREATE POLICY "Allow public deletes" ON storage.objects
  FOR DELETE TO anon, authenticated
  USING (bucket_id = 'images');