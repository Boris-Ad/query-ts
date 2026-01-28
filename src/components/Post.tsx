import { PenLine, Trash2 } from 'lucide-react';
import { useDeletePost } from '../hooks/queries/queries';

export const Post = ({ title, text, postId }: { dataPages: number; title: string; text: string; postId: string }) => {
  const { mutate } = useDeletePost();

  const handleDeletePost = () => {
    mutate(postId);
  };

  return (
    <div className="w-full h-36 py-2 px-4 border rounded shadow space-y-4 relative">
      <div className="absolute top-4 end-4 space-x-4">
        <button className=" text-amber-300">
          <PenLine />
        </button>
        <button onClick={handleDeletePost} className=" text-rose-400">
          <Trash2 />
        </button>
      </div>

      <h2 className="text-center text-xl font-medium uppercase">{title}</h2>
      <div>
        <p>{text} Lorem ipsum, dolor sit amet consectetur adipisicing elit. Velit, ea.</p>
      </div>
    </div>
  );
};
