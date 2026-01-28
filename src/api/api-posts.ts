import * as z from 'zod';
import { createPostSchema, deletePostSchema } from '../lib/zod.schema';
import type { PostDto, PostsCategories, PostsDataDto, SearchPostsCategory } from '../types';
import { apiInstance } from './api-instance';

type PostsApiArgs = {
  page: number;
  count: number;
  category: SearchPostsCategory;
  signal: AbortSignal;
};

export const getPostsApi = async ({ page, count, category, signal }: PostsApiArgs) => {
  const qCategory = category !== 'all' ? `category=${category}` : '';
  return await apiInstance<PostsDataDto>(`/posts?${qCategory}&_page=${page}&_per_page=${count}`, { signal });
};

export const createPostApi = async (title: string, text: string, category: PostsCategories) => {
  const field = createPostSchema.safeParse({ title, text, category, userId: '3455' });
  if (!field.success) {
    const errors = z.flattenError(field.error).fieldErrors;
    return { errors };
  }

  const data = field.data;
  const success = await apiInstance<PostsDataDto>(`/posts`, { method: 'POST', body: JSON.stringify(data) });
  return { success };
};

export const deletePostApi = async (postId: string) => {
  const id = deletePostSchema.safeParse(postId);
  if (!id.success) throw new Error('No Id');
  return await apiInstance<PostDto>(`/posts/${id.data}`, { method: 'DELETE' });
};
