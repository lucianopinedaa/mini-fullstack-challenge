Mini Fullstack Challenge – Production Orders

Este repositorio contiene la implementación del desafío técnico solicitado, desarrollada con un backend en NestJS y un frontend en Next.js + React + Ant Design.
El objetivo fue construir un flujo completo para la gestión de Production Orders, incluyendo creación, listado, validaciones, pruebas unitarias y una interfaz limpia y funcional.

Tecnologías Utilizadas:
Backend (NestJS)
    NestJS con TypeScript
    API REST con endpoints POST y GET
    Almacenamiento en memoria (sin base de datos)
    Validación con class-validator
    Generación de UUID utilizando crypto.randomUUID()
    Pruebas unitarias mediante Jest

Frontend (Next.js + React)
    Next.js con TypeScript
    Ant Design para la construcción de la interfaz
    Manejo de estado, validaciones y comunicación con la API
    Diseño minimalista basado en tonos celeste claro
    Página única con formulario y tabla de órdenes

Características Implementadas
    Creación de órdenes de producción

    El formulario permite ingresar:
        reference
        product
        quantity
         dueDate

    El backend completa:
        id (UUID)
        status: "planned"
        createdAt

Listado de órdenes
La interfaz presenta una tabla que muestra todas las órdenes almacenadas en memoria.

Validaciones
El backend valida:
    Campos requeridos no vacíos
    quantity como entero positivo
    Formato de fecha ISO válido

Pruebas
Se incluye una prueba unitaria para el servicio del backend:
    Crea una orden y verifica que luego aparezca en el listado.

Estructura del Proyecto
.
├── backend/     # NestJS: API, validaciones y tests
└── frontend/    # Next.js + React + Ant Design

Instrucciones de Ejecución
    Backend
        cd backend
        npm install
        npm run start:dev

El backend estará disponible en:
http://localhost:3001/api/production-orders

    Pruebas:
        npm test

    Frontend
        cd frontend
        npm install
        npm run dev

El frontend estará disponible en:
http://localhost:3000