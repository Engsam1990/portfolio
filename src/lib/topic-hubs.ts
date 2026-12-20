export const TOPIC_HUBS = {
  postgresql: {
    slug: "postgresql",
    name: "PostgreSQL & Database Performance",
    title: "PostgreSQL & Database Performance | Samuel Muthui",
    description: "Practical PostgreSQL and database performance guides covering query optimization, indexing, migrations, SQL, and scalable database design.",
    href: "/topics/postgresql",
    keywords: ["PostgreSQL", "Database", "SQL", "Database Optimization", "MySQL"],
  },
  "aws-serverless": {
    slug: "aws-serverless",
    name: "AWS & Serverless Development",
    title: "AWS & Serverless Development | Samuel Muthui",
    description: "Practical AWS, Lambda, serverless, DevOps, Docker, and deployment guides for modern applications.",
    href: "/topics/aws-serverless",
    keywords: ["AWS", "Serverless", "Lambda", "DevOps", "Docker"],
  },
  mobile: {
    slug: "mobile",
    name: "Mobile Development",
    title: "Mobile Development | React Native & Flutter | Samuel Muthui",
    description: "Practical mobile development guides covering React Native, Flutter, architecture, APIs, performance, and deployment.",
    href: "/topics/mobile",
    keywords: ["React Native", "Flutter", "Mobile", "Mobile Development"],
  },
  "kenya-tech": {
    slug: "kenya-tech",
    name: "Kenya Technology",
    title: "Kenya Technology & Startup Ecosystem | Samuel Muthui",
    description: "Insights into Kenya technology, startups, web development opportunities, digital products, and the local developer ecosystem.",
    href: "/topics/kenya-tech",
    keywords: ["Kenya", "Startup", "Web Development", "Technology"],
  },
  "web-development": {
    slug: "web-development",
    name: "Web Development",
    title: "Web Development Guides & Tutorials | Samuel Muthui",
    description: "Practical web development guides covering React, TypeScript, Node.js, PHP, performance, accessibility, and modern front-end architecture.",
    href: "/topics/web-development",
    keywords: ["React", "TypeScript", "JavaScript", "Node.js", "PHP", "Frontend", "Web Development"],
  },
} as const;

export function getTopicHubForTags(tags: string[] = []) {
  const normalized = new Set(tags.map((tag) => tag.toLowerCase()));

  const ranked = Object.values(TOPIC_HUBS)
    .map((hub) => ({
      hub,
      score: hub.keywords.reduce(
        (score, keyword) => score + (normalized.has(keyword.toLowerCase()) ? 1 : 0),
        0,
      ),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return ranked[0]?.hub ?? null;
}
