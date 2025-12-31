import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { blogsAPI } from '../utils/api';
import BlogCard from '../components/blog/BlogCard';
import { Loader } from 'lucide-react';

const BlogListing = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            const res = await blogsAPI.getAll({ status: 'published' });
            setBlogs(res.data.data);
        } catch (error) {
            console.error('Error fetching blogs:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 md:pt-28 pb-12">
            <section className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display mb-4">
                        My <span className="text-gradient">Blog</span>
                    </h1>
                    <p className="text-dark-300 max-w-2xl mx-auto text-lg">
                        Thoughts, tutorials, and insights on web development and technology.
                    </p>
                </motion.div>

                {/* Blog Grid */}
                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader className="w-10 h-10 animate-spin text-primary-500" />
                    </div>
                ) : blogs.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-dark-400 text-lg">No blog posts found yet.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogs.map((blog) => (
                            <motion.div
                                key={blog._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <BlogCard blog={blog} />
                            </motion.div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default BlogListing;
