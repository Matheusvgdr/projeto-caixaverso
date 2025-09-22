import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ItemEmprestimoComponent } from './item-emprestimo.component';
import { ProdutoResponse } from '../../../core/models/dtos/response/produto-response';
import { By } from '@angular/platform-browser';

describe('ItemEmprestimoComponent', () => {
  let component: ItemEmprestimoComponent;
  let fixture: ComponentFixture<ItemEmprestimoComponent>;

  const mockProduto: ProdutoResponse = {
    id: 1,
    nome: 'Empréstimo Pessoal',
    prazoMaximoMeses: 12,
    taxaJurosAnual: 15,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemEmprestimoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemEmprestimoComponent);
    component = fixture.componentInstance;
    component.produto = mockProduto;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve exibir o nome do produto', () => {
    const nome = fixture.debugElement.query(By.css('span.font-medium')).nativeElement
      .textContent;
    expect(nome).toContain(mockProduto.nome);
  });

  it('deve exibir o prazo no plural quando maior que 1', () => {
    const prazo = fixture.debugElement.query(By.css('span.font-normal')).nativeElement
      .textContent;
    expect(prazo).toContain('meses');
  });

  it('deve exibir o prazo no singular quando igual a 1', () => {
    component.produto = { ...mockProduto, prazoMaximoMeses: 1 };
    fixture.detectChanges();

    const prazo = fixture.debugElement.query(By.css('span.font-normal')).nativeElement
      .textContent;
    expect(prazo).toContain('mês');
  });

  it('deve exibir a taxa de juros anual', () => {
    const taxa = fixture.debugElement.query(By.css('p.font-bold')).nativeElement
      .textContent;
    expect(taxa).toContain(`${mockProduto.taxaJurosAnual}%`);
  });

  it('deve definir um ícone válido no construtor', () => {
    expect([component['icones'][0], component['icones'][1]]).toContain(
      component.icone
    );
  });
});
