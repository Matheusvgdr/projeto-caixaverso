import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResultadoSimulacaoComponent } from './resultado-simulacao.component';
import { CurrencyPipe } from '@angular/common';
import { ResultadoNaoEncontradoComponent } from '../../../core/ui/resultado-nao-encontrado/resultado-nao-encontrado.component';
import { CustomButtonComponent } from '../../../core/ui/buttons/custom-button/custom-button.component';
import { StorageEnum } from '../../../core/models/enums/storage-enum';
import { By } from '@angular/platform-browser';

describe('ResultadoSimulacaoComponent', () => {
  let component: ResultadoSimulacaoComponent;
  let fixture: ComponentFixture<ResultadoSimulacaoComponent>;

  const mockSimulacao = {
    produto: {
      id: 1,
      nome: 'Empréstimo Pessoal',
      taxaJurosAnual: 12.5,
      prazoMaximoMeses: 24,
    },
    valorSolicitado: '10000',
    prazoMeses: 12,
    taxaJurosAnual: '12.5',
    taxaJurosEfetivaMensal: '1.0',
    valorTotalComJuros: '11200',
    valorParcelaMensal: '933.33',
    memoriaCalculo: [
      {
        mes: 1,
        juros: '1.0',
        amortizacao: '800',
        saldoDevedor: '9200',
      },
    ],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultadoSimulacaoComponent, CurrencyPipe, ResultadoNaoEncontradoComponent, CustomButtonComponent],
      
    }).compileComponents();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('deve criar o componente', () => {
    fixture = TestBed.createComponent(ResultadoSimulacaoComponent);
    component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('deve renderizar dados da simulação quando existir no sessionStorage', () => {
    sessionStorage.setItem(StorageEnum.SIMULACAO, JSON.stringify(mockSimulacao));

    fixture = TestBed.createComponent(ResultadoSimulacaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const titulo = fixture.debugElement.query(By.css('p.font-semibold')).nativeElement;
    expect(titulo.textContent).toContain('Resultado');

    const produtoNome = fixture.debugElement.query(By.css('div.flex-col p span.font-medium')).nativeElement;
    expect(produtoNome.textContent).toContain('Nome:');
    expect(fixture.nativeElement.textContent).toContain('Empréstimo Pessoal');
  });

});
