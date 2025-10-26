import { Component, OnInit } from '@angular/core';
import { ClienteService, Cliente } from '../../services/cliente.service';
import * as bootstrap from 'bootstrap';


@Component({
  selector: 'app-cliente-list',
  templateUrl: './cliente-list.component.html',
  styleUrls: ['./cliente-list.component.css']
})
export class ClienteListComponent implements OnInit {
  clientes: Cliente[] = [];
  username: string = 'admin';
  password: string = '1234';
  mensajeError: string = '';
  mensajeExito: string = '';

  idClienteAEliminar: number | null = null;
  modalRef: bootstrap.Modal | null = null;

  //editar cliente
  clienteEdit: Cliente = { nombre: '', fechaNacimiento: '', celular: '', correoElectronico: '' };
  modalEditRef: bootstrap.Modal | null = null;

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.clienteService.obtenerClientes(this.username, this.password).subscribe({
      next: (data) => {
        this.clientes = data;
        this.mensajeError = '';
      },
      error: (err) => {
        console.error(err);
        this.mensajeError = 'Error al cargar los clientes verifica tus credenciales o el servidor.';
      }
    });
  }

  abrirConfirmacion(id: number): void {
    this.idClienteAEliminar = id;
    const modalElement = document.getElementById('confirmModal');
    if (modalElement) {
      this.modalRef = new bootstrap.Modal(modalElement);
      this.modalRef.show();
    }
  }

  confirmarEliminacion(): void {
    if (this.idClienteAEliminar !== null) {
      this.clienteService.eliminarCliente(this.idClienteAEliminar, this.username, this.password).subscribe({
        next: () => {
          this.mensajeExito = 'Cliente eliminado correctamente.';
          this.mensajeError = '';
          this.cargarClientes();
          this.modalRef?.hide();
        },
        error: (err) => {
          console.error(err);
          this.mensajeError = 'No se pudo eliminar el cliente.';
          this.modalRef?.hide();
        }
      });
    }
  }
  abrirEdicion(cliente: Cliente): void {
    this.clienteEdit = { ...cliente }; 
    const modalElement = document.getElementById('editModal');
    if (modalElement) {
      this.modalEditRef = new bootstrap.Modal(modalElement);
      this.modalEditRef.show();
    }
  }
  actualizarCliente(): void {
  if (this.clienteEdit.id != null) {
    this.clienteService.editarCliente(
      this.clienteEdit.id, 
      this.clienteEdit, 
      this.username, 
      this.password
    ).subscribe({
      next: () => {
        this.mensajeExito = 'Cliente actualizado correctamente.';
        this.mensajeError = '';
        this.cargarClientes();
        this.modalEditRef?.hide();
      },
      error: (err) => {
        this.mensajeError = 'No se pudo actualizar el cliente.';
        console.error(err);
      }
    });
  }
}

}

