import { Routes } from '@angular/router';
import { RotasEnum } from './core/models/enums/rotas-enum';
import { HomeComponent } from './modules/pages/home/home.component';
import { ResultadoSimulacaoComponent } from './modules/pages/resultado-simulacao/resultado-simulacao.component';

export const routes: Routes = [
    {
        path: RotasEnum.HOME,
        component: HomeComponent
    },
        {
        path: RotasEnum.RESULTADO_SIMULACAO,
        component: ResultadoSimulacaoComponent
    }
];
