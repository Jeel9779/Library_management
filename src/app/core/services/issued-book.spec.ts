import { TestBed } from '@angular/core/testing';

import { IssuedBook } from './issued-book';

describe('IssuedBook', () => {
  let service: IssuedBook;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IssuedBook);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
