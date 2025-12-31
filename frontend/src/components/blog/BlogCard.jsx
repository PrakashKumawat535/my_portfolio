import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import Card from '../common/Card';

const BlogCard = ({ blog }) => {
    return (
        <Card hover={true} className="flex flex-col h-full">
            {blog.featuredImage && (
                <div className="h-48 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-xl">
                    <img
                        src={blog.featuredImage}
                        alt={blog.title}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                </div>
            )}

            <div className="flex items-center space-x-4 text-xs text-dark-400 mb-3">
                <span className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
                </span>
                <span className="flex items-center">
                    <User className="w-3 h-3 mr-1" />
                    Admin
                </span>
            </div>

            <h3 className="text-xl font-bold mb-2 line-clamp-2">
                <Link to={`/blog/${blog.slug}`} className="hover:text-primary-500 transition-colors">
                    {blog.title}
                </Link>
            </h3>

            <p className="text-dark-300 text-sm mb-4 line-clamp-3 flex-1">
                {blog.metaDescription || blog.content.substring(0, 150) + '...'}
            </p>

            <Link
                to={`/blog/${blog.slug}`}
                className="inline-flex items-center text-primary-500 font-medium text-sm hover:underline mt-auto"
            >
                Read More <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
        </Card>
    );
};

export default BlogCard;
