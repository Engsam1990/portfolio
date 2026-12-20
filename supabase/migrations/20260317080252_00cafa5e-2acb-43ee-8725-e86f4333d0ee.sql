
DROP POLICY "Anyone can create bookings" ON bookings;
CREATE POLICY "Service role can create bookings" ON bookings
  FOR INSERT
  TO service_role
  WITH CHECK (true);
