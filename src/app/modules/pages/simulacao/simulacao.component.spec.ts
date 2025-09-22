import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SimulacaoComponent } from './simulacao.component';
import { CustomButtonComponent } from '../../../core/ui/buttons/custom-button/custom-button.component';
import { InputComponent } from '../../../core/ui/input/input.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { SimulacaoService } from '../../../services/simulacao.service';
import { ProdutoService } from '../../../services/produto.service';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';

class SimulacaoServiceStub {
  simular = jasmine.createSpy('simular').and.returnValue(of({}));
}

class ProdutoServiceStub {
  produtos = jasmine.createSpy('produtos').and.returnValue([]);
  buscarTodos = jasmine.createSpy('buscarTodos');
}

class MatDialogStub {
  open = jasmine.createSpy('open').and.returnValue({
    afterClosed: () => of(null),
  });
}

describe('SimulacaoComponent', () => {
  let component: SimulacaoComponent;
  let fixture: ComponentFixture<SimulacaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SimulacaoComponent,
        CustomButtonComponent,
        InputComponent,
        FormsModule,
        ReactiveFormsModule,
        LucideAngularModule,
      ],
      providers: [
        { provide: SimulacaoService, useClass: SimulacaoServiceStub },
        { provide: ProdutoService, useClass: ProdutoServiceStub },
        { provide: MatDialog, useClass: MatDialogStub },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SimulacaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
