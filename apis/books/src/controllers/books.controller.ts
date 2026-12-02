import { Request, Response } from 'express';

import { booksService } from '../services/books.service';

import {
  createBookSchema,
  updateBookSchema,
  paginationSchema,
} from '../schemas/books.schema';

import { z } from 'zod';

const idSchema = z.string().uuid();

export class BooksController {

  async create(req: Request, res: Response) {
    const data = createBookSchema.parse(req.body);
    data.status = data.status || 'unread';

    console.log('Creating book with data:', data);

    const book = await booksService.create(data);

    return res.status(201).json({
      success: true,
      message: `Book ${book.title} created successfully`,
      data: book,
    });
  }

  async findAll(req: Request, res: Response) {
    const query = paginationSchema.parse(req.query);

    const result = await booksService.findAll(
      query.authors,
      query.page,
      query.limit,
      query.search,
    );

    return res.status(200).json({
      success: true,
      ...result,
    });
  }

    async getAllAuthors(req: Request, res: Response) {
    const result = await booksService.getAuthors();

    return res.status(200).json({
      success: true,
      data: result,
    });
  }

  async findById(req: Request, res: Response) {
    const id = idSchema.parse(req.params.id);

    const book = await booksService.findById(id);

    return res.status(200).json({
      success: true,
      data: book,
    });
  }

  async update(req: Request, res: Response) {
    const id = idSchema.parse(req.params.id);

    const data = updateBookSchema.parse(req.body);
    
    const book = await booksService.update(id, data);

    return res.status(200).json({
      success: true,
      message: `Book ${book.title} updated successfully`,
      data: book,
    });
  }

  async delete(req: Request, res: Response) {
    const id = idSchema.parse(req.params.id);
    console.log(req)

    const result = await booksService.delete(id);

    return res.status(200).json({
      success: true,
      ...result,
    });
  }
}

export const booksController = new BooksController();