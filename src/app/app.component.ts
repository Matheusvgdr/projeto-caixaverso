import { Component } from '@angular/core';
import { HeaderComponent } from "./core/layout/header/header.component";
import { RouterOutlet } from '@angular/router';
import { MenuNavegacaoComponent } from "./core/layout/menu-navegacao/menu-navegacao.component";
import { AnimationOptions, LottieComponent } from 'ngx-lottie';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, RouterOutlet, MenuNavegacaoComponent, LottieComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'projeto-caixaverso';

    options: AnimationOptions = {
      path: '/animations/chart-animation.json',
      renderer: 'svg',
      loop: true,
    };
    produtos: any[] = []
}
