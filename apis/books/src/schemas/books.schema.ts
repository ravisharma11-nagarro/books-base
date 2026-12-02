import { z } from 'zod';

export const createBookSchema = z.object({
  title: z.string().trim().min(2).max(255),
  author: z.string().trim().min(2).max(150),
  status: z.enum(['read', 'unread']).optional(),
  description: z.string().max(5000).optional(),
  date: z.string().optional().refine((val) => {
    if (!val) return true // allow empty value
    const date = new Date(val)
    return !isNaN(date.getTime())
  }, 'Invalid date format'),
}).strict();

export const updateBookSchema = createBookSchema
  .partial()
  .refine(
    (data) =>  { 
      return Object.keys(data).length > 0 
    },
    'At least one field is required',
  );

export const paginationSchema = z.object({
  authors: z.string().trim().max(500).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().max(150).optional(),
});