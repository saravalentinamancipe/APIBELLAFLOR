// API de Bella Flor: productos y carrito
// Evidencia AA5 - Aprendiz: Sara Valentina Mancipe

const express = require('express');

const app = express();
const puerto = 3000;

// Middleware: convierte el JSON recibido en objeto (req.body)
app.use(express.json());

// Datos en memoria: catálogo de productos
const productos = [
    { id: 1, nombre: 'Cilindro de 24 rosas', precio: 90000, imagen: '/img/cilindro de 24 rosas.png', destacado: true },
    { id: 2, nombre: 'Cilindro de 48 rosas', precio: 130000, imagen: '/img/cilindro48.png', destacado: true },
    { id: 3, nombre: 'Cilindro de 72 rosas', precio: 180000, imagen: '/img/cilindro72.png', destacado: false }
];

// Datos en memoria: carrito de compras
let carrito = [];

// Valida que el cuerpo tenga nombre y un precio numérico
function productoValido(cuerpo) {
    return Boolean(cuerpo && cuerpo.nombre && typeof cuerpo.precio === 'number');
}

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('API de Bella Flor funcionando');
});

// PÁGINA PRINCIPAL: productos destacados
app.get('/api/destacados', (req, res) => {
    res.status(200).json(productos.filter((item) => item.destacado));
});

// CATÁLOGO: listar todos los productos
app.get('/api/productos', (req, res) => {
    res.status(200).json(productos);
});

// CATÁLOGO: crear un producto nuevo
app.post('/api/productos', (req, res) => {
    if (!productoValido(req.body)) {
        return res.status(400).json({ mensaje: 'Debe enviar nombre y precio numerico' });
    }
    const nuevo = {
        id: Date.now(),
        nombre: req.body.nombre,
        precio: req.body.precio,
        imagen: req.body.imagen || '',
        destacado: false
    };
    productos.push(nuevo);
    return res.status(201).json(nuevo);
});

// CARRITO: ver el carrito y el total
app.get('/api/carrito', (req, res) => {
    const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
    res.status(200).json({ items: carrito, total });
});

// CARRITO: agregar un producto (si ya está, suma cantidad)
app.post('/api/carrito', (req, res) => {
    const producto = productos.find((item) => item.id === req.body.idProducto);
    if (!producto) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }
    const enCarrito = carrito.find((item) => item.id === producto.id);
    if (enCarrito) {
        enCarrito.cantidad += 1;
    } else {
        carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: 1 });
    }
    return res.status(201).json({ mensaje: 'Producto agregado al carrito' });
});

// CARRITO: quitar un producto
app.delete('/api/carrito/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!carrito.some((item) => item.id === id)) {
        return res.status(404).json({ mensaje: 'El producto no esta en el carrito' });
    }
    carrito = carrito.filter((item) => item.id !== id);
    return res.status(200).json({ mensaje: 'Producto eliminado del carrito' });
});

app.listen(puerto, () => {
    console.log('Servidor escuchando en http://localhost:' + puerto);
});