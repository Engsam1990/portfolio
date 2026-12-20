INSERT INTO storage.buckets (id, name, public) VALUES ('blog-covers', 'blog-covers', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read access for blog covers" ON storage.objects
FOR SELECT TO public USING (bucket_id = 'blog-covers');

CREATE POLICY "Service role can upload blog covers" ON storage.objects
FOR INSERT TO service_role WITH CHECK (bucket_id = 'blog-covers');

CREATE POLICY "Service role can update blog covers" ON storage.objects
FOR UPDATE TO service_role USING (bucket_id = 'blog-covers');

CREATE POLICY "Service role can delete blog covers" ON storage.objects
FOR DELETE TO service_role USING (bucket_id = 'blog-covers');