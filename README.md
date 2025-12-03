# Sistema de Registro de Estudiantes (KDO CRUD)

Este proyecto es una aplicación web moderna para la gestión de inscripciones de estudiantes de artes marciales. Permite realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) completas sobre los registros de estudiantes.

## 🚀 Tecnologías Utilizadas

El proyecto está construido con un stack tecnológico moderno y robusto:

### Frontend Core

- **[React](https://react.dev/)**: Biblioteca principal para la construcción de la interfaz de usuario.
- **[TypeScript](https://www.typescriptlang.org/)**: Superset de JavaScript que añade tipado estático para mayor seguridad y mejor experiencia de desarrollo.
- **[Vite](https://vitejs.dev/)**: Entorno de desarrollo y empaquetador ultrarrápido.

### UI & Estilos

- **[Material UI (MUI) v6](https://mui.com/)**: Biblioteca de componentes de React para un diseño moderno y consistente.
- **@emotion/react & @emotion/styled**: Motor de estilos para MUI.
- **MUI Icons**: Iconos vectoriales para la interfaz.
- **Diseño Responsivo**: Adaptable a dispositivos móviles y de escritorio.

### Gestión de Estado y Datos

- **[TanStack Query (React Query)](https://tanstack.com/query/latest)**: Gestión potente del estado asíncrono, caché y sincronización con la API.

### Características Adicionales

- **Modo Oscuro/Claro**: Sistema de temas persistente (localStorage) con cambio dinámico de paleta de colores.
- **Validación de Formularios**: Manejo de estados de carga, éxito y error en formularios.

## ✨ Funcionalidades

- **Registro de Estudiantes**: Formulario completo con validación de campos.
- **Listado de Estudiantes**: Visualización en tarjetas con indicadores visuales de grado (color de cinturón).
- **Edición**: Capacidad de modificar los datos de cualquier estudiante registrado.
- **Eliminación**: Borrado de registros con modal de confirmación para evitar acciones accidentales.
- **Indicadores Visuales**:
  - Colores de cinturón dinámicos.
  - Modo oscuro optimizado con alto contraste.

## 🛠️ Instalación y Ejecución

1.  **Clonar el repositorio**

    ```bash
    git clone <url-del-repositorio>
    cd kdoCrud
    ```

2.  **Instalar dependencias**

    ```bash
    pnpm install
    # o
    npm install
    ```

3.  **Ejecutar el servidor de desarrollo**

    ```bash
    pnpm dev
    # o
    npm run dev
    ```

4.  **Abrir en el navegador**
    La aplicación estará disponible en `http://localhost:5173` (o el puerto que indique la consola).

## 🔌 API Backend

La aplicación espera una API REST corriendo en `http://localhost:3000/inscripciones` para realizar las operaciones de persistencia de datos.
