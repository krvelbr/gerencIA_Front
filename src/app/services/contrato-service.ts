import { Injectable, signal, Signal, WritableSignal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { CrudHttpClientService } from './crud-http-client.service';
import { Contrato } from '../models/contrato.model'; // Caminho corrigido para o modelo Contrato

@Injectable({
  providedIn: 'root'
})
export class ContratoService extends CrudHttpClientService<Contrato>{

  private static apiUrl = 'http://127.0.0.1:8000';
  private httpClient: HttpClient;

  //contracts: Signal<any[]> = signal([]);
  contracts = signal<any[]>([]);

  contract = signal<any[]>([]);
 
  contractDetailsSubject = new BehaviorSubject<any | null>(null);
  contractDetails$ = this.contractDetailsSubject.asObservable();
  currentDetails = signal<any | null>(null); 

  contractAttributesSubject = new BehaviorSubject<any | null>(null);
  contractAttributes$ = this.contractAttributesSubject.asObservable();
  //contractAttributes = signal<any | null>(null); 
  contractAttributes = signal<any[] | null>(null);

  fileDetailsSubject = new BehaviorSubject<any | null>(null);
  fileDetails$ = this.fileDetailsSubject.asObservable();
  currentFileDetails = signal<any>(null);

  idContratoSelecionadoSource = new BehaviorSubject<number | null>(null);
  idContratoSelecionado = this.idContratoSelecionadoSource.asObservable();

  mostrarTelaSource = new BehaviorSubject<boolean | null>(null);
  mostrarTela = this.mostrarTelaSource.asObservable();

  constructor(http: HttpClient) {
    super(http, ContratoService.getBaseUrl());
    this.httpClient = http; 
  }

  private static getBaseUrl(): string {
    return ContratoService.apiUrl;
  }

  atualizaIdContratoSelecionado(contractId: number) {
    this.idContratoSelecionadoSource.next(contractId);
    if(contractId === null){
      this.mostrarTelaSource.next(false);
     } else {
      this.mostrarTelaSource.next(true);
     }
  }

   getAllContrato(): Signal<any[]> {
    this.httpClient.get<any[]>(`${ContratoService.getBaseUrl()}/api/v1/indexes/2/contracts/`)
      .subscribe({
        next: (data) => {
          this.contracts.set(data);
          console.log('Contratos carregados:', data);
        },
        error: (error) => {
          console.error('Erro ao buscar contratos!', error);
        }
      });
    return this.contracts.asReadonly();
  }

  getAttributesContratoById(id: number): Signal<any[]> {
     console.log(`${ContratoService.getBaseUrl()}'/api/v1/contracts/${id}/attributes/`);
    this.httpClient.get<any[]>(`${ContratoService.getBaseUrl()}/api/v1/contracts/${id}/attributes/`)
      .subscribe({
        next: (data) => {
          this.contractAttributesSubject.next;
          this.contractAttributes.set(data);
          console.log('contractAttributes:', data);
        },
        error: (error) => {
          console.error(`Erro ao buscar contractAttributes com id ${id}!`, error);
        }
      });
    return this.contractAttributes.asReadonly();
  }
 
 /* 
  getAttributesContratoById(id: number): Observable<any[]> {
    return this.httpClient
      .get<any[]>(`${ContratoService.getBaseUrl()}/api/v1/contracts/${id}/attributes/`)
      .pipe(
        map((data) => {
          this.contract.set(data);
          console.log('Contrato carregado:', data);
          return data; // Retorna os dados para o Observable
        }),
        catchError((error) => {
          console.error(`Erro ao buscar contrato com id ${id}!`, error);
          // Você pode optar por retornar um Observable vazio ou relançar o erro
          throw error; // Ou return EMPTY; se preferir um Observable vazio
        })
      );
  }
 */
  getContratoById(id: number): Signal<any> {
    this.httpClient.get<any>(`${ContratoService.getBaseUrl()}/api/v1/contracts/${id}`)
      .pipe(
        tap(data => {
          this.contractDetailsSubject.next(data);
          // this.contractDetails.set(data); 
          console.log('this.contractAttributes: ',this.contractAttributes); 
        })
      )
      .subscribe({
        next: () => {
          console.log('Detalhes Contrato carregados com sucesso!');
          console.log('this.contractAttributes: ', this.contractAttributes);
        },
        error: (error) => {
          console.error('Erro ao buscar contratos!', error);
        }
      });
      return this.contractAttributes;
  }

  getContratoAttributesById(id: number): Signal<any> {
    this.httpClient.get<any>(`${ContratoService.getBaseUrl()}'/api/v1/contracts/${id}/attributes/`)
      .pipe(
        tap(data => {
          this.contractAttributesSubject.next(data);
          this.contractAttributes.set(data); 
          console.log('this.contractAttributes: ',this.contractAttributes); 
        })
      )
      .subscribe({
        next: () => {
          console.log('Detalhes Contrato carregados com sucesso!');
          console.log('this.contractAttributes: ', this.contractAttributes);
        },
        error: (error) => {
          console.error('Erro ao buscar contratos!', error);
        }
      });
      return this.contractAttributes;
  }

  getArquivosByContrato(id: number): Signal<any>  {
    this.httpClient.get<any>(`${ContratoService.getBaseUrl()}/api/v1/contracts/${id}/files/`)
    .pipe(
        tap(data => {
        this.fileDetailsSubject.next(data);
        this.currentFileDetails.set(data); 
        console.log('this.currentFileDetails: ', this.currentFileDetails); 
        console.log('valor de data em getArquivosByContrato: ', data); 
        })
      )
      .subscribe({
        next: () => {
        console.log('Arquivos de Contrato carregados com sucesso!');
        console.log('this.currentFileDetails: ', this.currentFileDetails);
        },
        error: (error) => {
        console.error('Erro ao buscar arquivos de contratos!', error);
        }
      });
      return this.currentFileDetails;
  }

  uploadFiles(id: number, version: number, file: File): Observable<any>  {
    const url = `${ContratoService.getBaseUrl()}/${id}/upload/${version}`;

    const formData: FormData = new FormData();
    formData.append('file', file, file.name);

    const headers = new HttpHeaders({
      'Accept': 'application/json'
    });
    return this.httpClient.post(url, formData, { headers });
  }

  initChat(id: number): Observable<any[]> {
    const url = `${ContratoService.getBaseUrl()}/api/v1/contracts/${id}/chat/init`;
    const headers = new HttpHeaders({
      'Accept': 'application/json'
    });
    return this.httpClient.post<any[]>(url, headers);
  }

  enviarMensagem(id: number, body: { message: string; type: string; created_at: string }): Observable<any[]> {
    const url = `${ContratoService.getBaseUrl()}/api/v1/contracts/${id}/chat/send_message`;
    return this.httpClient.post<any[]>(url, body);
  }

  getDetailsContrato(id: number): Observable<any[]> {
    return this.httpClient.get<any[]>(`${ContratoService.getBaseUrl()}'/api/v1/contracts/${id}/attributes/`);
  }

}
