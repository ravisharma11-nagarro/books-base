import { booksRepository } from '../repositories/books.repository';

import {
  CreateBookInput,
  UpdateBookInput,
} from '../interfaces/book.interface';

import { AppError } from '../utils/app-error';
  
export class BooksService {

  async create(data: CreateBookInput) {
    return booksRepository.create(data);
  }

  async findAll(
    authors: string | undefined,
    page: number,
    limit: number,
    search?: string,
  ) {
    const books = await booksRepository.findAll(authors);

    const filteredBooks = search
      ? books.filter((book) =>
          `${book.title} ${book.author}`
            .toLowerCase()
            .includes(search.toLowerCase()),
        )
      : books;

    const total = filteredBooks.length;

    const data = filteredBooks
      .sort((a, b) =>
        new Date(b.date ?? 0).getTime() - new Date(a?.date ?? 0).getTime(),
      )
      .slice((page - 1) * limit, page * limit);

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getAuthors() {
    try {
      const authors = await booksRepository.getAuthors();
      return authors;
    } catch (error) {
      throw new AppError(500, 'Failed to retrieve authors');
    }
  }

  async findById(id: string) {
    const book = await booksRepository.findById(id);

    if (!book) {
      throw new AppError(404, 'Book not found');
    }

    return book;
  }

  async update(id: string, data: UpdateBookInput) {
    const book = await booksRepository.update(id, data);

    if (!book) {
      throw new AppError(404, 'Book not found');
    }

    return book;
  }

  async delete(id: string) {
    const deleted = await booksRepository.delete(id);

    if (!deleted) {
      throw new AppError(404, 'Book not found');
    }

    return {
      message: 'Book deleted successfully',
    };
  }
}

export const booksService = new BooksService();