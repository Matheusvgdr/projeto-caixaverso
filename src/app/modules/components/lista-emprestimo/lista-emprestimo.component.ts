import { Component, computed, OnInit } from '@angular/core';
import { ProdutoService } from '../../../services/produto.service';
import { ProdutoResponse } from '../../../core/models/dtos/response/produto-response';
import { ResultadoNaoEncontradoComponent } from '../../../core/ui/resultado-nao-encontrado/resultado-nao-encontrado.component';
import { ItemEmprestimoComponent } from "../item-emprestimo/item-emprestimo.component";

@Component({
  selector: 'app-lista-emprestimo',
  imports: [ResultadoNaoEncontradoComponent, ItemEmprestimoComponent],
  templateUrl: './lista-emprestimo.component.html',
  styleUrl: './lista-emprestimo.component.css',
})
export class ListaEmprestimoComponent implements OnInit {
  constructor(private readonly produtoService: ProdutoService) {}

  produtos = computed(() => this.produtoService.produtos());

  ngOnInit() {

    this.produtoService.buscarTodos();
  }
}
