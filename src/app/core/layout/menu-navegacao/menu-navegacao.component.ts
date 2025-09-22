import { Component, inject } from '@angular/core';
import {
  CirclePlus,
  House,
  LucideAngularModule,
  PiggyBank,
} from 'lucide-angular';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { CadastroProdutoBottomSheetComponent } from '../../ui/bottomSheet/cadastro-produto-bottom-sheet/cadastro-produto-bottom-sheet.component';
import { Router } from '@angular/router';
import { RotasEnum } from '../../models/enums/rotas-enum';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-menu-navegacao',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './menu-navegacao.component.html',
  styleUrl: './menu-navegacao.component.css',
})
export class MenuNavegacaoComponent {
  home = House;
  dinheiro = PiggyBank;
  adicionar = CirclePlus;
  private readonly _bottomSheet = inject(MatBottomSheet);
  constructor(private readonly router: Router) {}
  rotaHome = RotasEnum.HOME;
  rotaResultadoSimulacao = RotasEnum.RESULTADO_SIMULACAO;

  botoes = [
    { rota: this.rotaHome, ativo: false, icone: this.home },
    { rota: this.rotaResultadoSimulacao, ativo: false, icone: this.dinheiro },
    { rota: null, ativo: false, icone: this.adicionar },
  ];
  navegar(rota: RotasEnum | null) {
    this.botoes.forEach((btn) => {
      btn.ativo = btn.rota === rota;
    });

    this.router.navigate([rota]);
  }

  abrirFiltro(): void {
    const bottomSheetRef = this._bottomSheet.open(
      CadastroProdutoBottomSheetComponent,
      {
        hasBackdrop: true,
      }
    );

    bottomSheetRef.afterDismissed().subscribe((teste) => {
      this;
    });
  }
}
