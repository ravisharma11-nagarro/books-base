import {
  readFile,
  writeFile,
} from 'node:fs/promises';

import { resolve } from 'node:path';

import { randomUUID } from 'node:crypto';

import {
  Book,
  CreateBookInput,
  UpdateBookInput,
} from '../interfaces/book.interface';

const DATA_FILE = resolve(
  process.cwd(),
  'data',
  'books.json',
);

class BooksRepository {

  private async read(): Promise<Book[]> {
    try {
      const content = await readFile(DATA_FILE, 'utf-8');

      return JSON.parse(content) as Book[];
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        return [];
      }

      throw error;
    }
  }

  private async write(books: Book[]): Promise<void> {
    await writeFile(
      DATA_FILE,
      JSON.stringify(books, null, 2),
      'utf-8',
    );
  }

  async findAll(authors: string | undefined = ""): Promise<Book[]> {
    return this.read().then((books) => {
      if (authors) {
        const authorList = authors.split(',').map((author) => author.trim().toLowerCase());
        return books.filter((book) =>
          authorList.includes(book.author.toLowerCase())
        );
      }
      return books;
    });
  }

  async getAuthors(): Promise<string[]> {
    return this.read().then((books) => {
      const authors = books.map((book) => book.author);
      return [...new Set(authors)];
    });
  }

  async findById(id: string): Promise<Book | undefined> {
    const books = await this.read();

    return books.find((book) => book.id === id);
  }

  async create(data: CreateBookInput): Promise<Book> {
    const books = await this.read();

    console.log('Current books in repository:', books);

    const now = new Date();

    const book: Book = {
      id: randomUUID(),
      ...data,
      date: now.getTime(),
    };

    books.push(book);

    await this.write(books);

    console.log('Book created:', book, await this.read());

    return book;
  }

  async update(
    id: string,
    data: UpdateBookInput,
  ): Promise<Book | undefined> {
    const books = await this.read();

    const index = books.findIndex(
      (book) => book.id === id,
    );

    if (index === -1) return undefined;

    const updatedBook: Book = {
      ...books[index],
      ...data
    };

    books[index] = updatedBook;

    await this.write(books);

    return updatedBook;
  }

  async delete(id: string): Promise<boolean> {
    const books = await this.read();

    const filteredBooks = books.filter(
      (book) => book.id !== id,
    );

    if (filteredBooks.length === books.length) {
      return false;
    }

    await this.write(filteredBooks);

    return true;
  }
}

export const booksRepository = new BooksRepository();