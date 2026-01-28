import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';
import type { Cycle } from 'motion/react';
import { createPostApi, deletePostApi } from '../../api/api-posts';
import type { PostsCategories, SearchPostsCategory } from '../../types';
import { queryKeys } from './query-keys';
import { getPostsQueryOptionsAndPagination } from './query-options';

export const useGetPosts = (page: number, count: number, category: SearchPostsCategory) => {
  return useQuery({
    ...getPostsQueryOptionsAndPagination(page, count, category),
    placeholderData: keepPreviousData,
    enabled: true
  });
};

export const useCreatePost = (onToggle: Cycle) => {
  return useMutation({
    mutationKey:['create-post'],
    mutationFn: ({ title, text, category }: { title: string; text: string; category: PostsCategories }) =>
      createPostApi(title, text, category),

    onSettled: async (data, _error, _variables, _onMutateResult, context) => {
      if (data?.success) {
        onToggle();
      }
      context.client.invalidateQueries({ queryKey: queryKeys.all() });
    },
  });
};

export const useDeletePost = () => {
  return useMutation({
    mutationFn: (id: string) => deletePostApi(id),
    mutationKey:['delete-post'],
    onSettled: (_data, _error, _variables, _onMutateResult, context) => {
      context.client.invalidateQueries({ queryKey: queryKeys.all() });
    },
  });
};
