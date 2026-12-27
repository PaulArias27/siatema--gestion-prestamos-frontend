
import { Component, OnInit, inject, signal } from '@angular/core';

import { EmpleadoService } from '../services/empleado.service';
import { Empleado } from '../../../shared/models/empleado.model';

@Component({
  selector: 'app-empleados-lista',
  standalone: true,
  templateUrl: './empleados-lista.html',
  styleUrl: './empleados-lista.css'
})
export class EmpleadosLista implements OnInit {

  private empleadoService = inject(EmpleadoService);

  empleados = signal<Empleado[]>([]);
  cargando = signal(false);
  error = signal('');

  ngOnInit(): void {
    this.listarEmpleados();
  }

  listarEmpleados(): void {
    this.cargando.set(true);
    this.error.set('');

    this.empleadoService.listar().subscribe({
      next: (datos) => {
        console.log('Empleados recibidos:', datos);

        this.empleados.set(datos);
        this.cargando.set(false);

        console.log('Total empleados:', this.empleados().length);
      },
      error: (err) => {
        console.error('Error al consultar empleados:', err);

        this.error.set('No fue posible cargar los empleados.');
        this.cargando.set(false);
      }
    });
  }
}
