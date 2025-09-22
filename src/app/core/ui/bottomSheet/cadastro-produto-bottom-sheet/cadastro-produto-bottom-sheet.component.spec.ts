import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CadastroProdutoBottomSheetComponent } from './cadastro-produto-bottom-sheet.component';
import { CustomButtonComponent } from '../../buttons/custom-button/custom-button.component';
import { InputComponent } from '../../input/input.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatBottomSheetRef, MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { LucideAngularModule } from 'lucide-angular';
import { ProdutoService } from '../../../../services/produto.service';

class ProdutoServiceStub {
  cadastrar = jasmine.createSpy('cadastrar');
}

class MatBottomSheetRefStub {
  dismiss = jasmine.createSpy('dismiss');
}

describe('CadastroProdutoBottomSheetComponent', () => {
  let component: CadastroProdutoBottomSheetComponent;
  let fixture: ComponentFixture<CadastroProdutoBottomSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CadastroProdutoBottomSheetComponent,
        CustomButtonComponent,
        InputComponent,
        FormsModule,
        ReactiveFormsModule,
        LucideAngularModule,
      ],
      providers: [
        { provide: ProdutoService, useClass: ProdutoServiceStub },
        { provide: MatBottomSheetRef, useClass: MatBottomSheetRefStub },
        { provide: MAT_BOTTOM_SHEET_DATA, useValue: {} },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CadastroProdutoBottomSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
