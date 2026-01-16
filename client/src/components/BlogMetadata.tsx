'use client';

import Head from 'next/head';
import { useEffect } from 'react';

interface BlogMetadataProps {
  title: string;
  description: string;
  image?: string;
  url: string;
  publishedAt: string;
  author: string;
  tags: string[];
}

export default function BlogMetadata({
  title,
  description,
  image,
  url,
  publishedAt,
  author,
  tags,
}: BlogMetadataProps) {
  useEffect(() => {
    // Update document title
    document.title = `${title} | Portfolio Blog`;
    
    // Update meta tags
    const metaTags = [
      { name: 'description', content: description },
      { name: 'keywords', content: tags.join(', ') },
      { name: 'author', content: author },
      
      // Open Graph
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image || '' },
      { property: 'article:published_time', content: publishedAt },
      { property: 'article:author', content: author },
      { property: 'article:tag', content: tags.join(', ') },
      
      // Twitter Card
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image || '' },
    ];

    metaTags.forEach(({ name, property, content }) => {
      if (!content) return;
      
      const selector = name ? `meta[name="${name}"]` : `meta[property="${property}"]`;
      let meta = document.querySelector(selector);
      
      if (!meta) {
        meta = document.createElement('meta');
        if (name) meta.setAttribute('name', name);
        if (property) meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      
      meta.setAttribute('content', content);
    });
  }, [title, description, image, url, publishedAt, author, tags]);

  return null;
}
