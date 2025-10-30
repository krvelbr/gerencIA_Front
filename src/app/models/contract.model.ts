import { ClientManager, StefaniniManager } from './manager.model';

export interface Contract {
  id: string;
  title: string;
  margin: number | null;
  dueDate: string;
  stefaniniManagers: StefaniniManager[];
  clientManagers: ClientManager[];
  files: string[];
}