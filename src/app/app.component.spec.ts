import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { HeaderComponent } from './core/layout/header/header.component';
import { MenuNavegacaoComponent } from './core/layout/menu-navegacao/menu-navegacao.component';
import { Component } from '@angular/core';
import { provideLottieOptions } from 'ngx-lottie';
import player, { LottiePlayer } from 'lottie-web';

@Component({ selector: 'router-outlet', template: '' })
class RouterOutletStubComponent {}

export function playerFactory(): LottiePlayer {
  return player;
}

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AppComponent,
        HeaderComponent,
        MenuNavegacaoComponent,
        RouterOutletStubComponent,
      ],
      providers: [
         provideLottieOptions({
      player: () => player,
    }),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o AppComponent', () => {
    expect(component).toBeTruthy();
  });

  it('deve renderizar HeaderComponent', () => {
    const header = fixture.nativeElement.querySelector('app-header');
    expect(header).toBeTruthy();
  });

  it('deve renderizar MenuNavegacaoComponent', () => {
    const menu = fixture.nativeElement.querySelector('app-menu-navegacao');
    expect(menu).toBeTruthy();
  });

  it('deve renderizar RouterOutlet', () => {
    const outlet = fixture.nativeElement.querySelector('router-outlet');
    expect(outlet).toBeTruthy();
  });
});
