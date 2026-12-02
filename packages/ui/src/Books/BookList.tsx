"use client";

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { Modal } from '../Modal';
import Table from '../Table';
import { useState } from 'react';
import ProductForm from './BookForm';

type BooksProps = {
  data: any[] | null,
  pagination: any,
  authors: string[],
  createBook: any,
  deleteBook: any,
  updateBook: any
}

const BookList = ({
  data,
  pagination,
  authors,
  createBook,
  deleteBook,
  updateBook
}: BooksProps) => {
  const [book, setBook] = useState<any | null>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [selectedAuthors, setSelectedAuthors] = useState<string[]>(() => {
    const authorParam = searchParams?.get('author');
    return authorParam ? authorParam.split(',') : [];
  });

  const filtersUpdated = (selected: string[]) => {
    setSelectedAuthors(selected);
    const params = new URLSearchParams(searchParams?.toString() || '');
    if (selected.length > 0) {
      params.set('author', selected.join(','));
    } else {
      params.delete('author');
    }
    router.replace(`${pathname}?authors=${encodeURIComponent(selected.toString())}`);
  };

  const selectedBook = (book: any) => {
    console.log(book);
    setBook(book);
    router.replace(`${pathname}?id=${book?.id}&modal=true`);
  }

  const onPageChange = (pageInput: number) => {
    router.replace(`${pathname}?page=${pageInput}`);
  }

  const onSearch = (searchInput: string | number | null) => {
    console.log("asdfas", searchInput);
    let urlParams = `${pathname}?`;
    const page = searchParams.get('page');
    const authors = searchParams.get('authors');
    const modal = searchParams.get('modal');

    urlParams = urlParams + `search=${searchInput}`
    if (page) urlParams = urlParams + `&page=${page}`
    if (authors) urlParams = urlParams + `&authors=${authors}`
    if (modal) urlParams = urlParams + `&modal=${modal}`

    router.replace(`${urlParams}`);
  }

  const onClose = () => {
    setBook(null);
  }

  return (
    <>
      <Modal onClose={onClose}>
        <ProductForm
          book={book}
          createBook={createBook}
          updateBook={updateBook} />
      </Modal>
      <Table {...{ data, pagination }}
        filters={authors || []}
        selectedFilters={selectedAuthors || []}
        filtersUpdated={(data) => filtersUpdated(data)}
        onDelete={deleteBook}
        onUpdate={selectedBook}
        onPageChange={onPageChange}
        onSearch={onSearch}
      />
    </>
  )
}

export default BookList