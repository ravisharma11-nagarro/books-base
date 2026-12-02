export default function Loading() {
  const rows = Array.from({ length: 8 });

  return (
    <section
      aria-busy="true"
      aria-label="Loading books"
      className="flex flex-col min-h-screen w-full p-6 space-y-5"
    >
      {/* Top Toolbar: Search, Filter & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-40 rounded-md bg-gray-200 dark:bg-gray-800 animate-pulse" />
          <div className="h-4 w-64 rounded-md bg-gray-100 dark:bg-gray-800/60 animate-pulse" />
        </div>

        <div className="flex items-center gap-3">
          <div className="h-10 w-44 rounded-lg bg-gray-200 dark:bg-gray-800 animate-pulse" />
          <div className="h-10 w-32 rounded-lg bg-gray-200 dark:bg-gray-800 animate-pulse" />
        </div>
      </div>

      {/* Responsive Table Container */}
      <div className="w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-xs">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-900/50">
              <th className="py-3.5 px-4 w-2/5">
                <div className="h-4 w-24 rounded bg-gray-300 dark:bg-gray-700 animate-pulse" />
              </th>
              <th className="py-3.5 px-4 w-1/4">
                <div className="h-4 w-20 rounded bg-gray-300 dark:bg-gray-700 animate-pulse" />
              </th>
              <th className="py-3.5 px-4 w-1/5">
                <div className="h-4 w-16 rounded bg-gray-300 dark:bg-gray-700 animate-pulse" />
              </th>
              <th className="py-3.5 px-4 text-right">
                <div className="h-4 w-14 rounded bg-gray-300 dark:bg-gray-700 animate-pulse ml-auto" />
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800/80">
            {rows.map((_, idx) => (
              <tr key={idx} className="hover:bg-transparent">
                {/* Book Title + Subtitle/ISBN */}
                <td className="py-4 px-4">
                  <div className="space-y-2">
                    <div
                      className="h-4 rounded bg-gray-200 dark:bg-gray-800 animate-pulse"
                      style={{
                        width: `${65 + ((idx * 13) % 25)}%`,
                        animationDelay: `${idx * 75}ms`,
                      }}
                    />
                    <div
                      className="h-3 w-28 rounded bg-gray-100 dark:bg-gray-800/60 animate-pulse"
                      style={{ animationDelay: `${idx * 75}ms` }}
                    />
                  </div>
                </td>

                {/* Author */}
                <td className="py-4 px-4">
                  <div
                    className="h-4 rounded bg-gray-200 dark:bg-gray-800 animate-pulse"
                    style={{
                      width: `${55 + ((idx * 17) % 30)}%`,
                      animationDelay: `${idx * 75}ms`,
                    }}
                  />
                </td>

                {/* Status / Genre Badge */}
                <td className="py-4 px-4">
                  <div
                    className="h-6 w-20 rounded-full bg-gray-200 dark:bg-gray-800 animate-pulse"
                    style={{ animationDelay: `${idx * 75}ms` }}
                  />
                </td>

                {/* Edit / Delete Action Buttons */}
                <td className="py-4 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <div
                      className="h-8 w-8 rounded-md bg-gray-200 dark:bg-gray-800 animate-pulse"
                      style={{ animationDelay: `${idx * 75}ms` }}
                    />
                    <div
                      className="h-8 w-8 rounded-md bg-gray-200 dark:bg-gray-800 animate-pulse"
                      style={{ animationDelay: `${idx * 75}ms` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer / Pagination Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
        <div className="h-4 w-40 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
        <div className="flex items-center gap-2">
          <div className="h-9 w-24 rounded-lg bg-gray-200 dark:bg-gray-800 animate-pulse" />
          <div className="h-9 w-9 rounded-lg bg-gray-200 dark:bg-gray-800 animate-pulse" />
          <div className="h-9 w-9 rounded-lg bg-gray-200 dark:bg-gray-800 animate-pulse" />
          <div className="h-9 w-24 rounded-lg bg-gray-200 dark:bg-gray-800 animate-pulse" />
        </div>
      </div>

      <span className="sr-only">Loading book list...</span>
    </section>
  );
}
