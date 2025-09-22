import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ChartNoAxesColumn, LucideAngularModule } from 'lucide-angular';
import { CustomButtonComponent } from '../../../core/ui/buttons/custom-button/custom-button.component';
import { SimulacaoResponse } from '../../../core/models/dtos/response/simulacao-response';
import { StorageEnum } from '../../../core/models/enums/storage-enum';
import { ResultadoNaoEncontradoComponent } from '../../../core/ui/resultado-nao-encontrado/resultado-nao-encontrado.component';

@Component({
  selector: 'app-resultado-simulacao',
  imports: [
    LucideAngularModule,
    CommonModule,
    CustomButtonComponent,
    CurrencyPipe,
    ResultadoNaoEncontradoComponent,
  ],
  templateUrl: './resultado-simulacao.component.html',
  styleUrl: './resultado-simulacao.component.css',
})
export class ResultadoSimulacaoComponent implements OnInit {
  resultadoSimulacao: SimulacaoResponse | null;
  icone = ChartNoAxesColumn;

  ngOnInit() {
    const resultado = sessionStorage.getItem(StorageEnum.SIMULACAO);

    if (resultado) {
      this.resultadoSimulacao = JSON.parse(resultado);
    } else {
      this.resultadoSimulacao = null;
    }
  }
}
