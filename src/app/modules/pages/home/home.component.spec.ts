import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { ProdutoService } from '../../../services/produto.service';
import { Landmark } from 'lucide-angular';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let produtoServiceSpy: jasmine.SpyObj<ProdutoService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('ProdutoService', [], {
      quantidadeProdutos: jasmine.createSpy().and.returnValue(0),
    });

    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [{ provide: ProdutoService, useValue: spy }],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    produtoServiceSpy = TestBed.inject(
      ProdutoService
    ) as jasmine.SpyObj<ProdutoService>;
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve ter o ícone Landmark definido', () => {
    expect(component.icone).toBe(Landmark);
  });
});
