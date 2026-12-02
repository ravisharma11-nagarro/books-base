import { CodeBlock } from "./CodeBlock";

const navigation = [
  {
    title: "Overview",
    links: [
      { title: "Introduction", href: "#introduction" },
      { title: "Base URL & Architecture", href: "#base-url" },
      { title: "Endpoints Summary", href: "#endpoints-summary" },
    ],
  },
  {
    title: "Books Endpoints",
    links: [
      { title: "POST / — Create Book", href: "#create-book" },
      { title: "GET / — List Books", href: "#list-books" },
      { title: "GET /authors — All Authors", href: "#get-authors" },
      { title: "GET /:id — Get Book by ID", href: "#get-book-by-id" },
      { title: "PATCH /:id — Update Book", href: "#update-book" },
      { title: "DELETE /:id — Delete Book", href: "#delete-book" },
    ],
  },
];

const endpoints = [
  { method: "POST", path: "/api/v1/books", handler: "create", desc: "Create a new book entry" },
  { method: "GET", path: "/api/v1/books", handler: "findAll", desc: "Retrieve paginated and filtered books" },
  { method: "GET", path: "/api/v1/books/authors", handler: "getAllAuthors", desc: "Get all unique authors" },
  { method: "GET", path: "/api/v1/books/:id", handler: "findById", desc: "Retrieve a single book by ID" },
  { method: "PATCH", path: "/api/v1/books/:id", handler: "update", desc: "Partially update an existing book" },
  { method: "DELETE", path: "/api/v1/books/:id", handler: "delete", desc: "Remove a book by ID" },
];

const methodColors: Record<string, string> = {
  GET: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800",
  POST: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-400 dark:border-blue-800",
  PATCH: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-800",
  DELETE: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-400 dark:border-rose-800",
};

function MethodBadge({ method }: { method: string }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold border ${methodColors[method]}`}
    >
      {method}
    </span>
  );
}

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-bold text-lg tracking-tight">Books API Docs</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
              v1
            </span>
          </div>
          <a
            href="/books"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            Open Web App &rarr;
          </a>
        </div>
      </header>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row gap-10 py-10">
        {/* Left Sidebar */}
        <aside className="w-full md:w-64 shrink-0">
          <nav className="sticky top-24 space-y-8">
            {navigation.map((group) => (
              <div key={group.title} className="space-y-3">
                <h5 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  {group.title}
                </h5>
                <ul className="space-y-2 border-l border-gray-200 dark:border-gray-800">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="block pl-4 -ml-px border-l border-transparent hover:border-indigo-600 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                      >
                        {link.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        {/* Documentation Content */}
        <main className="flex-1 min-w-0 max-w-3xl space-y-14">
          {/* Introduction */}
          <section id="introduction" className="scroll-mt-24 space-y-4">
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              API Reference
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Books Service API
            </h1>
            <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              REST API powered by Express (<code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">apis/books</code>) backed by a JSON data store. Consumed by <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">apps/web</code> via Next.js Server Actions.
            </p>
          </section>

          {/* Base URL */}
          <section id="base-url" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Base URL</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              All routes are mounted under the <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">/api/v1/books</code> prefix:
            </p>
            <CodeBlock language="text" code="http://localhost:4000/api/v1/books" />
          </section>

          {/* Endpoints Overview Table */}
          <section id="endpoints-summary" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Endpoints Summary</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                  <tr>
                    <th className="py-3 px-4 font-medium">Method</th>
                    <th className="py-3 px-4 font-medium">Endpoint</th>
                    <th className="py-3 px-4 font-medium">Controller</th>
                    <th className="py-3 px-4 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  {endpoints.map((ep) => (
                    <tr key={`${ep.method}-${ep.path}`}>
                      <td className="py-3 px-4">
                        <MethodBadge method={ep.method} />
                      </td>
                      <td className="py-3 px-4 font-mono text-xs">{ep.path}</td>
                      <td className="py-3 px-4 font-mono text-xs text-indigo-600 dark:text-indigo-400">
                        {ep.handler}()
                      </td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{ep.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <hr className="border-gray-200 dark:border-gray-800" />

          {/* 1. POST / */}
          <section id="create-book" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <MethodBadge method="POST" />
              <h2 className="text-xl font-semibold font-mono">/api/v1/books</h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Creates a new book record in the JSON file via <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">booksController.create</code>.
            </p>
            <CodeBlock
              language="bash"
              code={`curl -X POST http://localhost:4000/api/v1/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Refactoring",
    "author": "Martin Fowler",
    "year": 2018
  }'`}
            />
          </section>

          {/* 2. GET / */}
          <section id="list-books" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <MethodBadge method="GET" />
              <h2 className="text-xl font-semibold font-mono">/api/v1/books</h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Returns a paginated list of books via <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">booksController.findAll</code>. Supports filtering by comma-separated <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">authors</code> and <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">page</code>.
            </p>
            <CodeBlock
              language="bash"
              code={`curl "http://localhost:4000/api/v1/books?authors=Robert%20C.%20Martin&page=1"`}
            />
          </section>

          {/* 3. GET /authors */}
          <section id="get-authors" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <MethodBadge method="GET" />
              <h2 className="text-xl font-semibold font-mono">/api/v1/books/authors</h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Returns all unique author names via <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">booksController.getAllAuthors</code>.
            </p>
            <CodeBlock
              language="bash"
              code={`curl http://localhost:4000/api/v1/books/authors`}
            />
          </section>

          {/* 4. GET /:id */}
          <section id="get-book-by-id" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <MethodBadge method="GET" />
              <h2 className="text-xl font-semibold font-mono">/api/v1/books/:id</h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Fetches a single book by its unique ID via <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">booksController.findById</code>.
            </p>
            <CodeBlock
              language="bash"
              code={`curl http://localhost:4000/api/v1/books/1`}
            />
          </section>

          {/* 5. PATCH /:id */}
          <section id="update-book" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <MethodBadge method="PATCH" />
              <h2 className="text-xl font-semibold font-mono">/api/v1/books/:id</h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Partially updates fields on an existing book via <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">booksController.update</code>.
            </p>
            <CodeBlock
              language="bash"
              code={`curl -X PATCH http://localhost:4000/api/v1/books/1 \
  -H "Content-Type: application/json" \
  -d '{ "title": "Clean Code (2nd Edition)" }'`}
            />
          </section>

          {/* 6. DELETE /:id */}
          <section id="delete-book" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <MethodBadge method="DELETE" />
              <h2 className="text-xl font-semibold font-mono">/api/v1/books/:id</h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Deletes a book record from the JSON file via <code className="text-xs px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800">booksController.delete</code>.
            </p>
            <CodeBlock
              language="bash"
              code={`curl -X DELETE http://localhost:4000/api/v1/books/1`}
            />
          </section>
        </main>
      </div>
    </div>
  );
}
