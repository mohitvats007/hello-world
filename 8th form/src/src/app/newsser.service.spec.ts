import { TestBed } from '@angular/core/testing';

import { NewsserService } from './newsser.service';

describe('NewsserService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: NewsserService = TestBed.get(NewsserService);
    expect(service).toBeTruthy();
  });
});
