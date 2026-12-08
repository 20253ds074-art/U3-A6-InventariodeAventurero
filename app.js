const express = require('express');
const inventarioRouter = require('./routes/inventario');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/inventario', inventarioRouter);

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
