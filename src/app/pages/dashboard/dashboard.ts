import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  cards = [
    {
      title: 'Members',
      description: 'Manage library members',
      route: 'members',
      icon: '👤',
    },
    {
      title: 'Books',
      description: 'Manage library books',
      route: 'books',
      icon: '📘',
    },
    {
      title: 'Issued Books',
      description: 'Track issued books',
      route: 'issued-books',
      icon: '🔄',
    },
  ];
}
