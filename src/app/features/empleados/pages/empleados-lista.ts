
import { Component, OnInit, inject, signal } from '@angular/core';

import { EmpleadoService } from '../services/empleado.service';
import { Empleado, EmpleadoRequest } from '../../../shared/models/empleado.model';
import { EmpleadoFormulario } from '../components/empleado-formulario/empleado-formulario';

@Component({
  selector: 'app-empleados-lista',
  standalone: true,
  imports: [EmpleadoFormulario],
  templateUrl: './empleados-lista.html',
  styleUrl: './empleados-lista.css'
})
export class EmpleadosLista implements OnInit {

  private empleadoService = inject(EmpleadoService);

  empleados = signal<Empleado[]>([]);
  cargando = signal(false);
  error = signal('');

  mostrarFormulario = signal(false);
  empleadoSeleccionado = signal<Empleado | null>(null);
  guardando = signal(false);

  eliminando = signal(false);
  mensajeErrorEliminacion = signal('');

  ngOnInit(): void {
    this.listarEmpleados();
  }

  listarEmpleados(): void {
    this.cargando.set(true);
    this.error.set('');

    this.empleadoService.listar().subscribe({
      next: (datos) => {
        this.empleados.set(datos);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al consultar empleados:', err);
        this.error.set('No fue posible cargar los empleados.');
        this.cargando.set(false);
      }
    });
  }

  abrirFormulario(): void {
    this.empleadoSeleccionado.set(null);
    this.mostrarFormulario.set(true);
  }

  editarEmpleado(empleado: Empleado): void {
    this.empleadoSeleccionado.set(empleado);
    this.mostrarFormulario.set(true);
  }

  cerrarFormulario(): void {
    this.mostrarFormulario.set(false);
    this.empleadoSeleccionado.set(null);
    this.error.set('');
  }

  guardarEmpleado(datos: EmpleadoRequest): void {
    this.guardando.set(true);
    this.error.set('');

    const empleado = this.empleadoSeleccionado();

    const solicitud = empleado
      ? this.empleadoService.actualizar(empleado.id, datos)
      : this.empleadoService.registrar(datos);

    solicitud.subscribe({
      next: () => {
        this.guardando.set(false);
        this.cerrarFormulario();
        this.listarEmpleados();
      },
      error: (err) => {
        console.error('Error al guardar empleado:', err);

        this.error.set(
          err.error?.mensaje || 'No fue posible guardar el empleado.'
        );

        this.guardando.set(false);
      }
    });
  }

  eliminarEmpleado(empleado: Empleado): void {

    const confirmar = window.confirm(
      `¿Estás seguro de eliminar al empleado ${empleado.nombre}?`
    );

    if (!confirmar) {
      return;
    }

    this.eliminando.set(true);
    this.mensajeErrorEliminacion.set('');

    this.empleadoService.eliminar(empleado.id).subscribe({
      next: () => {
        this.eliminando.set(false);
        this.listarEmpleados();
      },
      error: (err) => {
        console.error('Error al eliminar empleado:', err);

        this.mensajeErrorEliminacion.set(
          err.error?.mensaje || 'No fue posible eliminar el empleado.'
        );

        this.eliminando.set(false);
      }
    });
  }
}
