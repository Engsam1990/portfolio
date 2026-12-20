// Deterministic cover-image fallback so posts without an image don't all
// share the same photo. Mirrors the pool used in the database backfill.
const COVER_POOL = [
  "photo-1555066931-4365d14bab8c",
  "photo-1516116216624-53e697fedbea",
  "photo-1563013544-824ae1b704d3",
  "photo-1544383835-bda2bc66a55d",
  "photo-1451187580459-43490279c0fa",
  "photo-1551288049-bebda4e38f71",
  "photo-1461749280684-dccba630e2f6",
  "photo-1518770660439-4636190af475",
  "photo-1487058792275-0ad4aaf24ca7",
  "photo-1498050108023-c5249f4df085",
  "photo-1504384308090-c894fdcc538d",
  "photo-1533750349088-cd871a92f312",
  "photo-1526379095098-d400fd0bf935",
  "photo-1573164713988-8665fc963095",
  "photo-1591696205602-2f950c417cb9",
  "photo-1581091226825-a6a2a5aee158",
  "photo-1522071820081-009f0129c71c",
  "photo-1517180102446-f3ece451e9d8",
  "photo-1502945015378-0e284ca1a5be",
  "photo-1555949963-aa79dcee981c",
  "photo-1607252650355-f7fd0460ccdb",
  "photo-1542831371-29b0f74f9713",
  "photo-1454165804606-c3d57bc86b40",
  "photo-1460925895917-afdab827c52f",
];

function hash(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function getCoverImage(
  post: { cover_image?: string | null; slug?: string | null; id?: string | null },
  width = 1200,
  height = 630,
) {
  if (post.cover_image) return post.cover_image;
  const seed = post.slug || post.id || "default";
  const pid = COVER_POOL[hash(seed) % COVER_POOL.length];
  return `https://images.unsplash.com/${pid}?w=${width}&h=${height}&fit=crop&q=80`;
}
