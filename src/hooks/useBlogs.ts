import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogApi, type Blog, type CreateBlogInput } from '@/lib/api';

export const useBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: blogApi.getAll,
  });
};

export const useBlog = (id: string) => {
  return useQuery({
    queryKey: ['blogs', id],
    queryFn: () => blogApi.getById(id),
    enabled: !!id,
  });
};

export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (blog: CreateBlogInput) => blogApi.create(blog),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};
