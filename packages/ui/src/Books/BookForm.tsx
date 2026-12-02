
'use client';
import { useActionState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const initialState: any = {
  message: '',
  errors: {},
  success: false,
};

export default function BookForm({ book, createBook, updateBook }: { book?: any, createBook: any, updateBook: any }) {
  const router = useRouter();

  const chosenAction = book?.id
    ? updateBook.bind(null, book.id)
    : createBook;

  const [state, formAction, isPending] = useActionState(
    chosenAction,
    initialState
  );

  useEffect(() => {
    if (state.success) {
      router.back();
    }
  }, [state.success, router]);

  return (
    <form action={formAction} className="books:space-y-6 books:mt-4" noValidate>
      <div className="books:grid books:gap-4 books:mb-4 books:sm:grid-cols-2">

        <div>
          <label htmlFor="title" className="books:block books:mb-2 books:text-sm books:font-medium books:text-gray-900 books:dark:text-white">
            Title
          </label>

          <input
            type="text"
            name="title"
            id="title"
            defaultValue={book?.title || ''}
            disabled={isPending || book?.id}
            className="books:bg-gray-50 books:border books:border-gray-300 books:text-gray-900 books:text-sm books:rounded-lg books:focus:ring-primary-600 books:focus:border-primary-600 books:block books:w-full books:p-2.5 books:dark:bg-gray-700 books:dark:border-gray-600 books:dark:placeholder-gray-400 books:dark:text-white books:dark:focus:ring-primary-500 books:dark:focus:border-primary-500"
            placeholder="Type book title"
          />

          {state.errors?.title && (
            <p className="books:mt-1 books:text-sm books:text-red-600">
              {state.errors.title[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="author" className="books:block books:mb-2 books:text-sm books:font-medium books:text-gray-900 books:dark:text-white">
            Author
          </label>

          <input
            type="text"
            name="author"
            id="author"
            defaultValue={book?.author || ''}
            disabled={isPending || book?.id}
            className="books:bg-gray-50 books:border books:border-gray-300 books:text-gray-900 books:text-sm books:rounded-lg books:focus:ring-primary-600 books:focus:border-primary-600 books:block books:w-full books:p-2.5 books:dark:bg-gray-700 books:dark:border-gray-600 books:dark:placeholder-gray-400 books:dark:text-white books:dark:focus:ring-primary-500 books:dark:focus:border-primary-500"
            placeholder="Type author name"
          />

          {state.errors?.author && (
            <p className="books:mt-1 books:text-sm books:text-red-600">
              {state.errors.author[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="status" className="books:block books:mb-2 books:text-sm books:font-medium books:text-gray-900 books:dark:text-white">
            Status
          </label>

          <select
            name="status"
            id="status"
            defaultValue={book?.status || 'unread'}
            disabled={isPending}
            className="books:bg-gray-50 books:border books:border-gray-300 books:text-gray-900 books:text-sm books:rounded-lg books:focus:ring-primary-600 books:focus:border-primary-600 books:block books:w-full books:p-2.5 books:dark:bg-gray-700 books:dark:border-gray-600 books:dark:placeholder-gray-400 books:dark:text-white books:dark:focus:ring-primary-500 books:dark:focus:border-primary-500"
          >
            <option value="unread">Not Read</option>
            <option value="read">Read</option>
          </select>

          {state.errors?.status && (
            <p className="books:mt-1 books:text-sm books:text-red-600">
              {state.errors?.status[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="date" className="books:block books:mb-2 books:text-sm books:font-medium books:text-gray-900 books:dark:text-white">
            Publication Date
          </label>

          <input
            type="datetime-local"
            name="date"
            id="date"
            defaultValue={book?.date || ''}
            disabled={isPending || book?.id}
            className="books:bg-gray-50 books:border books:border-gray-300 books:text-gray-900 books:text-sm books:rounded-lg books:focus:ring-primary-600 books:focus:border-primary-600 books:block books:w-full books:p-2.5 books:dark:bg-gray-700 books:dark:border-gray-600 books:dark:placeholder-gray-400 books:dark:text-white books:dark:focus:ring-primary-500 books:dark:focus:border-primary-500"
          />

          {state.errors?.date && (
            <p className="books:mt-1 books:text-sm books:text-red-600">
              {state.errors.date[0]}
            </p>
          )}
        </div>

        <div className="books:sm:col-span-2">
          <label htmlFor="description" className="books:block books:mb-2 books:text-sm books:font-medium books:text-gray-900 books:dark:text-white">
            Description
          </label>

          <textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={book?.description || ''}
            disabled={isPending || book?.id}
            className="books:block books:p-2.5 books:w-full books:text-sm books:text-gray-900 books:bg-gray-50 books:rounded-lg books:border books:border-gray-300 books:focus:ring-primary-500 books:focus:border-primary-500 books:dark:bg-gray-700 books:dark:border-gray-600 books:dark:placeholder-gray-400 books:dark:text-white books:dark:focus:ring-primary-500 books:dark:focus:border-primary-500"
            placeholder="Write book description here"
          />
        </div>
      </div>

      {state.message && (
        <p className={`books:text-sm books:font-medium ${state.success ? 'books:text-green-600' : 'books:text-red-600'
          }`}>
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className={`${isPending ? 'books:opacity-50 books:cursor-not-allowed' : ''
          } books:text-gray-700 books:dark:text-gray-200 books:cursor-pointer books:inline-flex books:items-center books:bg-primary-700 books:hover:bg-primary-800 books:focus:ring-4 books:focus:outline-none books:focus:ring-primary-300 books:font-medium books:rounded-lg books:text-sm books:px-5 books:py-2.5 books:text-center books:dark:bg-primary-600 books:dark:hover:bg-primary-700 books:dark:focus:ring-primary-800`}
      >
        <svg
          className="books:mr-1 books:-ml-1 books:w-6 books:h-6"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
            clipRule="evenodd"
          />
        </svg>

        {isPending
          ? 'Saving...'
          : book
            ? 'Update Book'
            : 'Add new Book'}
      </button>
    </form>
  );
}
