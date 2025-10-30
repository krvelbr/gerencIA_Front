import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ContractFormService } from '../../services/contract-form.service'; // Caminho já estava correto
import { NgxMaskDirective } from 'ngx-mask';

@Component({
  selector: 'app-new-stefanini-manager',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxMaskDirective],
  templateUrl: './new-stefanini-manager.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewStefaniniManagerComponent {
  private router = inject(Router);
  private contractFormService = inject(ContractFormService);
  
  // Verifica se já existe um dono na lista de gestores Stefanini.
  hasOwner = this.contractFormService.stefaniniManagers().some(m => m.isOwner);

  // Define o valor inicial do checkbox. Se já houver um dono, ele não pode ser marcado.
  isOwnerChecked = !this.hasOwner;

  save(form: NgForm): void {
    if (form.invalid) {
      return;
    }
    
    this.contractFormService.addStefaniniManager({
        name: form.value.name,
        cell: form.value.cell,
        email: form.value.email,
        phone: form.value.phone,
        isOwner: !!form.value.isOwner
    });

    this.router.navigate(['/app/new-contract']);
  }

  cancel(): void {
    this.router.navigate(['/app/new-contract']);
  }
}