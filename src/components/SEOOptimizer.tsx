import React from 'react';
import Head from 'next/head';

interface SEOOptimizerProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  noindex?: boolean;
  nofollow?: boolean;
  canonical?: string;
}

export default function SEOOptimizer({
  title,
  description,
  keywords = [],
  image,
  url,
  type = 'website',
  author,
  publishedTime,
  modifiedTime,
  section,
  tags = [],
  noindex = false,
  nofollow = false,
  canonical,
}: SEOOptimizerProps) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://abdelhadi-essabri.netlify.app';
  const defaultImage = `${baseUrl}/og-image.png`;
  const defaultTitle = 'Abdelhadi Essabri - Ingénieur IA & Machine Learning';
  const defaultDescription = 'Abdelhadi Essabri, Ingénieur IA spécialisé en systèmes multi-agents...';
  
  const metaTitle = title ? `${title} | ${defaultTitle}` : defaultTitle;
  const metaDescription = description || defaultDescription;
  const metaImage = image || defaultImage;
  const metaUrl = url || baseUrl;
  const metaCanonical = canonical || metaUrl;

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      <meta name="author" content={author || 'Abdelhadi Essabri'} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={metaCanonical} />
      
      {/* Robots Meta */}
      {noindex && <meta name="robots" content="noindex" />}
      {nofollow && <meta name="robots" content="nofollow" />}
      {!noindex && !nofollow && <meta name="robots" content="index, follow" />}
      
      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Abdelhadi Essabri Portfolio" />
      <meta property="og:locale" content="en_US" />
      
      
      {/* Additional Meta Tags for Better SEO */}
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      <meta name="theme-color" content="#f97316" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content="Abdelhadi Portfolio" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="msapplication-TileColor" content="#f97316" />
      <meta name="msapplication-tap-highlight" content="no" />
      
      {/* Structured Data for Rich Snippets */}
      {type === 'article' && publishedTime && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: metaTitle,
              description: metaDescription,
              image: metaImage,
              author: {
                '@type': 'Person',
                name: author || 'Abdelhadi Essabri',
                url: baseUrl
              },
              publisher: {
                '@type': 'Organization',
                name: 'Abdelhadi Essabri Portfolio',
                url: baseUrl
              },
              datePublished: publishedTime,
              dateModified: modifiedTime || publishedTime,
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': metaUrl
              }
            })
          }}
        />
      )}
    </Head>
  );
} 