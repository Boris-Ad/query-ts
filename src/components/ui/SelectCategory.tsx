import { useCycle } from 'motion/react';
import { type Dispatch, type SetStateAction, useRef } from 'react';
import { type SearchPostsCategory, searchPostsCategory } from '../../types';
import { Select } from './Select';

export const SelectCategory = ({
  category,
  setCategory,
}: {
  category: SearchPostsCategory;
  setCategory: Dispatch<SetStateAction<'all' | 'technology' | 'design'>>;
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isVisible, toggleVisible] = useCycle<boolean>(false, true);

  const handleClick = (category: SearchPostsCategory) => {
    setCategory(category);
    toggleVisible();
  };

  return (
    <>
      <button ref={buttonRef} onClick={() => toggleVisible()} className="h-10 w-64 border rounded bg-background">
        Select category: {category}
      </button>
      <Select buttonRef={buttonRef.current} isVisible={isVisible} toggleVisible={toggleVisible}>
        {searchPostsCategory.map((c) => (
          <button
            key={c}
            onClick={() => handleClick(c)}
            className="h-10 p-2 flex justify-start items-center rounded hover:bg-gray-800/50 transition-colors"
          >
            {c[0].toUpperCase() + c.slice(1)}
          </button>
        ))}
      </Select>
    </>
  );
};
