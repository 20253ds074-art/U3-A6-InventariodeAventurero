const express = require('express');
const router = express.Router();

let inventario = [
    { id: 1, nombre: "Poción de vida", tipo: "CONSUMIBLE", cantidad: 5, valor: 50 },
    { id: 2, nombre: "Espada de hierro", tipo: "ARMA", cantidad: 1, valor: 250 },
    { id: 3, nombre: "Escudo de madera", tipo: "ARMADURA", cantidad: 1, valor: 100 }
];

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

// Genera el siguiente ID a partir del mayor ID existente
let siguienteId = Math.max(0, ...inventario.map(o => o.id)) + 1;

// GET /inventario -> devuelve todos los objetos
router.get('/', (req, res) => {
    res.json(inventario);
});

// POST /inventario -> agrega un nuevo objeto
router.post('/', (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body || {};

    if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
        return res.status(400).json({ mensaje: "El nombre es obligatorio" });
    }
    if (!TIPOS_VALIDOS.includes(tipo)) {
        return res.status(400).json({ mensaje: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });
    }
    if (typeof cantidad !== 'number' || !Number.isInteger(cantidad) || cantidad <= 0) {
        return res.status(400).json({ mensaje: "La cantidad debe ser un número entero mayor a cero" });
    }
    if (typeof valor !== 'number' || valor < 0) {
        return res.status(400).json({ mensaje: "El valor debe ser un número no negativo" });
    }

    const nuevoObjeto = {
        id: siguienteId++,
        nombre: nombre.trim(),
        tipo,
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);
    res.status(201).json(nuevoObjeto);
});

// PATCH /inventario/:id/usar -> usa una unidad del objeto
router.patch('/:id/usar', (req, res) => {
    const id = parseInt(req.params.id);
    const indice = inventario.findIndex(o => o.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensaje: "Objeto no encontrado" });
    }

    const objeto = inventario[indice];

    if (objeto.cantidad <= 0) {
        return res.status(400).json({ mensaje: "No se puede usar un objeto con cantidad cero" });
    }

    objeto.cantidad -= 1;

    if (objeto.cantidad === 0) {
        inventario.splice(indice, 1);
        return res.json({ mensaje: `Se usó la última unidad de ${objeto.nombre}, se eliminó del inventario`, objeto });
    }

    res.json({ mensaje: `Se usó una unidad de ${objeto.nombre}`, objeto });
});

module.exports = router;
