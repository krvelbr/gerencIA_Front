import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ContratoService } from '../../services/contrato-service';
import { Contract } from '../../models/contract.model';
import { ContractFormService } from '../../services/contract-form.service';
import { NgxMaskPipe } from 'ngx-mask';

@Component({
  selector: 'app-new-contract',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxMaskPipe],
  templateUrl: './new-contract.component.html',
})
export class NewContractComponent {
  private readonly router = inject(Router);
  private readonly contractService = inject(ContratoService);
  // Injeta o serviço que guarda o estado do formulário.
  // A propriedade é pública para que o template possa acessá-la.
  public formService = inject(ContractFormService);

  // Os dados do formulário (signals) são lidos diretamente do serviço.
  // Não há mais estado local para título, margem, etc.
  title = this.formService.title;
  margin = this.formService.margin;
  dueDate = this.formService.dueDate;
  stefaniniManagers = this.formService.stefaniniManagers;
  clientManagers = this.formService.clientManagers;
  files = this.formService.files;

  addStefaniniManager(): void {
    // A navegação para adicionar gestor preservará o estado no formService.
    console.log('Navegando para adicionar gestor Stefanini...');
    this.router.navigate(['/app/new-stefanini-manager']);
  }

  removeStefaniniManager(email: string): void {
    this.stefaniniManagers.update(managers => {
      const updatedManagers = managers.filter(m => m.email !== email);
      if (updatedManagers.length > 0 && !updatedManagers.some(m => m.isOwner)) {
        updatedManagers[0].isOwner = true;
      }
      return updatedManagers;
    });
  }

  addClientManager(): void {
    // A navegação para adicionar gestor preservará o estado no formService.
    console.log('Navegando para adicionar gestor do cliente...');
    this.router.navigate(['/app/new-client-manager']);
  }

  removeClientManager(email: string): void {
    this.clientManagers.update(managers => {
      const updatedManagers = managers.filter(m => m.email !== email);
      if (updatedManagers.length > 0 && !updatedManagers.some(m => m.isOwner)) {
        updatedManagers[0].isOwner = true;
      }
      return updatedManagers;
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.files.update(existingFiles => [...existingFiles, ...Array.from(input.files!)]);
    }
  }

  removeFile(fileName: string): void {
    this.files.update(currentFiles => currentFiles.filter(f => f.name !== fileName));
  }

  cancel(): void {
    // Limpa o formulário no serviço e volta para a tela principal.
    this.formService.resetForm();
    this.router.navigate(['/app']);
  }

  save(form: NgForm): void {
    if (form.invalid || this.files().length === 0) {
      return;
    }

    const newId = `contract-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    const newContract: Contract = {
      id: newId,
      title: this.title(),
      margin: this.margin(),
      dueDate: this.dueDate(),
      stefaniniManagers: this.stefaniniManagers(),
      clientManagers: this.clientManagers(),
      files: this.files().map(f => f.name),
    };

    this.contractService.create('contracts', newContract).subscribe();

    alert('Contrato salvo com sucesso!');
    this.formService.resetForm(); // Limpa o serviço após salvar.
    this.router.navigate(['/app/contract', newId]);
  }
}
