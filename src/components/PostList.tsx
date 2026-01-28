import type { Dispatch, SetStateAction } from 'react';
import type { PostsDataDto } from '../types';
import { Post } from './Post';
import { Pagination } from './ui/Pagination';

export const PostList = ({
  data,
  isPending,
  isError,
  isPlaceholderData,
  page,
  setPage,
}: {
  data: PostsDataDto | undefined;
  isPending: boolean;
  isError: boolean;
  isPlaceholderData: boolean;
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
}) => {
  if (isPending) {
    return <p>...Loading</p>;
  }

  if (isError) {
    return <p>Error</p>;
  }

  if (!data || data.items === 0) {
    return <h2 className="text-2xl text-center">No Posts</h2>;
  }

  return (
    <>
      <div className="space-y-3">
        {data?.data.map((post) => (
          <Post key={post.id} dataPages={page} title={post.title} text={post.text} postId={post.id} />
        ))}
      </div>
      <Pagination page={page} setPage={setPage} next={!!data?.next} isPlaceholderData={isPlaceholderData} />
    </>
  );
};
