
const Header = ({ children }: { children: React.ReactNode }) => {
    return (
        <header className="books:sticky books:inset-0 books:z-50 border-b books:border-gray-200 books:dark:border-gray-700">
            <nav className="books:bg-white books:border-gray-200 books:px-4 books:lg:px-6 books:py-2.5 books:dark:bg-gray-800">
                <div className="books:flex books:flex-wrap books:justify-between books:items-center books:mx-auto books:max-w-7xl">
                    <a href="https://flowbite.com" className="books:flex books:items-center">
                        <img src="https://flowbite.com/docs/images/logo.svg" className="books:mr-3 books:h-6 books:sm:h-9" alt="Books Logo" />
                        <span className="books:self-center books:text-xl books:font-semibold books:whitespace-nowrap books:dark:text-white">Books</span>
                    </a>
                    <div className="books:flex books:items-center books:lg:order-2">
                        <a href="#" className="books:text-gray-800 books:dark:text-white books:hover:bg-gray-50 books:focus:ring-4 books:focus:ring-gray-300 books:font-medium books:rounded-lg books:text-sm books:px-4 books:lg:px-5 books:py-2 books:lg:py-2.5 books:mr-2 books:dark:hover:bg-gray-700 books:focus:outline-none books:dark:focus:ring-gray-800">Log in</a>
                        <a href="/docs" className="books:text-white books:bg-gray-700 books:hover:bg-primary-800 books:focus:ring-4 books:focus:ring-primary-300 books:font-medium books:rounded-lg books:text-sm books:px-4 books:lg:px-5 books:py-2 books:lg:py-2.5 books:mr-2 books:dark:bg-primary-600 books:dark:hover:bg-primary-700 books:focus:outline-none books:dark:focus:ring-primary-800">Get started</a>
                        <button data-collapse-toggle="mobile-menu-2" type="button" className="books:inline-flex books:items-center books:p-2 books:ml-1 books:text-sm books:text-gray-500 books:rounded-lg books:lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="mobile-menu-2" aria-expanded="false">
                            <span className="books:sr-only">Open main menu</span>
                            <svg className="books:w-6 books:h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
                            <svg className="books:hidden books:w-6 books:h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                        </button>
                    </div>
                    <div className="books:hidden books:justify-between books:items-center books:w-full books:lg:flex books:lg:w-auto books:lg:order-1" id="mobile-menu-2">
                        {children}
                    </div>
                </div>
            </nav >
        </header >
    )
}

export default Header