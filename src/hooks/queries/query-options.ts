import { queryOptions } from '@tanstack/react-query';
import { getPostsApi } from '../../api/api-posts';
import type { SearchPostsCategory } from '../../types';
import { queryKeys } from './query-keys';

export const getPostsQueryOptionsAndPagination = (page: number, count: number, category: SearchPostsCategory) => {
  return queryOptions({
    queryKey: queryKeys.getPostsWithPagination(page, count, category),
    queryFn: ({ signal }) => getPostsApi({ count, page, category, signal }),
  });
};
