import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProdutoService } from './produto.service';
import { ProdutoResponse } from '../core/models/dtos/response/produto-response';
import { ProdutoRequest } from '../core/models/dtos/request/produto-request';
import { ControllersEnum } from '../core/models/enums/controlles-enum';
import { ENVIRONMENT } from '../environment/environment-des';

describe('ProdutoService', () => {
  let service: ProdutoService;
  let httpMock: HttpTestingController;

  const URL_BASE = `${ENVIRONMENT.URL_BASE}/${ControllersEnum.PRODUTO}`;

  const mockProdutos: ProdutoResponse[] = [
    { id: 1, nome: 'Produto A', taxaJurosAnual: 10, prazoMaximoMeses: 12 },
    { id: 2, nome: 'Produto B', taxaJurosAnual: 15, prazoMaximoMeses: 24 },
  ];

  const novoProduto: ProdutoResponse = {
    id: 3,
    nome: 'Produto C',
    taxaJurosAnual: 20,
    prazoMaximoMeses: 36,
  };

  const novoProdutoRequest: ProdutoRequest = {
    nome: 'Produto C',
    taxaJurosAnual: 20,
    prazoMaximoMeses: 36,
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProdutoService],
    });

    service = TestBed.inject(ProdutoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('deve ser criado', () => {
    expect(service).toBeTruthy();
  });

  it('buscarTodos deve atualizar produtos e quantidade', () => {
    service.buscarTodos();

    const req = httpMock.expectOne(URL_BASE);
    expect(req.request.method).toBe('GET');

    req.flush(mockProdutos);

    expect(service.produtos()).toEqual(mockProdutos);
    expect(service.quantidadeProdutos()).toBe(mockProdutos.length);
  });

  it('cadastrar deve adicionar um produto e atualizar quantidade', () => {
  
    service.produtos.set(mockProdutos);
    service.quantidadeProdutos.set(mockProdutos.length);

    service.cadastrar(novoProdutoRequest);

    const req = httpMock.expectOne(URL_BASE);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(novoProdutoRequest);

    req.flush(novoProduto);

    expect(service.produtos()).toEqual([...mockProdutos, novoProduto]);
    expect(service.quantidadeProdutos()).toBe(mockProdutos.length + 1);
  });
});
