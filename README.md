# ☕ Cafetería Nanacao API - Testing Challenge

Este repositorio contiene la solución a un desafío técnico enfocado en el **Testing de Integración** para una API REST construida con Express.js.

El objetivo principal fue asegurar la calidad del código mediante la creación de pruebas automatizadas utilizando **Jest** y **Supertest**, cubriendo los diferentes métodos HTTP (GET, POST, PUT, DELETE) y manejando casos de borde como códigos de error 400 y 404.

## 📋 Requerimientos del Desafío

Se desarrollaron tests para cumplir con los siguientes escenarios:

1.  **GET /cafes**: Verificar que devuelva status `200` y un arreglo (array) con al menos un objeto.
2.  **DELETE /cafes/:id**: Comprobar que devuelve un código `404` al intentar eliminar un ID inexistente (incluyendo manejo de autorización).
3.  **POST /cafes**: Probar la creación de un nuevo recurso, asegurando el código `201`.
4.  **PUT /cafes/:id**: Verificar que devuelve status `400` si el ID del parámetro no coincide con el del payload.

## 🛠️ Tecnologías Utilizadas

* **Node.js**: Entorno de ejecución.
* **Express**: Framework para el servidor web.
* **Jest**: Framework de testing.
* **Supertest**: Librería para simular peticiones HTTP a la API.
# coffee-shop-api-testing
