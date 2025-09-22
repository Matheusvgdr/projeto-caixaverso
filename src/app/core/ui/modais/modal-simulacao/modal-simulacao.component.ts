import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Check, CircleX, LucideAngularModule, PiggyBank } from 'lucide-angular';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-modal-simulacao',
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './modal-simulacao.component.html',
  styleUrl: './modal-simulacao.component.css'
})
export class ModalSimulacaoComponent {
  iconeCheck = Check
  iconeFechar = CircleX
  iconeVisualizar = PiggyBank
  constructor(
    private readonly dialog: MatDialog,
   
  ) {}

  fecharModal() {
    this.dialog.closeAll();
  }
}
