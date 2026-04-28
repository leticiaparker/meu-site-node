const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
        <h1>Página Inicial</h1>
        <p>Bem-vindo ao meu site em Node.js!</p>
    `);
});

app.get('/sobre', (req, res) => {
    res.send(`
        <h1>Sobre</h1>
        <p>Esta é a página sobre o projeto.</p>
    `);
});

app.get('/contato', (req, res) => {
    res.send(`
        <h1>Contato</h1>
        <p>Email: contato@exemplo.com</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});