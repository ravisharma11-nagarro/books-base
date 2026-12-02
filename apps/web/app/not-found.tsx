import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen w-full px-6 text-center bg-white dark:bg-gray-950">
      <div className="max-w-md space-y-6">
        {/* 404 Badge */}
        <p className="text-sm font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">
          404 Error
        </p>

        {/* Heading & Description */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Page not found
          </h1>
          <p className="text-base text-gray-600 dark:text-gray-400">
            Sorry, we couldn&apos;t find the page or book you&apos;re looking for. It may have been moved or deleted.
          </p>
        </div>

        {/* Navigation Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 rounded-lg transition-colors"
          >
            Go back home
          </Link>

          <Link
            href="/books"
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            Browse books
          </Link>
        </div>
      </div>
    </section>
  );
}
