import { Component, computed } from '@angular/core';
import { ListaEmprestimoComponent } from '../../components/lista-emprestimo/lista-emprestimo.component';
import { Landmark, LucideAngularModule } from 'lucide-angular';
import { SimulacaoComponent } from '../simulacao/simulacao.component';
import { ProdutoService } from '../../../services/produto.service';

@Component({
  selector: 'app-home',
  imports: [ListaEmprestimoComponent, LucideAngularModule, SimulacaoComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  icone = Landmark;
  constructor(private readonly produtoService: ProdutoService) {}
  quantidadeProdutos = computed(() => this.produtoService.quantidadeProdutos());
}
