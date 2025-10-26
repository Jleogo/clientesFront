import { Component } from '@angular/core';
import { ClienteService, Cliente } from '../../services/cliente.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-cliente-form',
  templateUrl: './cliente-form.component.html',
  styleUrls: ['./cliente-form.component.css']
})
export class ClienteFormComponent {
cliente: Cliente = {
    nombre: '',
    fechaNacimiento: '',
    celular: '',
    correoElectronico: ''
  };

  constructor(private clienteService: ClienteService) {}
  username: string = 'admin';
  password: string = '1234';
  esFechaValida(fecha: string): boolean {
    if (!fecha) return true; 
    const fechaInput = new Date(fecha);
    const hoy = new Date();
    return fechaInput <= hoy;
  }
  mensajeExito: string = '';
  mensajeError: string = '';
  onSubmit(clienteForm: NgForm) {
  // Validación de fecha
  if (!this.esFechaValida(this.cliente.fechaNacimiento)) {
    this.mensajeError = 'La fecha de nacimiento no puede ser mayor a hoy.';
    this.mensajeExito = '';
    return;
  }

  this.clienteService.crearCliente(this.cliente, this.username, this.password)
    .subscribe({
      next: (res) => {
        this.mensajeExito = 'Cliente creado con éxito';
        this.mensajeError = '';
        
        // Limpiar los datos del cliente
        this.cliente = { nombre: '', fechaNacimiento: '', celular: '', correoElectronico: '' };
        
        // Resetear el formulario y los estados de validación
        clienteForm.resetForm();
      },
      error: (err) => {
        this.mensajeError = 'Error al guardar el cliente: ' + (err.error?.message || err.message);
        this.mensajeExito = '';
      }
    });
}



  }

