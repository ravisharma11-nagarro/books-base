'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import Button from './Button';

export function Modal({ children, onClose }: { children: React.ReactNode, onClose?: any }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const modal = searchParams.get('modal');

    const handleClose = () => {
        onClose?.();
        router.replace(pathname, { scroll: false });
    };

    useEffect(() => {
        if (modal) {
            dialogRef?.current?.showModal();
        } else {
            dialogRef?.current?.close();
        }
    }, [modal]);

    if (modal !== 'true') return null;

    return (
        <dialog ref={dialogRef} onClose={() => handleClose()}
            tabIndex={-1} aria-hidden="true" className={`books:flex books:overflow-y-auto books:overflow-x-hidden books:fixed books:top-0 books:right-0 books:left-0 books:z-50 books:justify-center books:items-center books:w-full books:md:inset-0 books:bg-transparent books:bg-opacity-80 books:h-[calc(100%-1rem)] books:max-h-screen`} >
            <div className="books:relative books:p-4 books:w-full books:max-w-2xl books:max-h-full">
                <div className="books:relative books:p-4 books:bg-white books:rounded-lg books:shadow books:dark:bg-gray-800 books:sm:p-5">
                    <div className="books:flex books:justify-between books:items-center books:pb-4 books:mb-4 books:rounded-t books:border-b books:sm:mb-5 books:dark:border-gray-600">
                        <h3 className="books:text-lg books:font-semibold books:text-gray-900 books:dark:text-white">Add Product</h3>
                        <Button onClick={() => handleClose()} type="icon">
                            <svg aria-hidden="true" className="books:w-5 books:h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                            <span className="books:sr-only">Close modal</span>
                        </Button>
                    </div>
                    {children}
                </div>
            </div>
        </dialog>
    );
}
