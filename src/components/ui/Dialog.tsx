import type { Cycle } from 'motion/react';
import { AnimatePresence, motion } from 'motion/react';
import { createPortal } from 'react-dom';

export const Dialog = ({ children, open, onToggle }: { children: React.ReactNode; open: boolean; onToggle: Cycle }) => {
  const wrapVariants = {
    initial: { opacity: 0, backdropFilter: 'blur(0px)' },
    animate: { opacity: 1, backdropFilter: 'blur(5px)' },
    exit: { opacity: 0, backdropFilter: 'blur(0px)', transition: { when: 'beforeChildren' } },
  };
  const dialogVariants = {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
  };
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial="initial"
          animate="animate"
          exit="exit"
          variants={wrapVariants}
          onClick={() => onToggle()}
          className="absolute inset-0 bg-black/20 grid place-content-center z-50"
        >
          <motion.div
            variants={dialogVariants}
            onClick={(e) => e.stopPropagation()}
            className="w-xl p-4 aspect-3/2 dark:bg-gray-800 bg-gray-100 rounded-md shadow-lg ring ring-gray-300 dark:ring-gray-700"
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
    'create-update-post',
  );
};
