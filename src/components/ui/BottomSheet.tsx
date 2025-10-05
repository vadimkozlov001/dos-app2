'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ReactNode, useEffect } from 'react';
import { cn } from '@/lib/cn';
import { X } from 'lucide-react';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  snapPoints?: number[];
}

export function BottomSheet({
  open,
  onClose,
  children,
  title,
}: BottomSheetProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-x-0 bottom-0 z-50"
          >
            <div className="bg-ios-light-card dark:bg-ios-dark-card rounded-t-ios-xl shadow-ios-xl max-h-[90vh] flex flex-col">
              <div className="flex-shrink-0 px-4 py-3 border-b border-ios-light-separator dark:border-ios-dark-separator">
                <div className="w-10 h-1 bg-ios-gray/30 rounded-full mx-auto mb-3" />
                {title && (
                  <div className="flex items-center justify-between">
                    <h3 className="text-ios-headline font-semibold">{title}</h3>
                    <button
                      onClick={onClose}
                      className="p-1.5 rounded-full hover:bg-ios-gray/20 dark:hover:bg-ios-gray/30 transition-colors"
                    >
                      <X className="h-5 w-5 text-ios-gray" />
                    </button>
                  </div>
                )}
              </div>
              <div className="flex-1 overflow-y-auto overscroll-contain">
                <div className="p-4">{children}</div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
