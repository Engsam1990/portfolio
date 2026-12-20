import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  tags?: string[];
  seoTitle?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
}

const SEO = ({
  title = "Samuel Muthui — Full-Stack Web Developer",
  description = "Full-stack web developer in Nairobi building React, Node.js, and PHP web apps for clients worldwide.",
  image = "https://samuelmuthui.top/og-image.png",
  url = "https://samuelmuthui.top",
  type = "website",
  publishedTime,
  modifiedTime,
  author = "Samuel Mwaniki Muthui",
  tags = ["web development", "web design", "web hosting", "full stack developer", "software developer", "Node.js", "PHP", "React developer", "mobile app development", "cloud services"],
  seoTitle,
  canonicalUrl,
  noIndex = false,
}: SEOProps) => {
  const effectiveTitle = seoTitle?.trim() || title;
  const effectiveUrl = canonicalUrl?.trim() || url;
  const fullTitle = effectiveTitle.includes("Samuel") ? effectiveTitle : `${effectiveTitle} | Samuel Mwaniki Muthui`;
  
  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="author" content={author} />
      <meta name="robots" content={noIndex ? "noindex, nofollow" : "index, follow"} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={effectiveUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image.startsWith('http') ? image : `https://samuelmuthui.top${image}`} />
      <meta property="og:site_name" content="Samuel Mwaniki Muthui Portfolio" />
      
      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === 'article' && author && (
        <meta property="article:author" content={author} />
      )}
      {type === 'article' && tags.map((tag, index) => (
        <meta key={index} property="article:tag" content={tag} />
      ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={effectiveUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image.startsWith('http') ? image : `https://samuelmuthui.top${image}`} />
      <meta name="twitter:creator" content="@samuelmuthui" />

      {/* Canonical */}
      <link rel="canonical" href={effectiveUrl} />
    </Helmet>
  );
};

export default SEO;