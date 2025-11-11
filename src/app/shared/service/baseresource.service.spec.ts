import { TestBed } from '@angular/core/testing';

import { BaseresourceService } from './baseresource.service';

describe('BaseresourceService', () => {
  let service: BaseresourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BaseresourceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
