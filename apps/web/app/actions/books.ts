'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const API_URL = process.env.BOOKS_API_URL || 'http://localhost:5000/api/v1/books';

const booksSchema = z.object({
  id: z.string().optional(),
  title: z
    .string()
    .trim()
    .min(1, 'Please enter a book title.')
    .max(100, 'Book title must be 100 characters or fewer.'),
  author: z
    .string()
    .trim()
    .min(1, 'Please enter the author’s name.')
    .max(100, 'Author name must be 100 characters or fewer.'),
  description: z
    .string()
    .trim()
    .max(5000, 'Description cannot exceed 5,000 characters.')
    .optional(),
  status: z.enum(['read', 'unread'], {
    error: 'Please select a valid reading status.',
  }),
  date: z
    .string()
    .optional()
    .refine(
      (value) => !value || !isNaN(new Date(value).getTime()),
      'Please enter a valid publication date.'
    ),
});

const updateBookSchema = booksSchema
  .pick({ status: true })
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    'Please update at least one field before saving.'
  );

export type BookState = {
  errors?: {
    title?: string[];
    author?: string[];
    description?: string[];
    status?: string[];
    date?: string[];
  };
  message: string;
  success: boolean;
};

export type Book = {
  id: string;
  title: string;
  author: string;
  description?: string;
  status: 'read' | 'unread';
  date?: string;
};

export type GetBooksParams = {
  authors?: string[];
  search?: string;
  page?: number;
  limit?: number;
};

export type PaginatedBooksResponse = {
  data: Book[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  success: boolean
};

async function getSafeErrorMessage(response: Response, fallbackMessage: string): Promise<string> {
  if (response.status === 404) {
    return 'The requested book could not be found.';
  }
  if (response.status >= 500) {
    return 'A server error occurred. Please try again later.';
  }

  try {
    const data = await response.json();
    if (typeof data?.message === 'string' && data.message.trim()) {
      return data.message;
    }
  } catch {
  }

  return fallbackMessage;
}

export async function createBook(
  prevState: BookState,
  formData: FormData
): Promise<BookState> {
  const rawData = {
    title: formData.get('title')?.toString() || '',
    author: formData.get('author')?.toString() || '',
    description: formData.get('description')?.toString() || undefined,
    status: formData.get('status')?.toString() || 'unread',
    date: formData.get('date')?.toString() || undefined,
  };

  const validatedFields = booksSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      message: 'Please correct the highlighted fields and try again.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(validatedFields.data),
      cache: 'no-store',
    });

    if (!response.ok) {
      const errorMessage = await getSafeErrorMessage(
        response,
        'Could not save the book. Please review your details and try again.'
      );
      console.error(`[createBook] API responded with ${response.status}`);
      return {
        message: errorMessage,
        errors: {},
        success: false,
      };
    }

    revalidatePath('/');

    return {
      message: 'Book added to your library.',
      errors: {},
      success: true,
    };
  } catch (error) {
    console.error('[createBook] Network or unexpected error:', error);
    return {
      message: 'Unable to reach the server. Please check your connection and try again.',
      errors: {},
      success: false,
    };
  }
}

export async function updateBook(
  id: string,
  prevState: BookState,
  formData: FormData
): Promise<BookState> {
  const cleanId = id?.trim();

  if (!cleanId) {
    return {
      message: 'Invalid book reference. Please refresh the page and try again.',
      errors: {},
      success: false,
    };
  }

  const rawData: Record<string, string> = {};
  const statusValue = formData.get('status')?.toString();
  if (statusValue !== undefined) {
    rawData.status = statusValue;
  }

  const validatedFields = updateBookSchema.safeParse(rawData);

  if (!validatedFields.success) {
    const flattened = validatedFields.error.flatten();
    return {
      message: flattened.formErrors[0] || 'Please correct the highlighted fields and try again.',
      errors: flattened.fieldErrors,
      success: false,
    };
  }

  try {
    const response = await fetch(`${API_URL}/${encodeURIComponent(cleanId)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(validatedFields.data),
      cache: 'no-store',
    });

    if (!response.ok) {
      const errorMessage = await getSafeErrorMessage(
        response,
        'Could not update the book. Please try again.'
      );
      console.error(`[updateBook] API responded with ${response.status}`);
      return {
        message: errorMessage,
        errors: {},
        success: false,
      };
    }

    revalidatePath('/');

    return {
      message: 'Book details updated successfully.',
      errors: {},
      success: true,
    };
  } catch (error) {
    console.error('[updateBook] Network or unexpected error:', error);
    return {
      message: 'Unable to reach the server. Please check your connection and try again.',
      errors: {},
      success: false,
    };
  }
}

export async function getBooks({
  authors = [],
  search= "",
  page = 1,
  limit = 10,
}: GetBooksParams = {}): Promise<PaginatedBooksResponse> {
  const params = new URLSearchParams();

  if (authors?.length) {
    params.set('authors', authors.join(','));
  }

  params.set('page', String(page));
  params.set('limit', String(limit));
  params.set('search', String(search));

  const response = await fetch(`${API_URL}?${params.toString()}`, {
    method: 'GET',
    cache: 'no-store',
  });

  if (!response.ok) {
    console.error(`[getBooks] API responded with ${response.status}`);
    throw new Error('Unable to load books at the moment. Please try again later.');
  }

  const result = await response.json();

  if (!Array.isArray(result)) {
    return {
      data: result.data ?? result.books ?? [],
      total: result.pagination.total ?? 0,
      page: result.pagination.page ?? page,
      limit: result.pagination.limit ?? 10,
      success: true,
      totalPages: result.pagination.totalPages ?? Math.ceil((result.pagination.total ?? 0) / limit),
    };
  }

  const totalCount = Number(response.headers.get('X-Total-Count') ?? result.length);
  return {
    data: result,
    total: totalCount,
    limit: limit,
    page,
    success: true,
    totalPages: Math.max(1, Math.ceil(totalCount / limit)),
  };
}

export async function deleteBook(book: { id: string }) {
  const cleanId = book?.id?.trim();

  if (!cleanId) {
    return {
      success: false,
      message: 'Invalid book reference. Please refresh the page and try again.',
    };
  }

  try {
    const response = await fetch(
      `${API_URL}/${encodeURIComponent(cleanId)}`,
      {
        method: 'DELETE',
        cache: 'no-store',
      }
    );

    if (!response.ok) {
      const errorMessage = await getSafeErrorMessage(
        response,
        'Could not delete the book. Please try again.'
      );
      console.error(`[deleteBook] API responded with ${response.status}`);
      return {
        success: false,
        message: errorMessage,
      };
    }

    revalidatePath('/');

    return {
      success: true,
      message: 'Book removed from your library.',
    };
  } catch (error) {
    console.error('[deleteBook] Network or unexpected error:', error);
    return {
      success: false,
      message: 'Unable to reach the server. Please check your connection and try again.',
    };
  }
}

export async function getAuthors(): Promise<{ data: string[] }> {
  const response = await fetch(`${API_URL}/authors`, {
    method: 'GET',
    cache: 'no-store',
  });

  if (!response.ok) {
    console.error(`[getAuthors] API responded with ${response.status}`);
    throw new Error('Unable to load authors at the moment. Please try again later.');
  }

  return response.json();
}
