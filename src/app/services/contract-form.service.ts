import { Injectable, signal } from '@angular/core';
import { ClientManager, StefaniniManager } from '../models/manager.model';

/**
 * Service to manage the state of the new contract form.
 * It holds the form data temporarily while the user navigates
 * between the new contract screen and the add manager screens.
 */
@Injectable({
  providedIn: 'root',
})
export class ContractFormService {
  // Signals to hold the form state
  title = signal<string>('');
  margin = signal<number | null>(null);
  dueDate = signal<string>(this.getDefaultDueDate());
  stefaniniManagers = signal<StefaniniManager[]>([]);
  clientManagers = signal<ClientManager[]>([]);
  files = signal<File[]>([]);

  addStefaniniManager(manager: StefaniniManager) {
    this.stefaniniManagers.update((managers) => [...managers, manager]);
  }

  addClientManager(manager: ClientManager) {
    this.clientManagers.update((managers) => [...managers, manager]);
  }

  // Resets all form fields to their initial state.
  resetForm() {
    this.title.set('');
    this.margin.set(null);
    this.dueDate.set(this.getDefaultDueDate());
    this.stefaniniManagers.set([]);
    this.clientManagers.set([]);
    this.files.set([]);
  }

  /**
   * Calculates the default due date, which is one year from the current date.
   * @returns The date in 'YYYY-MM-DD' format.
   */
  private getDefaultDueDate(): string {
    const date = new Date();
    date.setFullYear(date.getFullYear() + 1);
    // Formats the date to YYYY-MM-DD for the date input
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}