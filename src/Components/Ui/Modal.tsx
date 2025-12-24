import { Dialog, DialogPanel, DialogTitle, DialogBackdrop } from '@headlessui/react'
import type { ReactNode } from 'react';
interface Iprops {
    title?:string;
    isopen: boolean;
    open:()=> void;
    close:()=> void;
    children?:ReactNode;
}
export default function MyModal({title ,children , isopen, close}: Iprops) {

  return (
    <>

      <Dialog open={isopen} as="div" className="relative z-10 focus:outline-none" onClose={close}>
        <DialogBackdrop className="fixed inset-0 backdrop-blur-lg" />
        <div className="fixed inset-0 bg-black/40 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl bg-white p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              <DialogTitle as="h3" className="capitalize font-bold text-2xl text-black mb-4">
                {title}
              </DialogTitle>
              {
                children
              }
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  )
}