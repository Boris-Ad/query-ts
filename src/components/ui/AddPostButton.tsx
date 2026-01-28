import { useCycle } from 'motion/react';
import { PostForm } from '../PostForm';
import { Dialog } from './Dialog';

export const AddPostButton = () => {
  const [open, onToggle] = useCycle(false, true);
  return (
    <>
      <button type="button" onClick={() => onToggle()} className="h-10 px-4 border rounded ring-0 hover:ring-gray-600 hover:ring-1">
        Add Post
      </button>
      <Dialog open={open} onToggle={onToggle}>
        <PostForm onToggle={onToggle}  />
      </Dialog>
    </>
  );
};
