import { Component, ChangeDetectionStrategy, signal, inject, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LOGO_URL } from '../../assets/logo';
import { ContractFormService } from '../../services/contract-form.service'; // Caminho corrigido
import { ContratoService } from '../../services/contrato-service'; // Caminho corrigido

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  private router = inject(Router);
  private contractFormService = inject(ContractFormService);
  private contratoService = inject(ContratoService);
  
  logoUrl = signal(LOGO_URL);
  user = signal({ name: 'João' });
  contracts = this.contractFormService.contracts;
  contratos = this.contratoService.contracts;

  idContratoSelecionado: number | null = null;
   contratoAttributes!: Signal<any[]>;

  constructor() {
     this.contratoService.getAllContrato();
  }

  ngOnInit() {
    this.contratoService.idContratoSelecionado.subscribe(id => {
      this.idContratoSelecionado = id;
      console.log('ID contrato selecionado atualizado:', id);
    });
    
  }

  navigateToNewContract() {
    this.router.navigate(['/app/new-contract']);
  }

  logout() {
    this.router.navigate(['/login']);
  }

   onContractClick(contract: any) {
    this.contratoService.atualizaIdContratoSelecionado(contract.id);
    console.log('Contrato clicado:', contract);
    this.contratoAttributes = this.contratoService.getAttributesContratoById(contract.id);
    //const teste = this.contratoService.getAttributesContratoById(contract.id);
   
    //chama getArquivosByContrato
    const nomeArquivo = this.contratoService.getArquivosByContrato(contract.id);
    console.log('Nome Arquivo:', nomeArquivo);

    this.router.navigate(['/app/contract', contract.id]);
  }

 
}