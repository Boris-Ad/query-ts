import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type Dispatch, type SetStateAction } from 'react';

export const Pagination = ({
  page,
  setPage,
  next,
  isPlaceholderData,
}: {
  page: number;
  setPage: Dispatch<SetStateAction<number>>;
  next: boolean;
  isPlaceholderData: boolean;
}) => {

  console.log({isPlaceholderData})
  return (
    <div className="mt-auto flex justify-center items-center gap-4">
      <button disabled={page <= 1} onClick={() => setPage((prev) => Math.max(prev - 1, 1))}>
        <ChevronLeft />
      </button>
      <span>{page}</span>
      <button disabled={!next || isPlaceholderData} onClick={() => setPage((prev) => (next && !isPlaceholderData ? prev + 1 : prev))}>
        <ChevronRight />
      </button>
    </div>
  );
};
