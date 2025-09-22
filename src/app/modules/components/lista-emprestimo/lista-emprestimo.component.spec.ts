import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaEmprestimoComponent } from './lista-emprestimo.component';
import { ProdutoService } from '../../../services/produto.service';
import { ProdutoResponse } from '../../../core/models/dtos/response/produto-response';
import { of } from 'rxjs';

describe('ListaEmprestimoComponent', () => {
  let component: ListaEmprestimoComponent;
  let fixture: ComponentFixture<ListaEmprestimoComponent>;
  let produtoServiceSpy: jasmine.SpyObj<ProdutoService>;

  const mockProdutos: ProdutoResponse[] = [
    { id: 1, nome: 'Produto A', taxaJurosAnual: 10, prazoMaximoMeses: 12 },
    { id: 2, nome: 'Produto B', taxaJurosAnual: 15, prazoMaximoMeses: 24 },
  ];

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('ProdutoService', ['buscarTodos'], {
      produtos: jasmine.createSpy().and.returnValue(mockProdutos),
    });

    await TestBed.configureTestingModule({
      imports: [ListaEmprestimoComponent],
      providers: [{ provide: ProdutoService, useValue: spy }],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaEmprestimoComponent);
    component = fixture.componentInstance;
    produtoServiceSpy = TestBed.inject(ProdutoService) as jasmine.SpyObj<ProdutoService>;
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve chamar buscarTodos no ngOnInit', () => {
    fixture.detectChanges();
    expect(produtoServiceSpy.buscarTodos).toHaveBeenCalled();
  });

  it('produtos deve refletir os valores do service', () => {
    fixture.detectChanges();
    const produtos = component.produtos();
    expect(produtos).toEqual(mockProdutos);
  });
});
