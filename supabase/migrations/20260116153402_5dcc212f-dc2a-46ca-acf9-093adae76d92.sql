-- Add SELECT policy to restrict viewing bookings to admins only
-- This protects customer PII (emails, phone numbers, names, company info)
CREATE POLICY "Only admins can view bookings" 
ON public.bookings 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));