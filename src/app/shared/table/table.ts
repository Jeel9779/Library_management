import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { Avatar } from '../avatar/avatar';

@Component({
  selector: 'app-table',
  imports: [TitleCasePipe, Avatar],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class Table {
  @Input() columns: string[] = [];
  @Input() data: any[] = []; // parent sends rows

  @Output() edit = new EventEmitter<any>(); // table informs parent
  @Output() delete = new EventEmitter<any>(); // table informs parent
}
