import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-form-modal',
  imports: [FormsModule, TitleCasePipe],
  templateUrl: './form-modal.html',
  styleUrl: './form-modal.scss',
})
export class FormModal {
  @Input() module!: string; // members | books | issued-books

  /* Object holding form data, initialized as empty. */
  @Input() formData: any = {}; //   // add = empty, edit = filled

 
  constructor(public activeModal: NgbActiveModal) {}  /* - njects NgbActiveModal, giving access to modal control methods (close, dismiss).    */


  save() {
    this.activeModal.close(this.formData);  // pass data back to parent
  }

  cancel() {
    this.activeModal.dismiss();
  }
}





/*   NgbActiveModal -  A service from ng-bootstrap that gives control over the currently opened modal (close/dismiss).
 */
