# CRUD de Productos — Programación IV

## Requisitos previos
- Node.js instalado
- MySQL corriendo localmente (PHPMYADMIN, XAMPP, WAMP, etc.)

## Pasos para correr el proyecto

### 1. Base de datos
Abrir MySQL y ejecutar el archivo `database.sql`:
```
mysql -u root -p < database.sql
```
O pegarlo directamente en phpMyAdmin.

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar la conexión (si es necesario)
Abrir `db.js` y ajustar usuario/contraseña de MySQL.

### 4. Correr el proyecto completo
```bash
npm run dev
```
Esto levanta el servidor Express (puerto 3001) y React (puerto 5173) al mismo tiempo.

Abrir el navegador en: **http://localhost:5173**

## Estructura del proyecto
```
proyecto-crud/
├── server.js          ← Servidor Express + rutas API
├── db.js              ← Conexión MySQL
├── database.sql       ← Script de la base de datos
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx         ← Componente principal
    ├── App.css         ← Estilos
    ├── api/
    │   └── productosApi.js  ← Llamadas al servidor
    └── components/
        ├── ProductoForm.jsx  ← Formulario crear/editar
        └── ProductoTabla.jsx ← Tabla de listado
```
