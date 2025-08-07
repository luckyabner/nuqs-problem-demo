import * as Portal from "@radix-ui/react-portal";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";


export type DialogRef = {
  open: () => void;
  close: () => void;
};
export const Dialog = forwardRef<DialogRef>((props, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(()=>{
    if (pathname === "/detail") {
        setIsOpen(true);
    } else{
        setIsOpen(false);
    }
  }, [pathname])

  useImperativeHandle(ref, () => ({
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  }));

  return (
    <Portal.Root>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <div className="bg-white rounded p-8 min-w-[300px] min-h-[150px] flex flex-col items-center">
              <div className="mb-4 text-lg font-bold">This is detail</div>
              <button
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
                onClick={() => {
                    setIsOpen(false);
                    console.log("close dialog");
                    history.back(); 
                }}
              >
                关闭
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Portal.Root>
  );
});

Dialog.displayName = 'Dialog';