import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { ProdutoRequest } from '../core/models/dtos/request/produto-request';
import { ProdutoResponse } from '../core/models/dtos/response/produto-response';
import { ControllersEnum } from '../core/models/enums/controlles-enum';
import { ENVIRONMENT } from '../environment/environment-des';

@Injectable({ providedIn: 'root' })
export class ProdutoService {
  constructor(private readonly http: HttpClient) {}

  private readonly URL_BASE_PRODUTO = `${ENVIRONMENT.URL_BASE}/${ControllersEnum.PRODUTO}`;

  quantidadeProdutos = signal<number>(0);

  produtos = signal<ProdutoResponse[]>([]);

  public buscarTodos(): void {
    this.http.get<ProdutoResponse[]>(this.URL_BASE_PRODUTO).subscribe({
      next: (resultado) => {
        this.produtos.set(resultado);
        this.quantidadeProdutos.set(resultado.length);
      },
      error: (erro) => {
      },
    });
  }

  public cadastrar(produto: ProdutoRequest): void {
    this.http.post<ProdutoResponse>(this.URL_BASE_PRODUTO, produto).subscribe({
      next: (novoProduto) => {
        this.produtos.set([...this.produtos(), novoProduto]);
        this.quantidadeProdutos.set(this.produtos().length);
      },
      error: (erro) => {
      },
    });
  }
}
