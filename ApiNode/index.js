const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const port = '3000';
app.set('port', port);

app.listen(port, () => {
    console.log(`API corriendo en http://localhost:${port}`);
});

app.get('/check', (req, res) => {
    res.send('Hola desde el SERVER DE NODE JS');
});


app.get('/info', (req, res) => {
    res.json({
        "Instancia": "Maquina 2 - Api 2",
        "Curso": "Seminario De Sistemas 1 A",
        "Grupo": "Grupo 7"
    });
});
