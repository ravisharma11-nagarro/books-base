import Link from "next/link";

export default function ContactPage() {
  const profile = {
    name: "Ravi Sharma",
    email: "ravi.sharma11@nagarro.com",
    description:
      "Full-stack developer building modern web applications with Next.js, TypeScript, and Node.js. Feel free to reach out via email anytime.",
  };

  return (
    <section className="flex flex-col items-center justify-start pt-6 w-full px-6 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <div className="w-full max-w-7xl min-h-[80vh] rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/40 p-8 shadow-xs space-y-6">
        {/* Name & Short Description */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">{profile.name}</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {profile.description}
          </p>
        </div>

        {/* Email */}
        <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
            Email
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            {profile.email}
          </a>
        </div>

        {/* Back Link */}
        <div className="pt-2">
          <Link
            href="/"
            className="text-xs font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
