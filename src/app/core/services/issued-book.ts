import { Injectable, signal } from '@angular/core';
import { Member } from './member';

@Injectable({
  providedIn: 'root',
})
export class IssuedBook {
  private issuedBooks = signal<any[]>([
    {
      id: 1,
      memberName: 'Ravi Patel',
      bookTitle: 'Angular Basics',
      /* issueDate: '20-02-2026',
      returnDate: '28-02-2026', */
      issueDate: '2026-02-20',
      returnDate: '2026-02-28',
    },
  ]);

  getIssuedBooks() {
    return this.issuedBooks();
  }

  deleteIssuedBook(id: number) {
    this.issuedBooks.update((list) => list.filter((i) => i.id !== id));
  }

  addOrUpdate(data: any) {
    this.issuedBooks.update((list) => {
      if (data.id) {
        // UPDATE
        return list.map((item) => (item.id === data.id ? data : item));
      } else {
        // ADD
        return [...list, { ...data, id: Date.now() }];
      }
    });
  }

  getIssuedBooksSignal() {
    return this.issuedBooks;
  }
}
