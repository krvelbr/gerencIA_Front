import { Injectable, signal, inject, Signal } from '@angular/core';
import { ContratoService } from './contrato-service';

export interface Contract {
  id: string;
  name: string;
}

export interface StefaniniManager {
  name: string;
  email: string;
  phone: string;
  cell: string;
  isOwner: boolean;
}

export interface ClientManager {
  name: string;
  email: string;
  phone: string;
  temperament: string;
  isOwner: boolean;
}

@Injectable({ providedIn: 'root' })
export class ContractFormService {
  stefaniniManagers = signal<StefaniniManager[]>([]);
  clientManagers = signal<ClientManager[]>([]);
  contracts = signal<Contract[]>([]);
  contratos!: Signal<any[]>; 

  constructor(private contratoService: ContratoService) {
    // Pre-populate with mock data to match the screenshot for the demo
    /* 
    if (this.contracts().length === 0) {
        this.contracts.set([
            { id: 'contrato-abc-1', name: 'Contrato ABC' },
            { id: 'contrato-xyz-2', name: 'Contrato XYZ' },
            { id: 'contrato-abc-3', name: 'Contrato ABC' },
            { id: 'contrato-xyz-4', name: 'Contrato XYZ' },
        ]);
  
  }

    if (this.stefaniniManagers().length === 0) {
        this.stefaniniManagers.set([
            { name: 'Gustavo Silva', email: 'gustavo.silva@stefanini.com', phone: '3199999-8888', cell: '386', isOwner: true },
            { name: 'José Silva', email: 'jospe.silva@stefanini.com', phone: '3199999-8888', cell: '386', isOwner: false }
        ]);
    }
    if (this.clientManagers().length === 0) {
        this.clientManagers.set([
            { name: 'Maria da Silva', email: 'maria.silva@cliente.com', phone: '3199999-8888', temperament: 'Fácil', isOwner: true },
            { name: 'José Silva', email: 'jospe.silva@cliente.com', phone: '3199999-8888', temperament: 'N/A', isOwner: false }
        ]);
    }
    */
  }
  
  addContract(contract: { name: string }): string {
    const slug = contract.name.toLowerCase().replace(/\s+/g, '-');
    const newId = `${slug}-${Date.now()}`;
    const newContract: Contract = { id: newId, name: contract.name };

    this.contracts.update(contracts => [...contracts, newContract]);
    return newId;
  }

  addStefaniniManager(manager: StefaniniManager) {
    if (this.stefaniniManagers().length >= 5) return;
    
    this.stefaniniManagers.update(managers => {
      let newManagers = [...managers];
      if (manager.isOwner) {
        newManagers = newManagers.map(m => ({ ...m, isOwner: false }));
      }
      
      newManagers.push(manager);

      if (newManagers.length > 0 && !newManagers.some(m => m.isOwner)) {
        newManagers[0].isOwner = true;
      }

      return newManagers;
    });
  }

  removeStefaniniManager(email: string) {
    this.stefaniniManagers.update(managers => {
      const remainingManagers = managers.filter(m => m.email !== email);
      if (remainingManagers.length > 0 && !remainingManagers.some(m => m.isOwner)) {
          remainingManagers[0].isOwner = true;
      }
      return remainingManagers;
    });
  }

  addClientManager(manager: ClientManager) {
    if (this.clientManagers().length >= 5) return;
    
    this.clientManagers.update(managers => {
      let newManagers = [...managers];
      if (manager.isOwner) {
        newManagers = newManagers.map(m => ({ ...m, isOwner: false }));
      }

      newManagers.push(manager);
      
      if (newManagers.length > 0 && !newManagers.some(m => m.isOwner)) {
          newManagers[0].isOwner = true;
      }

      return newManagers;
    });
  }

  removeClientManager(email: string) {
    this.clientManagers.update(managers => {
      const remainingManagers = managers.filter(m => m.email !== email);
       if (remainingManagers.length > 0 && !remainingManagers.some(m => m.isOwner)) {
          remainingManagers[0].isOwner = true;
      }
      return remainingManagers;
    });
  }

  reset() {
    // Resets only the managers, not the contract list
    this.stefaniniManagers.set([]);
    this.clientManagers.set([]);
  }
}