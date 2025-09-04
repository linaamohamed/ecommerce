import { TestBed } from '@angular/core/testing';

import { CatageoriesService } from './catageories.service';

describe('CatageoriesService', () => {
  let service: CatageoriesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CatageoriesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
