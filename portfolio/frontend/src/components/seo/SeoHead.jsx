import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

export const SeoHead = ({
  title,
  description,
  canonicalUrl,
  image,
  favicon,
  type = 'website',
  noIndex = false,
  keywords = [],
  publishedAt,
  modifiedAt,
  author = 'Mushraf Mohamed'
}) => {
  const siteTitle = 'Mushraf Mohamed | Full-Stack Developer';
  const defaultDesc = 'Full-Stack Web Developer building modern React & Node.js web applications.';
  const defaultImage = '/og-image.png';

  const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
  const metaDescription = description || defaultDesc;
  const ogImage = image || defaultImage;

  useEffect(() => {
    if (favicon) {
      let link = document.querySelector("link[rel*='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'shortcut icon';
        document.getElementsByTagName('head')[0].appendChild(link);
      }
      link.href = favicon;
    }
  }, [favicon]);

  return (
    <Helmet>
      {/* Basic Metadata */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      <meta name="author" content={author} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Dynamic Favicon Links */}
      {favicon && <link rel="icon" href={favicon} />}
      {favicon && <link rel="shortcut icon" href={favicon} />}
      {favicon && <link rel="apple-touch-icon" href={favicon} />}

      {/* Canonical Link */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={ogImage} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />

      {/* Article Specific Dates */}
      {publishedAt && <meta property="article:published_time" content={publishedAt} />}
      {modifiedAt && <meta property="article:modified_time" content={modifiedAt} />}
    </Helmet>
  );
};
