import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Check, LucideAngularComponent, LucideAngularModule, X } from 'lucide-angular';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { OpcaoSelectDto } from '../../models/dtos/opcao-select-dto';

@Component({
  selector: 'app-input',
  imports: [ FormsModule, ReactiveFormsModule, LucideAngularModule, CommonModule, NgxMaskDirective],
  providers:[provideNgxMask()],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css'
})
export class InputComponent {
  formControllerValue: FormControl;
  mostrarSenha: boolean = false;
  iconeErrado = X
  iconeCerto = Check

  @Input() id: string = '';
  @Input() classeInput: string = '';
  @Input() placeholder: string = '';
  @Input() tipo: string = 'text';
  @Input() value: string = '';
  @Input() name: string = '';
  @Input() label: string = '';
  @Input() disabled: boolean = false;
  @Input() required: boolean = false;
  @Input() contemIcone: boolean = false;
  @Input() obrigatorio: boolean = false;
  @Input() errorMessage: string = '';
  @Input() formSubmetido = false;
  @Input() mask: string = '';
    @Input() opcoes: OpcaoSelectDto[] = [];
  @Input()
  get formController(): FormControl {
    return this.formControllerValue;
  }

  @Output() valorSelecionado = new EventEmitter<any>();

  @Output() aoDigitar = new EventEmitter<any>();

  @Output()
  formControllerChange = new EventEmitter();

  ngOnInit() {
    if (this.formController) {
      this.formController.valueChanges.subscribe((value) => {
        this.aoDigitar.emit(value);
      });
    }
  }

  get mostrarErro(): boolean {
    return this.formSubmetido && this.formController?.invalid;
  }

  get tipoInput(): string {
    if (this.tipo === 'password') {
      return this.mostrarSenha ? 'text' : 'password';
    }
    return this.tipo;
  }

  get mensagemErro(): string {
    if (!this.formController?.errors) return '';
    if (this.formController.errors['required'])
      return 'Este campo é obrigatório';
    if (this.formController.errors['minlength'])
      return 'Número mínimo de caracteres não atingido';
    if (this.formController.errors['maxlength'])
      return 'Número máximo de caracteres excedido';
    if (this.formController.errors['email']) return 'E-mail inválido';

    return 'Campo inválido';
  }

  set formController(value: FormControl) {
    this.formControllerValue = value;
    this.formControllerChange.emit(this.formControllerValue);
  }

  aoSelecionar(event: Event) {
    const valor = (event.target as HTMLSelectElement).value;
    this.valorSelecionado.emit(valor);
  }
}
