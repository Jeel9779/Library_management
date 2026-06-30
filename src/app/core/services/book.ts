import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Book {
  private books = signal<any[]>([
    {
      id: 1,
      title: 'Angular Basics',
      author: 'Ankit',
      quantity: 10,
    },
    {
      id: 2,
      title: 'TypeScript',
      author: 'Harsh',
      quantity: 5,
    },
  ]);

  getBooks() {
    return this.books();
  }

  deleteBook(id: number) {
    this.books.update((list) => list.filter((b) => b.id !== id));
  }

  /* “This function checks if data has an id. If yes, it updates the existing record. If not, it adds a new record to the list.” */
  addOrUpdate(data: any) {
    this.books.update((list) => {
      if (data.id) {
        // UPDATE
        return list.map((item) => (item.id === data.id ? data : item));
      } else {
        // ADD
        return [...list, { ...data, id: Date.now() }];
      }
    });
  }

  getBooksSignal() {  
    return this.books;
  }
}
