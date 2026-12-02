import React from 'react'

const Button = ({ children, onClick, type }: { children: React.ReactNode, onClick: () => void, type: string }) => {
    const iconButtonClasses = "books:text-gray-400 books:bg-transparent books:hover:bg-gray-200 books:hover:text-gray-900 books:rounded-lg books:text-sm books:p-1.5 books:ml-auto books:inline-flex books:items-center books:dark:hover:bg-gray-600 books:dark:hover:text-white";

    return (
        <button type="button" onClick={onClick} className={type === 'icon' ? iconButtonClasses : ''} data-modal-target="createProductModal" data-modal-toggle="createProductModal">
            {children}
        </button>
    )
}

export default Button