import { Component , Input} from '@angular/core';

@Component({
  selector: 'app-avatar',
  imports: [],
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
})
export class Avatar {
  @Input() name = '';

  get initials(): string {
    if (!this.name) return '';
    return this.name
      .split(' ')
      .slice(0, 2)          // only first + last name
      .map(n => n[0])
      .join('')
      .toUpperCase();
  }
 

}
