import { Component, computed, inject, OnInit } from '@angular/core';
import { SimulacaoService } from '../../../services/simulacao.service';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  Validators,
} from '@angular/forms';
import {
  LucideAngularModule,
  ChartNoAxesColumn,
  ArrowRight,
} from 'lucide-angular';
import { CustomButtonComponent } from '../../../core/ui/buttons/custom-button/custom-button.component';
import { InputComponent } from '../../../core/ui/input/input.component';
import { OpcaoSelectDto } from '../../../core/models/dtos/opcao-select-dto';
import { ProdutoService } from '../../../services/produto.service';
import { SimulacaoRequest } from '../../../core/models/dtos/request/simulacao-request';
import { StorageEnum } from '../../../core/models/enums/storage-enum';
import { SimulacaoResponse } from '../../../core/models/dtos/response/simulacao-response';
import { MatDialog } from '@angular/material/dialog';
import { ModalSimulacaoComponent } from '../../../core/ui/modais/modal-simulacao/modal-simulacao.component';

@Component({
  selector: 'app-simulacao',
  imports: [
    InputComponent,
    FormsModule,
    ReactiveFormsModule,
    CustomButtonComponent,
    LucideAngularModule,
  ],
  templateUrl: './simulacao.component.html',
  styleUrl: './simulacao.component.css',
})
export class SimulacaoComponent implements OnInit {
  private readonly _formBuilder = inject(FormBuilder);
  arrow = ArrowRight;
  icone = ChartNoAxesColumn;

  resultadoSimulacao: SimulacaoResponse = new SimulacaoResponse();

  formSimulacao = this._formBuilder.group({
    idProduto: ['', Validators.required],
    prazoMeses: ['', Validators.required],
    valorSolicitado: ['', Validators.required],
  });

  constructor(
    private readonly simulacaoService: SimulacaoService,
    private readonly produtoService: ProdutoService,
    private readonly dialog: MatDialog
  ) {}

  produtos = computed(() => this.produtoService.produtos());

  opcoesProduto = computed<OpcaoSelectDto[]>(() =>
    this.produtos().map((p) => ({
      id: p.id,
      descricao: p.nome,
    }))
  );

  ngOnInit() {
    this.produtoService.buscarTodos();
  }

  public realizarSimulacao() {
    const valorFormulario = this.formSimulacao.value;

    const body: SimulacaoRequest = {
      idProduto: Number(valorFormulario.idProduto) || 0,
      prazoMeses: Number(valorFormulario.prazoMeses) || 0,
      valorSolicitado: Number(valorFormulario.valorSolicitado) || 0,
    };

    this.simulacaoService.simular(body).subscribe({
      next: (resultado) => {
        sessionStorage.setItem(
          StorageEnum.SIMULACAO,
          JSON.stringify(resultado)
        );
        
        this.abrirModalSimulacao();
      },
      error: (erro) => {},
    });
  }

  abrirModalSimulacao() {
    const dialogRef = this.dialog.open(ModalSimulacaoComponent, {
      width: '90%',
      height: 'auto',
    });

    dialogRef.afterClosed().subscribe((result) => {

    });
  }
}
