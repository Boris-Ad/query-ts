export const postsCategories = ['technology', 'design'] as const;
export type PostsCategories = (typeof postsCategories)[number];

export const searchPostsCategory = ['all','technology', 'design'] as const;
export type SearchPostsCategory = (typeof searchPostsCategory)[number]

export type PostDto = {
  id: string;
  category: PostsCategories;
  title: string;
  text: string;
  done: boolean;
  userId: string;
  createAt: Date;
  updateAt: Date;
};

export type PostsDataDto = {
  data: PostDto[];
  first: number;
  items: number;
  last: number;
  next: number | null;
  pages: number;
  prev: number | null;
};