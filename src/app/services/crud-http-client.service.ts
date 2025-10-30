import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CrudHttpClientService<T> {
 // private baseUrl: string;

  constructor(private http: HttpClient, private baseUrl: string) {
    //URL base da API
    this.baseUrl = 'http://127.0.0.1:8000';
  }

  // Método para criar um novo item
  create(endpoint: string, data: T): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, data, this.getHttpOptions()).pipe(
      catchError(this.handleError<T>('create'))
    );
  }

  // Método para obter todos os itens
  getAll(endpoint: string): Observable<T[]> {
    return this.http.get<T[]>(`${this.baseUrl}/${endpoint}`, this.getHttpOptions()).pipe(
      catchError(this.handleError<T[]>('getAll', []))
    );
  }

  // Método para obter um item por ID
  getById(endpoint: string, id: number): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}/${endpoint}/${id}`, this.getHttpOptions()).pipe(
      catchError(this.handleError<T>('getById'))
    );
  }

  // Método para atualizar um item
  update(endpoint: string, id: number, data: T): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}/${id}`, data, this.getHttpOptions()).pipe(
      catchError(this.handleError<T>('update'))
    );
  }

  // Método para deletar um item
  delete(endpoint: string, id: number): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}/${id}`, this.getHttpOptions()).pipe(
      catchError(this.handleError<T>('delete'))
    );
  }

  // Método para obter opções de cabeçalho
  private getHttpOptions() {
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };
  }

  // Método para tratar erros
  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(`${operation} failed: ${error.message}`);
      return of(result as T);
    };
  }
}
