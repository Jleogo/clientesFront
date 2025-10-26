import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Cliente {
  id?: number;
  nombre: string;
  fechaNacimiento: string;
  celular: string;
  correoElectronico: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private apiUrl = 'http://localhost:8082/api/clientes';

  constructor(private http: HttpClient) {}

  private getHeaders(username: string, password: string): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Basic ' + btoa(`${username}:${password}`)
    });
  }

  crearCliente(cliente: Cliente, username: string, password: string): Observable<Cliente> {
    const headers = this.getHeaders(username, password);
    return this.http.post<Cliente>(this.apiUrl, cliente, { headers });
  }

  obtenerClientes(username: string, password: string): Observable<Cliente[]> {
    const headers = this.getHeaders(username, password);
    return this.http.get<Cliente[]>(this.apiUrl, { headers, withCredentials: true });
  }

  eliminarCliente(id: number, username: string, password: string): Observable<void> {
    const headers = this.getHeaders(username, password);
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
  }

  editarCliente(id: number, cliente: Cliente, username: string, password: string): Observable<Cliente> {
    const headers = this.getHeaders(username, password);
    return this.http.put<Cliente>(`${this.apiUrl}/${id}`, cliente, { headers });
  }
}
