import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const BlogListPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API_BASE_URL}/blogs`, { params: { search } });
        if (res.data?.success) {
          setBlogs(res.data.data.blogs);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [search]);

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-light-text dark:text-dark-text tracking-tight">
          Articles & <span className="text-accent-primary">Engineering Insights</span>
        </h1>
        <p className="text-sm sm:text-base text-light-muted dark:text-dark-muted leading-relaxed">
          Deep dives into full-stack web architectures, cloud database optimizations, and modern web development best practices.
        </p>

        <input
          type="text"
          placeholder="Search articles by title or keyword..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-5 py-3 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-sm shadow-md focus:outline-none focus:border-accent-primary"
        />
      </div>

      {/* Blog Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-80 bg-slate-200 dark:bg-slate-800 rounded-3xl" />
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-16 text-sm text-light-muted dark:text-dark-muted">
          No published blog articles found. Check back soon!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <Link
              key={blog._id}
              to={`/blog/${blog.slug}`}
              className="group rounded-3xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card overflow-hidden shadow-lg hover:shadow-2xl hover:border-accent-primary transition-all duration-300 flex flex-col justify-between"
            >
              {blog.coverImage?.url && (
                <div className="h-48 w-full overflow-hidden bg-slate-900">
                  <img
                    src={blog.coverImage.url}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-accent-primary">
                    <span>{blog.category || 'Engineering'}</span>
                    <span>{blog.readingTime || 1} min read</span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-light-text dark:text-dark-text group-hover:text-accent-primary transition-colors">
                    {blog.title}
                  </h3>

                  <p className="text-xs text-light-muted dark:text-dark-muted line-clamp-3 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-light-border/60 dark:border-dark-border/60 text-xs font-bold text-accent-primary flex items-center justify-between">
                  <span>Read Full Article →</span>
                  <span className="text-light-muted dark:text-dark-muted font-normal">
                    {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

    </div>
  );
};
