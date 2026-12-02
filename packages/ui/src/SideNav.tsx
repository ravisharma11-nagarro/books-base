import Link from "next/link"

const SideNav = () => {
    return (
        <>
            <aside id="default-sidebar" className="books:sticky books:top-15 books:left-0 books:z-40 books:min-w-64 books:h-[calc(100dvh-60px)] books:transition-transform books:-translate-x-full books:sm:translate-x-0" aria-label="Sidenav">
                <div className="books:overflow-y-auto books:py-10 books:px-3 books:h-full books:bg-white books:border-r books:border-gray-200 books:dark:bg-gray-800 books:dark:border-gray-700">
                    <ul className="books:space-y-2">
                        <li>
                            <Link href="/" className="books:flex books:items-center books:p-2 books:text-base books:font-normal books:text-gray-900 books:rounded-lg books:dark:text-white books:hover:bg-gray-100 books:dark:hover:bg-gray-700 books:group">
                                <svg aria-hidden="true" className="books:w-6 books:h-6 books:text-gray-400 books:transition books:duration-75 books:dark:text-gray-400 books:group-hover:text-gray-900 books:dark:group-hover:text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z"></path><path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z"></path></svg>
                                <span className="books:ml-3">Books</span>
                            </Link>
                        </li>
                    </ul>
                    <ul className="books:pt-5 books:mt-5 books:space-y-2 books:border-t books:border-gray-200 books:dark:border-gray-700">
                        <li>
                            <a href="/docs" className="books:flex books:items-center books:p-2 books:text-base books:font-normal books:text-gray-900 books:rounded-lg books:transition books:duration-75 books:hover:bg-gray-100 books:dark:hover:bg-gray-700 books:dark:text-white books:group">
                                <svg aria-hidden="true" className="books:shrink-0 books:w-6 books:h-6 books:text-gray-400 books:transition books:duration-75 books:dark:text-gray-400 books:group-hover:text-gray-900 books:dark:group-hover:text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1  0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"></path></svg>
                                <span className="books:ml-3">Docs</span>
                            </a>
                        </li>
                        <li>
                            <Link href="/help" className="books:flex books:items-center books:p-2 books:text-base books:font-normal books:text-gray-900 books:rounded-lg books:transition books:duration-75 books:hover:bg-gray-100 books:dark:hover:bg-gray-700 books:dark:text-white books:group">
                                <svg aria-hidden="true" className="books:shrink-0 books:w-6 books:h-6 books:text-gray-400 books:transition books:duration-75 books:dark:text-gray-400 books:group-hover:text-gray-900 books:dark:group-hover:text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-2 0c0 .993-.241 1.929-.668 2.754l-1.524-1.525a3.997 3.997 0 00.078-2.183l1.562-1.562C15.802 8.249 16 9.1 16 10zm-5.165 3.913l1.58 1.58A5.98 5.98 0 0110 16a5.976 5.976 0 01-2.516-.552l1.562-1.562a4.006 4.006 0 001.789.027zm-4.677-2.796a4.002 4.002 0 01-.041-2.08l-.08.08-1.53-1.533A5.98 5.98 0 004 10c0 .954.223 1.856.619 2.657l1.54-1.54zm1.088-6.45A5.974 5.974 0 0110 4c.954 0 1.856.223 2.657.619l-1.54 1.54a4.002 4.002 0 00-2.346.033L7.246 4.668zM12 10a2 2 0 11-4 0 2 2 0 014 0z" clipRule="evenodd"></path></svg>
                                <span className="books:ml-3">Help</span>
                            </Link>
                        </li>
                    </ul>
                </div>
                <div className="books:hidden books:absolute books:bottom-0 books:right-0 books:justify-center books:p-4 books:space-x-4 books:w-full books:lg:flex books:bg-white books:dark:bg-gray-800 books:z-20 books:border-r books:border-gray-200 books:dark:border-gray-700">
                    <a href="#" className="books:inline-flex books:justify-center books:p-2 books:text-gray-500 books:rounded books:cursor-pointer books:dark:text-gray-400 books:hover:text-gray-900 books:dark:hover:text-white books:hover:bg-gray-100 books:dark:hover:bg-gray-600">
                        <svg aria-hidden="true" className="books:w-6 books:h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M5 4a1 1 0 00-2 0v7.268a2 2 0 000 3.464V16a1 1 0 102 0v-1.268a2 2 0 000-3.464V4zM11 4a1 1 0 10-2 0v1.268a2 2 0 000 3.464V16a1 1 0 102 0V8.732a2 2 0 000-3.464V4zM16 3a1 1 0 011 1v7.268a2 2 0 010 3.464V16a1 1 0 11-2 0v-1.268a2 2 0 010-3.464V4a1 1 0 011-1z"></path></svg>
                    </a>
                    <a href="#" data-tooltip-target="tooltip-settings" className="books:inline-flex books:justify-center books:p-2 books:text-gray-500 books:rounded books:cursor-pointer books:dark:text-gray-400 books:dark:hover:text-white books:hover:text-gray-900 books:hover:bg-gray-100 books:dark:hover:bg-gray-600">
                        <svg aria-hidden="true" className="books:w-6 books:h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"></path></svg>
                    </a>
                    <div id="tooltip-settings" role="tooltip" className="books:inline-block books:absolute books:invisible books:z-10 books:py-2 books:px-3 books:text-sm books:font-medium books:text-white books:bg-gray-900 books:rounded-lg books:shadow-sm books:opacity-0 books:transition-opacity books:duration-300 books:tooltip">
                        Settings page
                        <div className="books:tooltip-arrow" data-popper-arrow></div>
                    </div>
                </div>
            </aside>
        </>
    )
}

export default SideNav