import { BlogList } from '@/components/BlogList';
import { useBlogs } from '@/hooks/useBlogs';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';

export const Home = () => {
  const { data: blogs, isLoading } = useBlogs();
  const featuredBlog = blogs?.[0];

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="h-64 bg-gray-200 animate-pulse rounded-lg" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-5xl font-bold text-gray-900">Blogger</h1>
          <Link to="/create">
            <Button className="bg-[#9333EA] hover:bg-[#7e22ce] text-white">
              Create Blog
            </Button>
          </Link>
        </div>
        <p className="text-lg text-gray-600 text-center">
          Stay updated with the latest trends in finance, accounting, and career growth.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <BlogList />
        </div>

        <div className="lg:col-span-2">
          {featuredBlog ? (
            <div className="space-y-6">
              <div className="relative h-64 md:h-96 rounded-lg overflow-hidden">
                <img 
                  src={featuredBlog.coverImage} 
                  alt={featuredBlog.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="font-semibold">{featuredBlog.category[0] || 'GENERAL'}</span>
                <span>•</span>
                <span>{Math.ceil(featuredBlog.content.split(' ').length / 200)} min read</span>
              </div>

              <h2 className="text-4xl font-bold text-gray-900">
                <Link to={`/blog/${featuredBlog.id}`} className="hover:text-[#9333EA] transition-colors">
                  {featuredBlog.title}
                </Link>
              </h2>

              <div className="flex items-center gap-4">
                <Link to={`/blog/${featuredBlog.id}`}>
                  <button className="bg-[#9333EA] hover:bg-[#7e22ce] text-white px-4 py-2 rounded-md flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    Share Article
                  </button>
                </Link>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 mb-1">CATEGORY</p>
                    <p className="font-semibold">{featuredBlog.category.join(' & ')}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">READ TIME</p>
                    <p className="font-semibold">{Math.ceil(featuredBlog.content.split(' ').length / 200)} Mins</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">DATE</p>
                    <p className="font-semibold">{format(new Date(featuredBlog.date), 'MMM dd, yyyy')}</p>
                  </div>
                </div>
              </div>

              <div className="prose max-w-none">
                <p className="text-lg text-gray-700 leading-relaxed">
                  {featuredBlog.description}
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mt-4">
                  {featuredBlog.content.split('\n\n')[0]}
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-400 p-6 my-6">
                <p className="text-lg italic text-gray-800">
                  "The accountant of the future will be a data scientist, a storyteller, and a strategic partner, all rolled into one."
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t">
                <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">
                    {featuredBlog.author
                      ? featuredBlog.author
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .toUpperCase()
                          .slice(0, 2)
                      : 'AM'}
                  </span>
                </div>
                <div>
                  <p className="font-semibold">Written by {featuredBlog.author || 'Arjun Mehta'}</p>
                  <p className="text-sm text-gray-600">Senior Financial Analyst</p>
                </div>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                  </svg>
                  <span>Like</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span>Comment</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No blogs available yet.</p>
              <Link to="/create">
                <Button className="mt-4 bg-[#9333EA] hover:bg-[#7e22ce] text-white">
                  Create First Blog
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

