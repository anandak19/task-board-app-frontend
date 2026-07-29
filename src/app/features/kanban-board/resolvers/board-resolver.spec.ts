import { TestBed } from '@angular/core/testing';

import { BoardResolver } from './board-resolver';

describe('BoardResolver', () => {
  let service: BoardResolver;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BoardResolver);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
