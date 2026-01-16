'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getBlogBySlug } from '@/lib/api';
import BlogMetadata from '@/components/BlogMetadata';
import BlogStructuredData from '@/components/BlogStructuredData';

interface Blog {
  _id: string;
  title: string;
  content: string;
  excerpt: string;
  coverImage?: string;
  tags: string[];
  readingTime: number;
  views: number;
  publishedAt: string;
  author: {
    name: string;
  };
}

export default function BlogPostPage() {
  const params = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const data = await getBlogBySlug(params.slug as string);
        setBlog(data);
      } catch (error) {
        console.error('Failed to fetch blog:', error);
        setError('Blog not found');
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [params.slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-xl text-red-600">{error || 'Blog not found'}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      <BlogMetadata
        title={blog.title}
        description={blog.excerpt}
        image={blog.coverImage}
        url={`${typeof window !== 'undefined' ? window.location.origin : ''}/blog/${params.slug}`}
        publishedAt={blog.publishedAt}
        author={blog.author.name}
        tags={blog.tags}
      />
      
      <BlogStructuredData
        title={blog.title}
        description={blog.excerpt}
        image={blog.coverImage}
        url={`${typeof window !== 'undefined' ? window.location.origin : ''}/blog/${params.slug}`}
        publishedAt={blog.publishedAt}
        author={blog.author.name}
      />
      
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {blog.coverImage && (
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-96 object-cover rounded-lg mb-8"
          />
        )}

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {blog.title}
        </h1>

        <div className="flex items-center gap-4 text-gray-600 mb-8">
          <span>By {blog.author.name}</span>
          <span>•</span>
          <span>{new Date(blog.publishedAt).toLocaleDateString()}</span>
          <span>•</span>
          <span>{blog.readingTime} min read</span>
          <span>•</span>
          <span>{blog.views} views</span>
        </div>

        {blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div 
          className="prose prose-lg max-w-none 
            prose-headings:text-gray-900 prose-headings:font-bold
            prose-h1:text-gray-900 prose-h2:text-gray-900 prose-h3:text-gray-900 prose-h4:text-gray-900
            prose-p:text-gray-800 prose-p:leading-relaxed
            prose-strong:text-gray-900 prose-strong:font-semibold
            prose-em:text-gray-800
            prose-li:text-gray-800
            prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
            prose-blockquote:text-gray-700 prose-blockquote:border-l-blue-500
            prose-code:text-gray-900 prose-code:bg-gray-100 prose-code:px-1 prose-code:rounded
            prose-pre:bg-gray-900 prose-pre:text-gray-100
            prose-img:rounded-lg prose-img:shadow-md
            prose-hr:border-gray-300
            [&_*]:text-gray-800"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </article>
    </div>
  );
}
