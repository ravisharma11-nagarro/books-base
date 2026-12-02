export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading documentation"
      className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100"
    >
      {/* Top Navbar Skeleton */}
      <header className="sticky top-0 z-30 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-6 w-36 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
            <div className="h-5 w-8 rounded-full bg-gray-200 dark:bg-gray-800 animate-pulse" />
          </div>
          <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
        </div>
      </header>

      {/* Main Documentation Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row gap-10 py-10">
        {/* Left Sidebar Navigation Skeleton */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="sticky top-24 space-y-8">
            <div className="space-y-3">
              <div className="h-3.5 w-20 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
              <div className="space-y-2.5 pl-4 border-l border-gray-200 dark:border-gray-800">
                <div className="h-4 w-28 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
                <div className="h-4 w-36 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
                <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
              </div>
            </div>

            <div className="space-y-3">
              <div className="h-3.5 w-32 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
              <div className="space-y-2.5 pl-4 border-l border-gray-200 dark:border-gray-800">
                <div className="h-4 w-40 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
                <div className="h-4 w-36 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
                <div className="h-4 w-44 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
                <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
              </div>
            </div>
          </div>
        </aside>

        {/* Center Article / Documentation Content Skeleton */}
        <main className="flex-1 min-w-0 max-w-3xl space-y-12">
          {/* Page Title & Intro Paragraphs */}
          <section className="space-y-4">
            <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
            <div className="h-9 w-64 rounded-md bg-gray-200 dark:bg-gray-800 animate-pulse" />
            <div className="space-y-2.5 pt-2">
              <div className="h-4 w-full rounded bg-gray-100 dark:bg-gray-800/70 animate-pulse" />
              <div className="h-4 w-11/12 rounded bg-gray-100 dark:bg-gray-800/70 animate-pulse" />
              <div className="h-4 w-3/4 rounded bg-gray-100 dark:bg-gray-800/70 animate-pulse" />
            </div>
          </section>

          {/* Info Callout Box Skeleton */}
          <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-900/40 space-y-2">
            <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
            <div className="h-3.5 w-5/6 rounded bg-gray-100 dark:bg-gray-800/70 animate-pulse" />
          </div>

          <hr className="border-gray-200 dark:border-gray-800" />

          {/* Section 1: Endpoint Heading + Description + Code Block */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-6 w-14 rounded-md bg-gray-200 dark:bg-gray-800 animate-pulse" />
              <div className="h-6 w-44 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-full rounded bg-gray-100 dark:bg-gray-800/70 animate-pulse" />
              <div className="h-4 w-2/3 rounded bg-gray-100 dark:bg-gray-800/70 animate-pulse" />
            </div>
            {/* Code Snippet Box Skeleton */}
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="h-9 px-4 bg-gray-100 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <div className="h-3 w-12 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
                <div className="h-5 w-12 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
              </div>
              <div className="p-4 space-y-2.5 bg-gray-50/40 dark:bg-gray-950">
                <div className="h-3.5 w-3/4 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
                <div className="h-3.5 w-1/2 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
                <div className="h-3.5 w-2/3 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
              </div>
            </div>
          </section>

          {/* Section 2: Endpoint Heading + Description + Code Block */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-6 w-14 rounded-md bg-gray-200 dark:bg-gray-800 animate-pulse" />
              <div className="h-6 w-52 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-5/6 rounded bg-gray-100 dark:bg-gray-800/70 animate-pulse" />
              <div className="h-4 w-1/2 rounded bg-gray-100 dark:bg-gray-800/70 animate-pulse" />
            </div>
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <div className="h-9 px-4 bg-gray-100 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <div className="h-3 w-12 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
                <div className="h-5 w-12 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
              </div>
              <div className="p-4 space-y-2.5 bg-gray-50/40 dark:bg-gray-950">
                <div className="h-3.5 w-2/3 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
                <div className="h-3.5 w-1/3 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
              </div>
            </div>
          </section>
        </main>
      </div>

      <span className="sr-only">Loading documentation...</span>
    </div>
  );
}
