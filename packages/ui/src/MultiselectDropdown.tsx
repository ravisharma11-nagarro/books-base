'use client';

import { useState, useRef, useEffect } from 'react';

export interface Option {
    label: string;
    value: string;
}

interface MultiSelectProps {
    options: Option[];
    selected: string[];
    onChange: (selected: string[]) => void;
    placeholder?: string;
}

export default function MultiSelect({
    options,
    selected,
    onChange,
}: MultiSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);

        return () =>
            document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

    const toggleOption = (value: string) => {
        if (selected.includes(value)) {
            onChange(selected.filter((item) => item !== value));
        } else {
            onChange([...selected, value]);
        }
    };

    const removeOption = (e: React.MouseEvent, value: string) => {
        e.stopPropagation();
        onChange(selected.filter((item) => item !== value));
    };

    return (
        <div
            ref={containerRef}
            className="books:relative books:w-full books:max-w-md "
        >
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="books:flex books:min-h-10.5 books:w-full books:cursor-pointer books:flex-wrap books:items-center  books:justify-between"
            >
                <div className="books:flex books:flex-wrap books:gap-1.5">
                    {(
                        <button
                            id="filterDropdownButton"
                            data-dropdown-toggle="filterDropdown"
                            className="books:w-full books:md:w-auto books:flex books:items-center books:justify-center books:py-2 books:px-4 books:text-sm books:font-medium books:text-gray-900 books:focus:outline-none books:rounded-lg books:border books:border-gray-200 books:hover:bg-gray-100 books:hover:text-primary-700 books:focus:z-10 books:focus:ring-4 books:focus:ring-gray-200 books:dark:focus:ring-gray-700 books:dark:bg-gray-800 books:dark:text-gray-400 books:dark:border-gray-600 books:dark:hover:text-white books:dark:hover:bg-gray-700"
                            type="button"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                                className="books:h-4 books:w-4 books:mr-2 books:text-gray-400"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
                                    clipRule="evenodd"
                                />
                            </svg>

                            Filter

                            <svg
                                className="books:-mr-1 books:ml-1.5 books:w-5 books:h-5"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                            >
                                <path
                                    clipRule="evenodd"
                                    fillRule="evenodd"
                                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                />
                            </svg>
                        </button>
                    )}
                </div>

                {isOpen && (
                    <ul className="books:absolute books:top-10 books:right-0 books:min-w-50 books:z-10 books:mt-1 books:max-h-60 books:w-full books:overflow-auto books:rounded books:border books:border-gray-200 books:bg-white books:py-1 books:text-sm books:shadow-lg books:ring-1 books:ring-black books:ring-opacity-5 books:focus:outline-none books:dark:border-gray-600 books:dark:bg-gray-700 books:dark:text-white">
                        {options.map((option) => {
                            const isSelected = selected.includes(
                                option.value
                            );

                            return (
                                <li
                                    key={option.value}
                                    onClick={() =>
                                        toggleOption(option.value)
                                    }
                                    className="books:flex books:cursor-pointer books:items-center books:gap-2.5 books:px-3 books:py-2 books:hover:bg-gray-100 books:dark:hover:bg-gray-600"
                                >
                                    <input
                                        type="checkbox"
                                        checked={isSelected}
                                        onChange={() => { }}
                                        className="books:h-4 books:w-4 books:rounded books:border-gray-300 books:text- gray-600 books:focus:ring-gray-500 books:dark:border-gray-500 books:dark:bg-gray-700 books:dark:ring-offset-gray-700 books:dark:focus:ring-gray-600"
                                    />
                                    <span
                                        className={
                                            isSelected
                                                ? 'books:font-medium books:text-gray-900'
                                                : 'books:text-gray-700 books:dark:text-gray-300'
                                        }
                                    >
                                        {option.label}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </div>
    );
}