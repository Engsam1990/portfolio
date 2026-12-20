# Blog automation policy

Every automated article must:

- have one clear search intent;
- have a unique title and slug;
- have a 140-180 character excerpt/meta description;
- contain at least 1,000 words before generation is accepted;
- provide a primary keyword;
- store `source_topic`, `seo_title`, `meta_description`, `primary_keyword`, and `canonical_url`;
- remain unpublished unless `AUTO_PUBLISH_GENERATED_POSTS=true`;
- pass the database publish-quality guard;
- never invent first-hand experience, client results, benchmarks, prices, or claims;
- be substantially different from existing published content.

Blog pages use one canonical URL and do not emit fake `/en` hreflang URLs.
