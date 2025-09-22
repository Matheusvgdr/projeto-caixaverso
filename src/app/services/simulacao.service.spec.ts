import { TestBed } from '@angular/core/testing';
import { SimulacaoService } from './simulacao.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('SimulacaoService', () => {
  let service: SimulacaoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(SimulacaoService);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });
});
