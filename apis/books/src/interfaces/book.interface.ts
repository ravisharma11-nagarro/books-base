export interface Book {
  id: string;
  title: string;
  author: string;
  description?: string;
  status?: 'read' | 'unread';
  date?: string | number;
}

export interface CreateBookInput {
  title: string;
  author: string;
  description?: string;
  date?: string;
}

export interface UpdateBookInput {
  title?: string;
  author?: string;
  description?: string;
  status?: 'read' | 'unread';
  date?: string | number;
}