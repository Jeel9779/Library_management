import { Injectable, signal, Signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Member {
  private members = signal<any[]>([
    {
      id: 1,
      name: 'Ravi Patel',
      email: 'ravi@gmail.com',
      phone: '987456123',
    },

    {
      id: 2,
      name: 'Aarav Patel',
      email: 'aarav@gmail.com',
      phone: '852147963',
    },
  ]);

  getMembers() {
    return this.members();
  }

  deleteMember(id: number) {
    this.members.update((list) => list.filter((m) => m.id !== id));
  }

  addOrUpdate(data: any) {
    this.members.update((list) => {
      if (data.id) {
        // UPDATE
        return list.map((item) => (item.id === data.id ? data : item));
      } else {
        // ADD
        return [...list, { ...data, id: Date.now() }];
      }
    });
  }

  getMembersSignal() {
    return this.members;
  }
}
