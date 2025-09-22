import { Component, Inject, inject } from '@angular/core';
import { InputComponent } from '../../input/input.component';
import {
  MAT_BOTTOM_SHEET_DATA,
  MatBottomSheetRef,
} from '@angular/material/bottom-sheet';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CustomButtonComponent } from '../../buttons/custom-button/custom-button.component';
import {
  CirclePlus,
  CircleX,
  Funnel,
  LucideAngularModule,
  Plus,
  Trash2,
} from 'lucide-angular';
import { ProdutoService } from '../../../../services/produto.service';
import { ProdutoRequest } from '../../../models/dtos/request/produto-request';

@Component({
  selector: 'app-cadastro-produto-bottom-sheet',
  imports: [
    InputComponent,
    FormsModule,
    ReactiveFormsModule,
    CustomButtonComponent,
    LucideAngularModule,
  ],
  templateUrl: './cadastro-produto-bottom-sheet.component.html',
  styleUrl: './cadastro-produto-bottom-sheet.component.css',
})
export class CadastroProdutoBottomSheetComponent {
  private readonly _bottomSheetRef =
    inject<MatBottomSheetRef<CadastroProdutoBottomSheetComponent>>(
      MatBottomSheetRef
    );
  private readonly _formBuilder = inject(FormBuilder);

  iconeFechar = CircleX;
  iconeCadastrar = CirclePlus;
  iconeTitulo = Plus;
  formCadastro = this._formBuilder.group({
    nome: ['', [Validators.required, Validators.maxLength(38)]],
    prazoMaximoMeses: ['', Validators.required],
    taxaJurosAnual: ['', Validators.required],
  });

  constructor(
    @Inject(MAT_BOTTOM_SHEET_DATA)
    public data: {
      ultimoFiltro: Partial<{
        funcaoEvento: string;
        periodo: string;
        status: string;
        nome: string;
        evento: string;
      }>;
    },
    private readonly produtoService: ProdutoService
  ) {}

  fechar(): void {
    this._bottomSheetRef.dismiss();
  }

  public cadastrarProduto() {
    const body: ProdutoRequest = {
      nome: this.formCadastro.value.nome ?? '',
      prazoMaximoMeses: Number(this.formCadastro.value.prazoMaximoMeses) || 0,
      taxaJurosAnual: Number(this.formCadastro.value.taxaJurosAnual) || 0,
    };

    this.produtoService.cadastrar(body);
    this.fechar();
  }
}
