const { error } = require("console");
const express = require("express")
const fs = require("fs")
const path = require("path")

const app = express();

//configuração para servir arquivos estáticos na pasta pública
app.use(express.static(path.join(__dirname, "public")))

//Middle ware para processar dados JSON
app.use(express.json());

//Rota para a pagina inicial (index.html)
app.get("/", (req, res) => {
    res.sendFile((path.join(__dirname, "public", "contato.html")));
});

//Rota para envio do fomrulário 
app.post("/submit-form", (req, res) => {
    const dadosForm = req.body;
    const nomeArquivo = `formulario-Taca${dadosForm.nome}.json`;
    const caminhoArquivo = path.join(__dirname, "formularios", nomeArquivo);

    fs.writeFile(caminhoArquivo, JSON.stringify(dadosForm, null, 2), (error) => {
        if(error) {
            console.error("Eu ao salvar o arquivo:", error)
            return res.status(500).send("erro ao salvar o formulario ");
        }
        res.status(200).send("Formulário salvo com sucesso!!");
    });
});

//Inicia o servidor 
const   PORT = process.env.PORT || 5500
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}.`);
});