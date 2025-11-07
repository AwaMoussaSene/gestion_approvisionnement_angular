import { TestBed } from '@angular/core/testing';

import { Approvisionnement } from './approvisionnement';

describe('Approvisionnement', () => {
  let service: Approvisionnement;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Approvisionnement);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
