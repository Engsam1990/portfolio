# Blog SEO contract

Every published blog post must have:
- a unique slug
- one H1 equal to the article title
- `seo_title` between 25 and 70 characters
- `meta_description` between 110 and 180 characters
- a non-empty `primary_keyword`
- a canonical URL under `https://samuelmuthui.top/blog/`
- at least 700 words
- published and updated timestamps
- Article/BlogPosting structured data
- Person author + Organization publisher schema
- no fake hreflang routes
- related links based on topical overlap

Generated content remains a draft unless `AUTO_PUBLISH_GENERATED_POSTS=true` is explicitly configured.
Cron generation requires `BLOG_CRON_SECRET`.
