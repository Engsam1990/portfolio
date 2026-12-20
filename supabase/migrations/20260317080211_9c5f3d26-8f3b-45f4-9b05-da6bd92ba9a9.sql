
DROP POLICY "Anyone can view site settings" ON site_settings;
CREATE POLICY "Public safe settings only" ON site_settings
  FOR SELECT
  TO public
  USING (key = ANY(ARRAY['theme', 'social_links', 'contact_display', 'site_title', 'site_description']));
