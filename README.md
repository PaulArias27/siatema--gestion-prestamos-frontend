
# Sistema de Gestión de Préstamos de Equipos — Frontend

Aplicación web desarrollada para la gestión de empleados, equipos y préstamos de equipos tecnológicos, como parte de la prueba técnica de Viamatica.

El frontend permite interactuar con los servicios REST desarrollados en Spring Boot, facilitando la administración de empleados mediante una interfaz web.

## Tecnologías utilizadas

- Angular 21
- TypeScript
- HTML5
- CSS3
- RxJS
- Angular Signals
- Reactive Forms
- HttpClient

## Requisitos previos

Para ejecutar el proyecto se necesita:

- Node.js 24 o superior.
- npm 11 o superior.
- Angular CLI 21.
- Backend de Gestión de Préstamos ejecutándose.
- Git.

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

### 2. Ingresar al proyecto

```bash
cd gestion-prestamos-frontend
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Ejecutar la aplicación

```bash
ng serve
```

La aplicación estará disponible en:

http://localhost:4200

## Configuración de conexión con el backend

La URL del backend se encuentra centralizada en:

`src/app/core/config/api.config.ts`

Configuración actual:

```typescript
export const API_CONFIG = {
  BASE_URL: 'http://localhost:8080/api'
};
```

El backend debe estar ejecutándose en el puerto 8080 para permitir la comunicación entre ambas aplicaciones.

El backend también tiene configurado CORS para permitir solicitudes desde `http://localhost:4200`.

## Estructura del proyecto

```text
src/app/
├── core/
│   ├── services/
│   ├── interceptors/
│   ├── guards/
│   └── config/
│       └── api.config.ts
│
├── shared/
│   ├── components/
│   ├── models/
│   └── pipes/
│
├── features/
│   ├── empleados/
│   │   ├── components/
│   │   │   └── empleado-formulario/
│   │   ├── pages/
│   │   │   └── empleados-lista/
│   │   └── services/
│   │       └── empleado.service.ts
│   │
│   ├── equipos/
│   └── prestamos/
│
├── app.config.ts
├── app.routes.ts
├── app.ts
└── app.html
```

## Funcionalidades implementadas

### Módulo de empleados

Se implementó la administración de empleados mediante operaciones CRUD:

- Listar empleados registrados.
- Registrar nuevos empleados.
- Editar información de empleados.
- Eliminar empleados.
- Validar campos obligatorios.
- Validar formato de correo electrónico.
- Mostrar mensajes de error provenientes del backend.
- Manejar respuestas de correo electrónico duplicado.

### Validaciones

Se utilizaron formularios reactivos de Angular para validar:

- Nombre obligatorio.
- Longitud máxima del nombre de 120 caracteres.
- Correo electrónico obligatorio.
- Formato válido del correo electrónico.
- Longitud máxima del correo de 150 caracteres.

### Manejo de estado

Se utilizaron Angular Signals para gestionar el estado de la interfaz, incluyendo:

- Lista de empleados.
- Indicadores de carga.
- Mensajes de error.
- Visualización del formulario.
- Empleado seleccionado para edición.
- Estado de las operaciones de guardado y eliminación.

## Funcionalidades pendientes

Debido al alcance y tiempo disponible para el desarrollo de la prueba técnica, quedaron pendientes las siguientes funcionalidades del frontend:

### 1. Módulo de equipos

El backend cuenta con el CRUD de equipos implementado, pero falta desarrollar su interfaz en Angular.

Se implementaría:

- Listado de equipos.
- Registro de equipos.
- Edición de equipos.
- Eliminación de equipos.
- Validación de códigos duplicados.
- Visualización de información del equipo.

### 2. Módulo de préstamos

El backend cuenta con las operaciones y reglas de negocio para gestionar préstamos, pero falta desarrollar su interfaz en Angular.

Se implementaría:

- Registro de préstamos.
- Selección de empleados y equipos disponibles.
- Visualización del historial de préstamos.
- Consulta de préstamos activos.
- Consulta de préstamos vencidos.
- Registro de devolución de equipos.
- Visualización del estado de cada préstamo.

### 3. Navegación y experiencia de usuario

Se completaría la navegación entre los módulos mediante Angular Router, incorporando una estructura visual común para toda la aplicación.

## ¿Cómo completaríamos las funcionalidades pendientes?

Para completar el frontend se seguiría una implementación modular, manteniendo la separación de responsabilidades:

**Módulo de equipos:**

1. Crear la interfaz `Equipo` y su correspondiente `EquipoRequest`.
2. Desarrollar `EquipoService` utilizando HttpClient.
3. Crear el componente de listado.
4. Crear el formulario reactivo para registrar y editar equipos.
5. Integrar las validaciones y el manejo de errores del backend.
6. Probar las operaciones CRUD.

**Módulo de préstamos:**

1. Crear las interfaces de solicitud y respuesta de préstamos.
2. Desarrollar `PrestamoService`.
3. Crear el formulario de registro de préstamos.
4. Integrar la consulta de empleados y equipos.
5. Desarrollar las vistas de préstamos activos, vencidos e historial.
6. Implementar el registro de devoluciones.
7. Validar las respuestas y reglas de negocio del backend.

Finalmente, se realizarían pruebas de integración entre Angular y Spring Boot para verificar el funcionamiento completo del sistema.

## Mejoras futuras

Se consideran las siguientes mejoras:

- Implementar autenticación y autorización de usuarios.
- Incorporar pruebas unitarias y de integración del frontend.
- Mejorar la experiencia de usuario con notificaciones y confirmaciones.
- Implementar paginación y filtros de búsqueda.
- Incorporar un panel de indicadores y estadísticas.
- Mejorar la configuración de entornos para desarrollo y producción.

## Estado del proyecto

| Módulo | Backend | Frontend |
|---|---|---|
| Empleados | Implementado | Implementado |
| Equipos | Implementado | Pendiente |
| Préstamos | Implementado | Pendiente |

