import { Router } from 'express';

import { booksController } from '../controllers/books.controller';

const router = Router();

router.post('/', (req, res) =>
  booksController.create(req, res),
);

router.get('/', (req, res) =>
  booksController.findAll(req, res),
);

router.get('/authors', (req, res) =>
  booksController.getAllAuthors(req, res),
);

router.get('/:id', (req, res) =>
  booksController.findById(req, res),
);

router.patch('/:id', (req, res) =>
  booksController.update(req, res),
);

router.delete('/:id', (req, res) =>
  booksController.delete(req, res),
);

export default router;