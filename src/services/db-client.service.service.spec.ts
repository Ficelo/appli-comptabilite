import { TestBed } from '@angular/core/testing';

import { DbClientServiceService } from './db-client.service.service';

describe('DbClientServiceService', () => {
  let service: DbClientServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DbClientServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
