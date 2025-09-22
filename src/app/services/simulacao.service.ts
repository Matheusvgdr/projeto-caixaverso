import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ControllersEnum } from '../core/models/enums/controlles-enum';
import { ENVIRONMENT } from '../environment/environment-des';
import { SimulacaoRequest } from '../core/models/dtos/request/simulacao-request';
import { SimulacaoResponse } from '../core/models/dtos/response/simulacao-response';

@Injectable({
  providedIn: 'root',
})
export class SimulacaoService {
  constructor(private readonly http: HttpClient) {}

  private readonly URL_BASE_PRODUTO = `${ENVIRONMENT.URL_BASE}/${ControllersEnum.SIMULACAO}`;

  public simular(request: SimulacaoRequest): Observable<SimulacaoResponse> {
    return this.http.post<SimulacaoResponse>(this.URL_BASE_PRODUTO, request);
  }
}
