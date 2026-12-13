# API Bella Flor

Servicios web del proyecto formativo Bella Flor.
Tecnologías: Node.js y Express. Datos en memoria. Pruebas con Postman.
Aprendiz: Sara Valentina Mancipe

## Ejecución
1. `npm install`
2. `npm run dev`
3. El servicio queda en http://localhost:3000

## Documentación de los servicios

| Módulo | Método y ruta | Descripción | Body (JSON) | Respuestas |
|---|---|---|---|---|
| Página principal | GET /api/destacados | Lista los productos destacados | - | 200 |
| Catálogo | GET /api/productos | Lista todos los productos | - | 200 |
| Catálogo | POST /api/productos | Crea un producto | nombre, precio (número), imagen (opcional) | 201, 400 |
| Carrito | GET /api/carrito | Muestra los items y el total | - | 200 |
| Carrito | POST /api/carrito | Agrega un producto al carrito | idProducto (número) | 201, 404 |
| Carrito | DELETE /api/carrito/:id | Quita un producto del carrito | - | 200, 404 |

## Ejemplo: agregar al carrito
POST http://localhost:3000/api/carrito
{ "idProducto": 1 }