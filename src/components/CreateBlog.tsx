import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateBlog } from '@/hooks/useBlogs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

export const CreateBlog = () => {
  const navigate = useNavigate();
  const createBlog = useCreateBlog();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    coverImage: '',
    category: '',
    author: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const categories = formData.category
      .split(',')
      .map(c => c.trim().toUpperCase())
      .filter(c => c);

    try {
      await createBlog.mutateAsync({
        title: formData.title,
        description: formData.description,
        content: formData.content,
        coverImage: formData.coverImage,
        category: categories.length > 0 ? categories : ['GENERAL'],
        author: formData.author,
      });
      navigate('/');
    } catch (error) {
      // Error is handled by TanStack Query's error state
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Create New Blog</CardTitle>
          <CardDescription>
            Fill in the details to create a new blog post
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Enter blog title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Enter a short description"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Categories (comma-separated)</Label>
              <Input
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g., FINANCE, TECH, CAREER"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="author">Author Name</Label>
              <Input
                id="author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                required
                placeholder="Enter author name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="coverImage">Cover Image URL</Label>
              <Input
                id="coverImage"
                name="coverImage"
                type="url"
                value={formData.coverImage}
                onChange={handleChange}
                required
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                required
                placeholder="Enter the full blog content"
                rows={10}
              />
            </div>

            <div className="flex gap-4">
              <Button
                type="submit"
                disabled={createBlog.isPending}
                className="bg-[#9333EA] hover:bg-[#7e22ce] text-white"
              >
                {createBlog.isPending ? 'Creating...' : 'Create Blog'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/')}
              >
                Cancel
              </Button>
            </div>

            {createBlog.isError && (
              <p className="text-red-500 text-sm">
                Failed to create blog. Please try again.
              </p>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
