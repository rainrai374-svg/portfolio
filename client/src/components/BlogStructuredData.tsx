'use client';

interface BlogStructuredDataProps {
  title: string;
  description: string;
  image?: string;
  url: string;
  publishedAt: string;
  author: string;
}

export default function BlogStructuredData({
  title,
  description,
  image,
  url,
  publishedAt,
  author,
}: BlogStructuredDataProps) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: description,
    image: image,
    url: url,
    datePublished: publishedAt,
    author: {
      '@type': 'Person',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Portfolio',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
