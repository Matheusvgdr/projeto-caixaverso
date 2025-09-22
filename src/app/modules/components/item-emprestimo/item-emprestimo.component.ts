import { Component, Input } from '@angular/core';
import { ProdutoResponse } from '../../../core/models/dtos/response/produto-response';
import { Banknote, Landmark, LucideAngularModule, WalletMinimal } from 'lucide-angular';

@Component({
  selector: 'app-item-emprestimo',
  imports: [LucideAngularModule],
  templateUrl: './item-emprestimo.component.html',
  styleUrl: './item-emprestimo.component.css',
})
export class ItemEmprestimoComponent {
  @Input()
  produto: ProdutoResponse;

   icone: any;

  private readonly icones = [ WalletMinimal, Banknote];

  constructor() {
    this.icone = this.getRandomIcon();
  }

  private getRandomIcon() {
    const index = Math.floor(Math.random() * this.icones.length);
    return this.icones[index];
  }
}
