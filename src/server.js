import express from 'express';

const app = express();
app.use(express.json());
const usuario = []

app.get('/', (req, res) => {
    return res.send('c ta na pagina principal');
});
app.get('/usuarios', (req, res) => {
    res.status(200).json(usuario);
});
app.post('/', (req, res) => {
    const { nome, idade } = req.body;
    console.log(req.body); 
    usuario.push({ nome, idade });
    res.status(201).send('usuario criado');
});

app.listen(3333, () => {
    console.log('servidor rodando na porta http://localhost:3333');
});