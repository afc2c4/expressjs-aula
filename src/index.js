import express from 'express';

const app = express();


const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Ola Mundo! Minha Primeira API com Express!');
});
app.get('/produtos', (req, res) => {
    res.send('Meus produtos');
});
app.get('/usuarios', (req, res) => {
    res.send('Meus usuários');
});

app.get('/exemplo', (req, res) => {
        console.log("MEtodos");

    console.log(req.method);
        console.log("URL");


    console.log(req.url);

            console.log("Cabeçalho");

    console.log(req.headers);
        console.log("Query");

    console.log(req.query);
        console.log("Parametros");

    console.log(req.params);
        console.log("Corpo");

    console.log(req.body);

    res.send('Dados da requisicao logados no console do servidor!');
      

});

app.get('/resposta', (req, res) => {
     console.log("--- Metodos Res");

        res.send("MEnsagem Simples");
        
        res.send(2);

        res.json({mensagem:'Ola', status:'sucesso'});
        res.status(201).json({criado: true});
       // res.redirect('/outra-rota');
});


app.post('/usuarios', (req, res) => {
    res.send('Usuário Criado!');
});
app.post('/produtos', (req, res) => {
    res.send('Produto Criado!');
});

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em <http://localhost>:${PORT}`);
});