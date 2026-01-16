import { Link } from 'react-router-dom';
import { Card, CardContent } from './ui/card';
import type { Blog } from '@/lib/api';
import { formatDistanceToNow } from 'date-fns';
import { 
  TrendingUp, 
  GraduationCap, 
  FileText, 
  Settings, 
  Monitor 
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  'FINANCE': <TrendingUp className="w-5 h-5" />,
  'TECH': <Monitor className="w-5 h-5" />,
  'CAREER': <GraduationCap className="w-5 h-5" />,
  'EDUCATION': <GraduationCap className="w-5 h-5" />,
  'REGULATIONS': <FileText className="w-5 h-5" />,
  'LIFESTYLE': <Settings className="w-5 h-5" />,
};

const getIcon = (categories: string[]) => {
  return iconMap[categories[0]] || <FileText className="w-5 h-5" />;
};

interface BlogCardProps {
  blog: Blog;
  isFeatured?: boolean;
}

export const BlogCard = ({ blog, isFeatured = false }: BlogCardProps) => {
  const timeAgo = formatDistanceToNow(new Date(blog.date), { addSuffix: true });
  const categoryTag = blog.category[0] || 'General';

  return (
    <Link to={`/blog/${blog.id}`}>
      <Card 
        className={`mb-4 hover:shadow-lg transition-shadow cursor-pointer ${
          isFeatured ? 'border-l-4 border-l-[#9333EA]' : ''
        }`}
      >
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="text-[#9333EA] mt-1">
              {getIcon(blog.category)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-gray-500">{timeAgo}</span>
                {isFeatured && (
                  <span className="text-xs bg-[#9333EA] text-white px-2 py-0.5 rounded">
                    Featured
                  </span>
                )}
                {!isFeatured && (
                  <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                    {categoryTag}
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{blog.title}</h3>
              <p className="text-sm text-gray-600 line-clamp-2">{blog.description}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
