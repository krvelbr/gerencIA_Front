import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ContractFormService } from '../../services/contract-form.service';

interface UploadedFile {
    name: string;
    size: number;
}

@Component({
  selector: 'app-new-contract',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './new-contract.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewContractComponent {
  
  private router = inject(Router);
  private contractFormService = inject(ContractFormService);

  stefaniniManagers = this.contractFormService.stefaniniManagers;
  clientManagers = this.contractFormService.clientManagers;
  dueDate = signal('');

  files = signal<any[]>([]);
  
  /* 
  files = signal<UploadedFile[]>([
      { name: 'contrato-assinado.pdf', size: 123456 },
      { name: 'alteração-contrato.pdf', size: 78910 }
  ]);
  */

  constructor() {
    this.setDefaultDueDate();
  }

  private setDefaultDueDate(): void {
    const today = new Date();
    const oneYearFromNow = new Date(today.setFullYear(today.getFullYear() + 1));
    const formattedDate = oneYearFromNow.toISOString().split('T')[0];
    this.dueDate.set(formattedDate);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      const newFiles: UploadedFile[] = Array.from(input.files).map(file => ({
        name: file.name,
        size: file.size
      }));
      this.files.update(currentFiles => [...currentFiles, ...newFiles]);
    }
  }

  removeFile(fileName: string): void {
    this.files.update(currentFiles => currentFiles.filter(f => f.name !== fileName));
  }

  removeStefaniniManager(email: string): void {
    this.contractFormService.removeStefaniniManager(email);
  }

  removeClientManager(email: string): void {
    this.contractFormService.removeClientManager(email);
  }
  
  addStefaniniManager(): void {
    this.router.navigate(['/app/new-stefanini-manager']);
  }

  addClientManager(): void {
    this.router.navigate(['/app/new-client-manager']);
  }

  cancel(): void {
    this.contractFormService.reset();
    this.router.navigate(['/app']);
  }

  save(form: NgForm): void {
    if (form.invalid || !form.value.title || this.files().length === 0) {
        return;
    }

    const newContractId = this.contractFormService.addContract({ name: form.value.title });
    
    console.log('Saving new contract...', {
      title: form.value.title,
      stefaniniManagers: this.stefaniniManagers(),
      clientManagers: this.clientManagers(),
      files: this.files()
    });

    alert('Contrato salvo com sucesso!');
    this.contractFormService.reset();
    this.router.navigate(['/app/contract', newContractId]);
  }
}