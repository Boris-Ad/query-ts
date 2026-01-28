import type { SearchPostsCategory } from "../../types";


export const queryKeys = {
  all: () => ['posts'],
  getOnePost: (postId: string) => [...queryKeys.all(), 'one', { postId }],
  getPostsWithPagination: (page: number, count: number, category: SearchPostsCategory) => [
    ...queryKeys.all(),
    'list',
    { page, count, category },
  ],
};