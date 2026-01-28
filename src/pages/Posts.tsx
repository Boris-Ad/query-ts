import { Loader } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PostList } from '../components/PostList';
import { AddPostButton } from '../components/ui/AddPostButton';
import { SelectCategory } from '../components/ui/SelectCategory';
import { useGetPosts } from '../hooks/queries/queries';
import type { SearchPostsCategory } from '../types';
import { cn } from '../utils/tw-merge';

const PostsPage = () => {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState<SearchPostsCategory>('all');
  const { data, isPending, isError, isPlaceholderData, isFetching } = useGetPosts(page, 3, category);

  useEffect(() => {
    if (data) {
      if (!isFetching) {
        console.log({ pages2: data });
        if (data.pages > 0) {
          setPage(data.pages);
        }
      }
    }
  }, [data?.pages]);

  return (
    <>
      <h2 className="my-3 text-center text-2xl">Post List</h2>
      <div className="h-16 mb-4 flex justify-between items-center relative">
        <SelectCategory category={category} setCategory={setCategory} />
        <div className={cn('absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2', { 'animate-spin': isFetching })}>
          {isFetching && <Loader />}
        </div>
        <AddPostButton />
      </div>
      <div className="h-full pb-4 flex flex-col">
        <PostList data={data} isPending={isPending} isError={isError} isPlaceholderData={isPlaceholderData} page={page} setPage={setPage} />
      </div>
    </>
  );
};

export default PostsPage;
