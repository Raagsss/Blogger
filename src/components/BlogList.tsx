import { useBlogs } from '@/hooks/useBlogs';
import { BlogCard } from './BlogCard';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export const BlogList = () => {
  const { data: blogs, isLoading, error } = useBlogs();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Latest Articles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-gray-200 animate-pulse rounded" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Latest Articles</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-red-500">Error loading blogs. Please try again.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Latest Articles</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-0">
          {blogs?.map((blog, index) => (
            <BlogCard 
              key={blog.id} 
              blog={blog} 
              isFeatured={index === 0}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
