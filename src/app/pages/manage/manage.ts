import { Component, OnInit, Signal, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { Member } from '../../core/services/member';
import { Book } from '../../core/services/book';
import { IssuedBook } from '../../core/services/issued-book';

import { Table } from '../../shared/table/table';
import { FormModal } from '../../shared/form-modal/form-modal';

@Component({
  selector: 'app-manage',
  imports: [Table],
  templateUrl: './manage.html',
  styleUrl: './manage.scss',
})
export class Manage implements OnInit {
  module!: string; //  Holds which section is being managed
  pageTitle = '';

  columns: string[] = []; //  Defines table columns depending on the module

  data!: Signal<any[]>; // - → A reactive signal holding the table data.

  constructor(
    /* o read URL params and navigate. */
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private modalService: NgbModal, // To open forms in a popup.

    private memberService: Member,
    private bookService: Book,
    private issuedBookService: IssuedBook,
  ) {}

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.module = params.get('module') || '';

      if (!['members', 'books', 'issued-books'].includes(this.module)) {
        this.router.navigate(['/dashboard']);
        return;
      }

      this.setPageTitle();
      this.loadData();
    });
  }

  /*  Dynamic page title */
  setPageTitle() {
    switch (this.module) {
      case 'members':
        this.pageTitle = 'Members';
        break;
      case 'books':
        this.pageTitle = 'Books';
        break;
      case 'issued-books':
        this.pageTitle = 'Issued Books';
        break;
      default:
        this.pageTitle = '';
    }
  }


  /*  Dynamic columns + data */
  loadData() {
    switch (this.module) {
      case 'members':
        this.columns = ['name', 'email', 'phone'];
        this.data = this.memberService.getMembersSignal();
        break;

      case 'books':
        this.columns = ['title', 'author', 'quantity'];
        this.data = this.bookService.getBooksSignal();
        break;

      case 'issued-books':
        this.columns = ['memberName', 'bookTitle', 'issueDate', 'returnDate'];
        this.data = this.issuedBookService.getIssuedBooksSignal();
        break;

      default:
        this.columns = [];
        /*   this.data.set([]); */
        this.data = signal([]);
    }
  }
  onDelete(row: any) {
   
    switch (this.module) {
      case 'members':
        this.memberService.deleteMember(row.id);
        break;

      case 'books':
        this.bookService.deleteBook(row.id);
        break;

      case 'issued-books':
        this.issuedBookService.deleteIssuedBook(row.id);
    }
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  /* Modal handling ..  */
  onAdd() {
    const modalRef = this.modalService.open(FormModal, { centered: true });
    modalRef.componentInstance.module = this.module;
    modalRef.componentInstance.formData = {};

    modalRef.result
      .then((result) => {
        this.saveData(result);
      })
      .catch(() => {});
  }

  onEdit(row: any) {
    const modalRef = this.modalService.open(FormModal, { centered: true });
    modalRef.componentInstance.module = this.module;
    modalRef.componentInstance.formData = { ...row };

    modalRef.result
      .then((result) => {
        this.saveData(result);
      })
      .catch(() => {});
  }

  saveData(data: any) {
    switch (this.module) {
      case 'members':
        this.memberService.addOrUpdate(data);
        break;

      case 'books':
        this.bookService.addOrUpdate(data);
        break;

      case 'issued-books':
        this.issuedBookService.addOrUpdate(data);
        break;
    }
   
  }
}

/* this.activatedRoute.paramMap.subscribe(...) 
Reacts when URL changes

/manage/members → /manage/books works without reload
*/
