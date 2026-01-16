import { useParams, Link } from 'react-router-dom';
import { useBlog } from '@/hooks/useBlogs';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { format as formatDate } from 'date-fns';
import { Share2, ThumbsUp, MessageCircle } from 'lucide-react';

export const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: blog, isLoading, error } = useBlog(id || '');

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-64 bg-gray-200 animate-pulse rounded-lg" />
        <div className="h-8 bg-gray-200 animate-pulse rounded w-3/4" />
        <div className="h-4 bg-gray-200 animate-pulse rounded w-full" />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-red-500">Error loading blog. Please try again.</p>
          <Link to="/">
            <Button className="mt-4">Back to Home</Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  const formattedDate = formatDate(new Date(blog.date), 'MMM dd, yyyy');
  const readTime = Math.ceil(blog.content.split(' ').length / 200);

  return (
    <div className="space-y-6">
      <div className="relative h-64 md:h-96 rounded-lg overflow-hidden">
        <img 
          src={blog.coverImage} 
          alt={blog.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-600">
        <span className="font-semibold">{blog.category[0] || 'GENERAL'}</span>
        <span>•</span>
        <span>{readTime} min read</span>
      </div>

      <h1 className="text-4xl font-bold text-gray-900">{blog.title}</h1>

      <div className="flex items-center gap-4">
        <Button className="bg-[#9333EA] hover:bg-[#7e22ce] text-white">
          <Share2 className="w-4 h-4 mr-2" />
          Share Article
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-500 mb-1">CATEGORY</p>
              <p className="font-semibold">{blog.category.join(' & ')}</p>
            </div>
            <div>
              <p className="text-gray-500 mb-1">READ TIME</p>
              <p className="font-semibold">{readTime} Mins</p>
            </div>
            <div>
              <p className="text-gray-500 mb-1">DATE</p>
              <p className="font-semibold">{formattedDate}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="prose max-w-none">
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          {blog.content.split('\n\n').map((paragraph, index) => (
            <span key={index}>
              {paragraph}
              {index < blog.content.split('\n\n').length - 1 && (
                <>
                  <br />
                  <br />
                </>
              )}
            </span>
          ))}
        </p>
      </div>

      <div className="flex items-center gap-4 pt-6 border-t">
        <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
          <span className="text-gray-600 font-semibold">
            {blog.author
              ? blog.author
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .toUpperCase()
                  .slice(0, 2)
              : 'AM'}
          </span>
        </div>
        <div>
          <p className="font-semibold">Written by {blog.author || 'Arjun Mehta'}</p>
          <p className="text-sm text-gray-600">Senior Financial Analyst</p>
        </div>
      </div>

      <div className="flex items-center gap-6 pt-4">
        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
          <ThumbsUp className="w-5 h-5" />
          <span>Like</span>
        </button>
        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
          <MessageCircle className="w-5 h-5" />
          <span>Comment</span>
        </button>
      </div>
    </div>
  );
};
