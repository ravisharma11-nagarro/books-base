
"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import MultiSelect from "./MultiselectDropdown";

interface TableProps {
    data: any[] | null;
    pagination: any;
    filters: string[];
    selectedFilters: string[];
    filtersUpdated: (data: string[]) => void;
    onUpdate?: (book: any) => void;
    onDelete?: (book: any) => void;
    onPageChange: (book: any) => void;
    onSearch: (book: any) => void;
}

const Table = ({
    data,
    pagination,
    filters,
    selectedFilters,
    filtersUpdated,
    onPageChange,
    onUpdate,
    onDelete,
    onSearch
}: TableProps) => {
    const [openMenu, setOpenMenu] = useState<number | null>(null);
    const [currentpage, setCurrentpage] = useState(pagination);
    const [query, setQuery] = useState("");
    const deferredQuery = useDeferredValue(query);

    const filterOptions = filters.map((filter) => ({
        label: filter,
        value: filter,
    }));

    const setSelectedFilters = (selected: string[]) => {
        filtersUpdated(selected);
    };

    function formatDate(input: any) {
        if (input === null || input === undefined) return input;

        if (String(input).trim().length <= 4) {
            return input;
        }

        const parsedInput =
            !isNaN(input) && String(input).trim() !== ""
                ? Number(input)
                : input;

        const date = new Date(parsedInput);

        if (isNaN(date.getTime())) {
            return input;
        }

        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = date.getFullYear();

        return `${day}-${month}-${year}`;
    }

    const handleUpdate = (item: any) => {
        setOpenMenu(null);
        onUpdate?.(item);

    };

    const handleDelete = (item: any) => {
        setOpenMenu(null);
        onDelete?.(item);
    };

    useEffect(() => {
        onSearch(deferredQuery);
    }, [deferredQuery]);

    return (
        <>
            <section className="books:bg-gray-50 books:dark:bg-gray-900 books:p-3 books:sm:p-5 books:antialiased books:w-full books:2xl:h-[calc(100vh)]">
                <div className="books:mx-auto books:max-w-7xl books:px-4 books:lg:px-0 books:2xl:max-w-full books:2xl:h-[calc(100vh-60px)]">
                    <div className="books:bg-white books:dark:bg-gray-800 books:relative books:shadow-md books:sm:rounded-lg books:overflow-hidden">
                        <div className="books:flex books:flex-col books:md:flex-row books:items-center books:justify-between books:space-y-3 books:md:space-y-0 books:md:space-x-4 books:p-4">
                            <div className="books:w-full books:md:w-1/2">
                                <form className="books:flex books:items-center">
                                    <label
                                        htmlFor="simple-search"
                                        className="books:sr-only"
                                    >
                                        Search
                                    </label>

                                    <div className="books:relative books:w-full">
                                        <div className="books:absolute books:inset-y-0 books:left-0 books:flex books:items-center books:pl-3 books:pointer-events-none">
                                            <svg
                                                aria-hidden="true"
                                                className="books:w-5 books:h-5 books:text-gray-500 books:dark:text-gray-400"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </div>
                                        <input
                                            type="text"
                                            id="simple-search"
                                            onChange={(e) => setQuery(e.target.value)}
                                            className="books:bg-gray-50 books:border books:border-gray-300 books:text-gray-900 books:text-sm books:rounded-lg books:focus:ring-primary-500 books:focus:border-primary-500 books:block books:w-full books:pl-10 books:p-2 books:dark:bg-gray-700 books:dark:border-gray-600 books:dark:placeholder-gray-400 books:dark:text-white"
                                            placeholder="Search Books..."
                                        />
                                    </div>
                                </form>
                            </div>
                            <div className="books:w-full books:md:w-auto books:flex books:flex-col books:md:flex-row books:space-y-2 books:md:space-y-0 books:items-stretch books:md:items-center books:justify-end books:md:space-x-3 books:flex-shrink-0">
                                <Link
                                    href="?modal=true"
                                    scroll={false}
                                    className="books:flex books:items-center books:justify-center books:dark:text-gray-300 books:text-gray-700 books:bg-primary-700 books:hover:bg-primary-800 books:font-medium books:rounded-lg books:text-sm books:px-4 books:py-2"
                                >
                                    <svg
                                        className="books:h-3.5 books:w-3.5 books:mr-2"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                    Add product
                                </Link>
                                <div className="books:flex books:items-center books:space-x-3 books:w-full books:md:w-auto">
                                    <MultiSelect
                                        options={filterOptions}
                                        selected={selectedFilters || []}
                                        onChange={setSelectedFilters}
                                        placeholder="Filters..."
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="books:overflow-x-auto">
                            <table className="books:w-full books:text-sm books:text-left books:text-gray-500 books:dark:text-gray-400">
                                <thead className="books:text-xs books:text-gray-700 books:uppercase books:bg-gray-50 books:dark:bg-gray-700 books:dark:text-gray-400">
                                    <tr>
                                        <th scope="col" className="books:px-4 books:py-4">
                                            Book name
                                        </th>
                                        <th scope="col" className="books:px-4 books:py-3">
                                            Author
                                        </th>
                                        <th scope="col" className="books:px-4 books:py-3">
                                            Publication Date
                                        </th>
                                        <th scope="col" className="books:px-4 books:py-3">
                                            Description
                                        </th>
                                        <th scope="col" className="books:px-4 books:py-3">
                                            Status
                                        </th>
                                        <th scope="col" className="books:px-4 books:py-3">
                                            <span className="books:sr-only">
                                                Actions
                                            </span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data && data.length > 0 ? (
                                        data.map((item, index) => (
                                            <tr
                                                key={item.id ?? index}
                                                className="books:border-b books:dark:border-gray-700"
                                            >
                                                <td className="books:px-4 books:py-3">
                                                    {item.title}
                                                </td>
                                                <td className="books:px-4 books:py-3">
                                                    {item.author}
                                                </td>
                                                <td className="books:px-4 books:py-3">
                                                    {formatDate(item.date)}
                                                </td>
                                                <td className="books:px-4 books:py-3 books:max-w-48 books:truncate">
                                                    {item.description}
                                                </td>
                                                <td className="books:px-4 books:py-3 books:capitalize">
                                                    {item.status || "Not Read"}
                                                </td>
                                                <td className="books:px-4 books:py-3 books:text-right">
                                                    <div className="books:relative books:inline-flex">
                                                        <button
                                                            type="button"
                                                            aria-label="Book actions"
                                                            aria-expanded={openMenu === index}
                                                            onClick={() =>
                                                                setOpenMenu(
                                                                    openMenu === index
                                                                        ? null
                                                                        : index
                                                                )
                                                            }
                                                            className="books:inline-flex books:items-center books:justify-center books:p-1.5 books:text-sm books:text-gray-500 books:rounded-lg books:hover:bg-gray-100 books:dark:text-gray-400 books:dark:hover:bg-gray-700 books:focus:outline-none"
                                                        >
                                                            <svg
                                                                className="books:w-5 books:h-5"
                                                                fill="currentColor"
                                                                viewBox="0 0 20 20"
                                                                aria-hidden="true"
                                                            >
                                                                <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM18 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                                            </svg>
                                                        </button>

                                                        {openMenu === index && (
                                                            <>
                                                                <button
                                                                    type="button"
                                                                    aria-label="Close actions menu"
                                                                    className="books:fixed books:inset-0 books:z-20 books:cursor-default"
                                                                    onClick={() => setOpenMenu(null)}
                                                                />

                                                                <div className="books:absolute books:right-8 books:top-0 books:z-30 books:w-36 books:rounded-lg books:border books:border-gray-200 books:bg-white books:py-1 books:shadow-lg books:dark:border-gray-600 books:dark:bg-gray-700 books:text-left">

                                                                    <button
                                                                        type="button"
                                                                        onClick={() => handleUpdate(item)}
                                                                        className="books:flex books:w-full books:items-center books:gap-2 books:px-4 books:py-2.5 books:text-sm books:text-gray-700 books:hover:bg-gray-100 books:dark:text-gray-200 books:dark:hover:bg-gray-600"
                                                                    >
                                                                        <svg
                                                                            className="books:h-4 books:w-4"
                                                                            fill="none"
                                                                            stroke="currentColor"
                                                                            viewBox="0 0 24 24"
                                                                        >
                                                                            <path
                                                                                strokeLinecap="round"
                                                                                strokeLinejoin="round"
                                                                                strokeWidth="2"
                                                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
                                                                            />
                                                                        </svg>
                                                                        Update
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => handleDelete(item)}
                                                                        className="books:flex books:w-full books:items-center books:gap-2 books:px-4 books:py-2.5 books:text-sm books:text-red-600 books:hover:bg-red-50 books:dark:hover:bg-gray-600"
                                                                    >
                                                                        <svg
                                                                            className="books:h-4 books:w-4"
                                                                            fill="none"
                                                                            stroke="currentColor"
                                                                            viewBox="0 0 24 24"
                                                                        >
                                                                            <path
                                                                                strokeLinecap="round"
                                                                                strokeLinejoin="round"
                                                                                strokeWidth="2"
                                                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3M4 7h16"
                                                                            />
                                                                        </svg>
                                                                        Delete
                                                                    </button>
                                                                </div>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="books:px-4 books:py-8 books:text-center books:text-gray-500"
                                            >
                                                No books found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <nav
                            className="books:flex books:flex-col books:md:flex-row books:justify-between books:items-start books:md:items-center books:space-y-3 books:md:space-y-0 books:p-4"
                            aria-label="Table navigation"
                        >
                            <span className="books:text-sm books:font-normal books:text-gray-500 books:dark:text-gray-400">
                                Showing{" "}
                                <span className="books:font-semibold books:text-gray-900 books:dark:text-white">
                                    {Math.max(
                                        1,
                                        (pagination.page - 1) * pagination.limit + 1
                                    )}{" "}
                                    -{" "}
                                    {Math.min(
                                        pagination.page * pagination.limit,
                                        pagination.total
                                    )}
                                </span>
                                {" "}of{" "}
                                <span className="books:font-semibold books:text-gray-900 books:dark:text-white">
                                    {pagination.total}
                                </span>
                            </span>

                            {
                                pagination?.total > pagination.limit ?
                                    <Pagination
                                        pagination={currentpage}
                                        onPageChange={(newPage: any) => {
                                            setCurrentpage((prev: any) => ({ ...prev, page: newPage }))
                                            onPageChange(newPage);
                                        }} siblingCount={0} />
                                    : null
                            }
                        </nav>

                    </div>
                </div>
            </section>
        </>
    );
};

const getPageNumbers = ({ currentPage, totalPages, siblingCount = 1 }: { currentPage: number, totalPages: number, siblingCount: number }) => {
    const ELLIPSIS = "...";

    const totalNumbers = siblingCount * 2 + 5;
    if (totalPages <= totalNumbers) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const leftSibling = Math.max(currentPage - siblingCount, 1);
    const rightSibling = Math.min(currentPage + siblingCount, totalPages);

    const showLeftEllipsis = leftSibling > 2;
    const showRightEllipsis = rightSibling < totalPages - 1;

    if (!showLeftEllipsis && showRightEllipsis) {
        const leftCount = 3 + 2 * siblingCount;
        const leftRange = Array.from({ length: leftCount }, (_, i) => i + 1);
        return [...leftRange, ELLIPSIS, totalPages];
    }

    if (showLeftEllipsis && !showRightEllipsis) {
        const rightCount = 3 + 2 * siblingCount;
        const start = totalPages - rightCount + 1;
        const rightRange = Array.from({ length: rightCount }, (_, i) => start + i);
        return [1, ELLIPSIS, ...rightRange];
    }

    const middleRange = Array.from(
        { length: rightSibling - leftSibling + 1 },
        (_, i) => leftSibling + i
    );
    return [1, ELLIPSIS, ...middleRange, ELLIPSIS, totalPages];
}

const Pagination = ({ pagination, onPageChange, siblingCount = 1 }: { pagination: any, onPageChange: any, siblingCount: number }) => {

    const ELLIPSIS = "...";

    const { page: currentPage, totalPages } = pagination;

    const pages = useMemo(
        () => getPageNumbers({ currentPage, totalPages, siblingCount }),
        [currentPage, totalPages, siblingCount]
    );

    if (!totalPages || totalPages <= 1) return null;

    const baseItemClass =
        "books:flex books:items-center books:justify-center books:text-sm books:py-2 books:px-3 books:border books:transition-colors";
    const defaultItemClass = `${baseItemClass} books:text-gray-500 books:bg-white books:border-gray-300 books:hover:bg-gray-100 books:hover:text-gray-700 books:dark:bg-gray-800 books:dark:border-gray-700 books:dark:text-gray-400 books:dark:hover:bg-gray-700 books:dark:hover:text-white`;
    const activeItemClass = `${baseItemClass} books:z-10 books:text-primary-600 books:bg-primary-50 books:border-primary-300 books:hover:bg-primary-100 books:hover:text-primary-700 books:dark:border-gray-700 books:dark:bg-gray-700 books:dark:text-white`;

    return (
        <nav aria-label="Pagination">
            <ul className="books:inline-flex books:items-stretch books:-space-x-px">
                <li>
                    <button
                        type="button"
                        disabled={currentPage <= 1}
                        onClick={() => onPageChange(currentPage - 1)}
                        className="books:flex books:items-center books:justify-center books:h-full books:py-1.5 books:px-3 books:ml-0 books:text-gray-500 books:bg-white books:rounded-l-lg books:border books:border-gray-300 books:hover:bg-gray-100 books:hover:text-gray-700 books:disabled:opacity-50 books:disabled:pointer-events-none books:dark:bg-gray-800 books:dark:border-gray-700 books:dark:text-gray-400 books:dark:hover:bg-gray-700 books:dark:hover:text-white"
                    >
                        <span className="books:sr-only">Previous</span>
                        <svg className="books:w-5 books:h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                fillRule="evenodd"
                                d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>
                </li>
                {pages.map((item, index) => {
                    if (item === ELLIPSIS) {
                        return (
                            <li key={`ellipsis-${index}`}>
                                <span
                                    aria-hidden="true"
                                    className={`${baseItemClass} books:text-gray-500 books:bg-white books:border-gray-300 books:dark:bg-gray-800 books:dark:border-gray-700 books:dark:text-gray-400`}
                                >
                                    {ELLIPSIS}
                                </span>
                            </li>
                        );
                    }

                    const isActive = item === currentPage;

                    return (
                        <li key={item}>
                            <button
                                type="button"
                                onClick={() => onPageChange(item)}
                                aria-current={isActive ? "page" : undefined}
                                className={isActive ? activeItemClass : defaultItemClass}
                            >
                                {item}
                            </button>
                        </li>
                    );
                })}

                <li>
                    <button
                        type="button"
                        disabled={currentPage >= totalPages}
                        onClick={() => onPageChange(currentPage + 1)}
                        className="books:flex books:items-center books:justify-center books:h-full books:py-1.5 books:px-3 books:text-gray-500 books:bg-white books:rounded-r-lg books:border books:border-gray-300 books:hover:bg-gray-100 books:hover:text-gray-700 books:disabled:opacity-50 books:disabled:pointer-events-none books:dark:bg-gray-800 books:dark:border-gray-700 books:dark:text-gray-400 books:dark:hover:bg-gray-700 books:dark:hover:text-white"
                    >
                        <span className="books:sr-only">Next</span>
                        <svg className="books:w-5 books:h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                fillRule="evenodd"
                                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>
                </li>
            </ul>
        </nav>
    );
}

export default Table;
