import BookList from "@repo/ui/Books/BookList";
import { createBook, deleteBook, getAuthors, getBooks, updateBook } from "./actions/books";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  const selectedPage = params?.page;
  const search = params?.search;
  const authors = params?.authors
    ? Array.isArray(params.authors)
      ? params.authors
      : params.authors.split(",")
    : [];

  const [{ data: books, total, page, totalPages, limit, success }, { data: authorsList }] =
    await Promise.all([
      getBooks({ authors, search, page: Number(selectedPage) || 1 }),
      getAuthors(),
    ]);

  return (
    <section className="flex flex-col min-h-screen w-full">
      <BookList
        data={books}
        pagination={{ total, page, totalPages, limit }}
        authors={authorsList || []}
        createBook={createBook}
        deleteBook={deleteBook}
        updateBook={updateBook}
/>
    </section>
  );
}
