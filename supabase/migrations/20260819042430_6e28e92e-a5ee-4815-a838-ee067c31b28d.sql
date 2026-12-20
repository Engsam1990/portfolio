UPDATE public.blog_posts
SET cover_image = replace(cover_image, 'photo-1517245386807-bb43389510f5', 'photo-1542831371-29b0f74f9713')
WHERE cover_image LIKE '%photo-1517245386807-bb43389510f5%';