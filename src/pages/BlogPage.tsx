import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Tag, User } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import { blogPosts } from '../data/blog';

const BlogPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Extract unique categories from blog posts
  const categories = ['All', ...Array.from(new Set(blogPosts.map(post => post.category)))];
  
  // Filter posts based on selected category
  const filteredPosts = selectedCategory === 'All'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Blog | Portfolio</title>
        <meta
          name="description"
          content="Read articles about web development, design, and digital strategy."
        />
      </Helmet>

      <div className="page-shell">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle 
            title="Blog & Articles" 
            subtitle="Insights, tutorials, and thoughts on design and development"
            center
          />

          {/* Categories Filter */}
          <div className="flex flex-wrap justify-center mb-12 gap-2">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-sky-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                    : 'bg-white/70 text-slate-700 hover:bg-sky-100 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </motion.button>
            ))}
          </div>

          {/* Featured Post */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <div className="glass-card overflow-hidden rounded-xl shadow-md">
              <div className="md:flex">
                <div className="md:flex-shrink-0 md:w-2/5">
                  <img
                    className="h-64 w-full object-cover md:h-full"
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                  />
                </div>
                <div className="p-8 md:w-3/5">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span className="rounded-full bg-sky-100 px-2 py-1 text-xs text-sky-800 dark:bg-cyan-100/10 dark:text-cyan-100">
                      {blogPosts[0].category}
                    </span>
                    <span className="mx-2">•</span>
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {blogPosts[0].date}
                    </span>
                  </div>
                  <Link
                    to={`/blog/${blogPosts[0].id}`}
                    className="mt-2 block text-2xl font-semibold text-slate-900 transition-colors hover:text-sky-700 dark:text-white dark:hover:text-cyan-300"
                  >
                    {blogPosts[0].title}
                  </Link>
                  <p className="mt-3 text-slate-700 dark:text-slate-300">{blogPosts[0].excerpt}</p>
                  <div className="mt-6 flex items-center">
                    <div className="flex items-center">
                      <User className="mr-1 h-4 w-4 text-slate-500 dark:text-slate-400" />
                      <span className="text-sm text-slate-700 dark:text-slate-300">{blogPosts[0].author}</span>
                    </div>
                    <div className="ml-6 flex items-center">
                      <Tag className="mr-1 h-4 w-4 text-slate-500 dark:text-slate-400" />
                      <div className="flex space-x-2">
                        {blogPosts[0].tags.slice(0, 2).map((tag, idx) => (
                          <span key={idx} className="text-sm text-slate-700 dark:text-slate-300">
                            {tag}
                            {idx < Math.min(blogPosts[0].tags.length, 2) - 1 && ', '}
                          </span>
                        ))}
                        {blogPosts[0].tags.length > 2 && <span className="text-sm text-slate-700 dark:text-slate-300">...</span>}
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Link
                      to={`/blog/${blogPosts[0].id}`}
                      className="font-medium text-sky-700 transition-colors hover:text-sky-900 dark:text-cyan-300 dark:hover:text-cyan-200"
                    >
                      Read Article →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Blog Posts Grid */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredPosts.slice(1).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card overflow-hidden rounded-lg shadow-md"
              >
                <Link to={`/blog/${post.id}`} className="block overflow-hidden">
                  <img
                    className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105"
                    src={post.image}
                    alt={post.title}
                  />
                </Link>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span className="rounded-full bg-sky-100 px-2 py-1 text-xs text-sky-800 dark:bg-cyan-100/10 dark:text-cyan-100">
                      {post.category}
                    </span>
                    <span className="mx-2">•</span>
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {post.date}
                    </span>
                  </div>
                  <Link
                    to={`/blog/${post.id}`}
                    className="mt-2 block text-xl font-semibold text-slate-900 transition-colors hover:text-sky-700 dark:text-white dark:hover:text-cyan-300"
                  >
                    {post.title}
                  </Link>
                  <p className="mt-3 line-clamp-3 text-slate-700 dark:text-slate-300">{post.excerpt}</p>
                  <div className="mt-6 flex justify-between items-center">
                    <span className="text-sm text-slate-700 dark:text-slate-300">{post.author}</span>
                    <Link
                      to={`/blog/${post.id}`}
                      className="font-medium text-sky-700 transition-colors hover:text-sky-900 dark:text-cyan-300 dark:hover:text-cyan-200"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default BlogPage;
