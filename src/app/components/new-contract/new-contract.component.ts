import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ContratoService } from '../../services/contrato-service';
import { ContractFormService } from '../../services/contract-form.service';
import { concatMap, from, map, of, switchMap, tap, toArray } from 'rxjs';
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

  idContratoSelecionado: number | null = null;

  // Os dados do formulário (signals) são lidos diretamente do serviço.
  // Não há mais estado local para título, margem, etc.
  title = this.formService.title;
  margin = this.formService.margin;
  dueDate = this.formService.dueDate;
  stefaniniManagers = this.formService.stefaniniManagers;
  clientManagers = this.formService.clientManagers;
  files = this.formService.files;

   ngOnInit() {
    this.contractService.idContratoSelecionado.subscribe(id => {
      this.idContratoSelecionado = id;
      console.log('ID contrato selecionado em NewContractComponent:', id);
    });
  }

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

    const contractData = {
      name: this.title(),
      description: "Descricao do contrato pode deixar esse texto fixo",
      status: 1,
      index_id: 2
    };

    // Inicia a sequência de chamadas
    this.contractService.createContract(contractData).pipe(
      // Etapa 2: Usar o ID do contrato criado para adicionar os atributos
      concatMap((response: any) => {
        const contractId = response.id;
        console.log('Contrato criado com ID:', contractId);

        const attributes: { key: string; value: string }[] = [];
        attributes.push({ key: 'titulo', value: this.title() });
        if (this.margin() !== null) {
          attributes.push({ key: 'margem', value: `${this.margin()}%` });
        }
        attributes.push({ key: 'vencimento', value: this.dueDate() });

        // Adiciona atributos dos gestores Stefanini
        this.stefaniniManagers().forEach((manager, index) => {
          const suffix = index > 0 ? `_${index + 1}` : '';
          attributes.push({ key: `gestor_stefanini_nome${suffix}`, value: manager.name });
          attributes.push({ key: `gestor_stefanini_celula${suffix}`, value: manager.cell });
          attributes.push({ key: `gestor_stefanini_email${suffix}`, value: manager.email });
          attributes.push({ key: `gestor_stefanini_contato${suffix}`, value: manager.phone });
          attributes.push({ key: `gestor_stefanini_dono${suffix}`, value: String(manager.isOwner) });
        });

        // Adiciona atributos dos gestores do Cliente
        this.clientManagers().forEach((manager, index) => {
          const suffix = index > 0 ? `_${index + 1}` : '';
          attributes.push({ key: `gestor_cliente_nome${suffix}`, value: manager.name });
          attributes.push({ key: `gestor_cliente_email${suffix}`, value: manager.email });
          attributes.push({ key: `gestor_cliente_contato${suffix}`, value: manager.phone });
          attributes.push({ key: `temperamento${suffix}`, value: manager.temperament });
          attributes.push({ key: `gestor_cliente_dono${suffix}`, value: String(manager.isOwner) });
        });

        return this.contractService.addContractAttributes(contractId, attributes).pipe(
          // Passa o ID do contrato para a próxima etapa
          map(() => contractId) 
        );
      }),
      // Etapa 3: Fazer o upload dos arquivos
      concatMap((contractId: number) => {
        console.log('Atributos adicionados. Fazendo upload de arquivos para o contrato ID:', contractId);
        const filesToUpload = this.files();
        
        // Converte a lista de arquivos em um Observable que emite um por um
        return from(filesToUpload).pipe(
          // Para cada arquivo, chama a API de upload
          concatMap((file, index) => {
            const description = index === 0 ? 'Contrato' : 'Aditivos';
            return this.contractService.uploadContractFile(this.idContratoSelecionado, 1, file, description);
          }),
          toArray(), // Espera todos os uploads terminarem
          map(() => contractId) // Passa o ID do contrato para a finalização
        );
      })
    ).subscribe({
      next: (contractId) => {
        console.log('Todos os arquivos foram enviados com sucesso.');
        alert('Contrato salvo com sucesso!');
        // Atualiza a lista de contratos na sidebar
        this.contractService.getAllContrato();
        this.formService.resetForm();
        this.router.navigate(['/app/contract', contractId]);
      },
      error: (err) => {
        console.error('Ocorreu um erro ao salvar o contrato:', err);
        alert('Falha ao salvar o contrato. Verifique o console para mais detalhes.');
      }
    });
  }
}
