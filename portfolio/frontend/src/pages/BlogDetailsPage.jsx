import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { HiArrowLeft, HiClock, HiEye } from 'react-icons/hi';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const BlogDetailsPage = ({ previewData }) => {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!previewData);

  useEffect(() => {
    if (previewData) {
      setData({ blog: previewData, relatedBlogs: [] });
      setLoading(false);
      return;
    }

    const fetchArticle = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API_BASE_URL}/blogs/${slug}`);
        if (res.data?.success) {
          setData(res.data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [slug, previewData]);

  if (loading) {
    return (
      <div className="py-20 max-w-4xl mx-auto px-4 text-center">
        <div className="w-12 h-12 border-4 border-accent-primary/20 border-t-accent-primary rounded-full animate-spin mx-auto mb-4" />
        <p className="text-xs font-semibold text-light-muted dark:text-dark-muted">Loading article...</p>
      </div>
    );
  }

  if (!data || !data.blog) {
    return (
      <div className="py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-red-500">Blog Post Not Found</h1>
        <Link to="/blog" className="text-accent-primary font-bold hover:underline">
          ← Back to Articles
        </Link>
      </div>
    );
  }

  const { blog, relatedBlogs } = data;

  return (
    <article className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
      
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-xs font-bold text-accent-primary hover:underline"
      >
        <HiArrowLeft className="w-4 h-4" />
        Back to All Articles
      </Link>

      <div className="space-y-4">
        <div className="flex items-center gap-4 text-xs font-bold text-accent-primary">
          <span className="px-3 py-1 rounded-full bg-accent-primary/10">{blog.category || 'Engineering'}</span>
          <span className="flex items-center gap-1 text-light-muted dark:text-dark-muted">
            <HiClock className="w-4 h-4" />
            {blog.readingTime || 1} min read
          </span>
          <span className="flex items-center gap-1 text-light-muted dark:text-dark-muted">
            <HiEye className="w-4 h-4" />
            {blog.viewCount || 1} Views
          </span>
        </div>

        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-light-text dark:text-dark-text tracking-tight">
          {blog.title}
        </h1>

        <p className="text-xs text-light-muted dark:text-dark-muted">
          Published on {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString(undefined, { dateStyle: 'full' })}
        </p>
      </div>

      {blog.coverImage?.url && (
        <div className="w-full h-80 sm:h-96 rounded-3xl overflow-hidden shadow-2xl bg-slate-900">
          <img src={blog.coverImage.url} alt={blog.title} className="w-full h-full object-cover" />
        </div>
      )}

      {/* Article Content */}
      <div className="p-8 rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-sm space-y-6 text-light-text dark:text-dark-text leading-relaxed font-sans text-base whitespace-pre-wrap">
        {blog.content}
      </div>

      {/* Related Blogs */}
      {relatedBlogs && relatedBlogs.length > 0 && (
        <div className="pt-8 space-y-6 border-t border-light-border dark:border-dark-border">
          <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text">
            Related Engineering Articles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedBlogs.map((rel) => (
              <Link
                key={rel._id}
                to={`/blog/${rel.slug}`}
                className="p-4 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-accent-primary transition-colors"
              >
                <p className="font-bold text-sm text-light-text dark:text-dark-text line-clamp-2">{rel.title}</p>
                <p className="text-xs text-light-muted dark:text-dark-muted mt-2">{rel.readingTime || 1} min read</p>
              </Link>
            ))}
          </div>
        </div>
      )}

    </article>
  );
};
