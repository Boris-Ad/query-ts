import type { Cycle } from 'motion/react';
import { useState } from 'react';
import { useCreatePost } from '../hooks/queries/queries';
import { type PostsCategories, postsCategories } from '../types';
import { cn } from '../utils/tw-merge';

export const PostForm = ({ onToggle }: { onToggle: Cycle }) => {
  const [category, setCategory] = useState<PostsCategories>('technology');
  const [technology, design] = postsCategories;
  const { mutate: addPostMutate, variables, data } = useCreatePost(onToggle);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = formData.get('title')?.toString() || '';
    const text = formData.get('text')?.toString() || '';
    addPostMutate({ title, text, category });
  };
  return (
    <>
      <h2 className="mb-6 text-2xl text-center">Create Post</h2>
      <form onSubmit={handleSubmit} className="h-full space-y-3 flex flex-col">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setCategory(technology)}
            className={cn('h-10 border rounded flex-1', { 'border-amber-400': category === technology })}
          >
            {technology}
          </button>
          <button
            type="button"
            onClick={() => setCategory(design)}
            className={cn('h-10 border rounded flex-1', { 'border-amber-400': category === design })}
          >
            {design}
          </button>
        </div>
        <div className="space-y-1">
          <label htmlFor="title" className="block">
            Title
          </label>
          <input type="text" id="title" name="title" className="w-full p-2 border rounded focus:outline-0" />
          {data?.errors && <p className="text-rose-500">{data.errors.title}</p>}
        </div>
        <div className="space-y-1">
          <label htmlFor="text" className="block">
            Text
          </label>
          <input type="text" id="text" name="text" className="w-full p-2 border rounded focus:outline-0" />
          {data?.errors && <p className="text-rose-500">{data.errors.text}</p>}
        </div>
        <button type="submit" className="w-full h-10 mt-auto border rounded ring-0 ring-gray-600 hover:ring-1">
          Create
        </button>
      </form>
    </>
  );
};
