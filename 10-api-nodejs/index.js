//importações
const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');

//configuração do banco de dado
const sequelize = new Sequelize('db_projeto', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
});

//caracteristicas da tabela no banco de dados
const Cliente = sequelize.define('Cliente', {
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    telefone: { type: DataTypes.STRING, allowNull: false }
});


// Configurações da API foda

const api = express();
api.use(cors());
api.use(express.json());
const port = 3001;

//rota para criar um novo cliente
api.post('clientes', async (res, req) => {
    try {
        const { nome, email, telefone } = req.body
        const novoCliente = await Cliente.create({ nome, email, telefone })
        res.status(201).json({ 
            mensagem: "Cliente criado com sucesso",
        cliente: novoCliente
        })
    } catch (error) {
        res.status(500).json({mensagem: "Erro ao buscar os clientes!"})
    }
})

//iniciando o servidor e conectando ao banco de dados.

sequelize.sync().then(() => {
    api.listen(port, () => {
        console.log(`Servidor rodando em http://localhost:${port}`)
        console.log('Banco de dados conectado')
    })
})