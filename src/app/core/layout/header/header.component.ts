import { Component } from '@angular/core';
import { LucideAngularModule, User } from 'lucide-angular';
import { AnimationOptions, LottieComponent } from 'ngx-lottie';

@Component({
  selector: 'app-header',
  imports: [LottieComponent, LucideAngularModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  options: AnimationOptions = {
    path: '/animations/animation-perfil.json',
    renderer: 'svg',
    loop: false,
  };
  icone = User
}
