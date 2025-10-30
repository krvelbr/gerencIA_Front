export interface Manager {
  name: string;
  email: string;
  isOwner: boolean;
}

export interface StefaniniManager extends Manager {
  phone: string;
  cell: string;
}

export interface ClientManager extends Manager {
  phone: string;
  // 'temperament' is a specific property for client managers
  temperament: 'Calmo' | 'Analítico' | 'Expressivo' | 'Afável' | string;
}