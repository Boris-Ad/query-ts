import { AnimatePresence, type Cycle, motion, useMotionValue } from 'motion/react';
import { createPortal } from 'react-dom';

export const Select = ({
  children,
  buttonRef,
  isVisible,
  toggleVisible,
}: {
  children: React.ReactNode;
  buttonRef: HTMLButtonElement | null;
  isVisible: boolean;
  toggleVisible: Cycle;
}) => {
  const y = useMotionValue(0);
  const x = useMotionValue(0);
  const width = useMotionValue(0);
  const height = useMotionValue(0);

  if (buttonRef) {
    const position = buttonRef.getBoundingClientRect();
    y.set(position.y + position.height + 5);
    x.set(position.left);
    width.set(position.width);
    height.set(position.height);
  }

  const parentVariant = {
    initial: { opacity: 0, height: 0 },
    animate: { opacity: 1, height: 40 * 3 + 8, transition: { when: 'beforeChildren', duration: 0.2 } },
    exit: { opacity: 0, height: 0, transition: { when: 'afterChildren', duration: 0.2 } },
  };

  const childrenVariant = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.2 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };

  return createPortal(
    <AnimatePresence>
      {isVisible && (
        <div onClick={() => toggleVisible()} className="absolute inset-0 z-50">
          <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={parentVariant}
            onClick={(e) => e.stopPropagation()}
            style={{ y, x, width }}
            className="border border-gray-600 rounded bg-gray-700"
          >
            <motion.div variants={childrenVariant} className="p-1 flex flex-col">
              {children}
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
    'select',
  );
};
