const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

app.post("/notas", (req, res) => {
    const { nome, notas } = req.body;

    if (!nome || !notas) {
        return res.status(400).json({
            error: "Nome e notas são obrigatórios"
        });
    }

    if (!Array.isArray(notas) || notas.length === 0) {
        return res.status(400).json({
            error: "Notas devem ser um array de números"
        });
    }

    const notasValidas = notas.map(Number);

    if (notasValidas.some(nota => isNaN(nota))) {
        return res.status(400).json({
            error: "Todas as notas devem ser números"
        });
    }

    const soma = notasValidas.reduce((acc, nota) => acc + nota, 0);
    const media = soma / notasValidas.length;

    const situacao = media >= 7 ? "Aprovado" : "Reprovado";

    res.json({
        nome,
        media: media.toFixed(2),
        situacao
    });
});



app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});