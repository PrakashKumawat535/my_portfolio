import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft, Loader } from 'lucide-react';
import { blogsAPI } from '../utils/api';
import ReactMarkdown from 'react-markdown';

const BlogDetail = () => {
    const { slug } = useParams();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (slug) {
            fetchBlog();
        }
    }, [slug]);

    const fetchBlog = async () => {
        try {
            const res = await blogsAPI.getBySlug(slug);
            setBlog(res.data.data);
        } catch (error) {
            console.error('Error fetching blog:', error);
            setError('Blog post not found.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-24 flex justify-center items-center">
                <Loader className="w-10 h-10 animate-spin text-primary-500" />
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className="min-h-screen pt-24 flex flex-col justify-center items-center text-center px-4">
                <h2 className="text-2xl font-bold mb-4">Post Not Found</h2>
                <Link to="/blog" className="text-primary-500 hover:underline flex items-center">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 md:pt-28 pb-12">
            <article className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                {/* Back Link */}
                <Link
                    to="/blog"
                    className="inline-flex items-center text-dark-400 hover:text-primary-500 mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
                </Link>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <div className="flex items-center space-x-4 text-sm text-dark-400 mb-4">
                        <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
                        </span>
                        <span className="flex items-center">
                            <User className="w-4 h-4 mr-1" />
                            Admin
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold font-display mb-6 leading-tight">
                        {blog.title}
                    </h1>
                </motion.div>

                {/* Featured Image */}
                {blog.featuredImage && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-10 rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <img
                            src={blog.featuredImage}
                            alt={blog.title}
                            className="w-full h-auto object-cover max-h-[500px]"
                        />
                    </motion.div>
                )}

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-a:text-primary-500 hover:prose-a:text-primary-400"
                >
                    <ReactMarkdown>{blog.content}</ReactMarkdown>
                </motion.div>
            </article>
        </div>
    );
};

export default BlogDetail;
