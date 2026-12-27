
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import { Empleado, EmpleadoRequest } from '../../../../shared/models/empleado.model';

@Component({
  selector: 'app-empleado-formulario',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './empleado-formulario.html',
  styleUrl: './empleado-formulario.css'
})
export class EmpleadoFormulario {

  private fb = inject(FormBuilder);

  @Input() empleado: Empleado | null = null;

  @Output() guardar = new EventEmitter<EmpleadoRequest>();

  @Output() cancelar = new EventEmitter<void>();

  formulario = this.fb.nonNullable.group({
    nombre: [
      '',
      [
        Validators.required,
        Validators.maxLength(120)
      ]
    ],
    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.maxLength(150)
      ]
    ]
  });

  ngOnChanges(): void {
    if (this.empleado) {
      this.formulario.patchValue({
        nombre: this.empleado.nombre,
        email: this.empleado.email
      });
    } else {
      this.formulario.reset({
        nombre: '',
        email: ''
      });
    }
  }

  enviarFormulario(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos: EmpleadoRequest = this.formulario.getRawValue();

    this.guardar.emit(datos);
  }

  cerrarFormulario(): void {
    this.cancelar.emit();
  }
}
