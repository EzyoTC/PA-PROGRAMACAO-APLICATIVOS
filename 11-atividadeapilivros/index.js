// Importações
const express = require('express')
const cors = require('cors')
const { Sequelize, DataTypes } = require('sequelize')

// Configuração do banco de dados
const sequelize = new Sequelize('livros_js', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
})

// Características da tabela no banco de dados
const Livros = sequelize.define('Livros', {
    Titulo: { type: DataTypes.STRING, allowNull: false },
    Autor: { type: DataTypes.STRING, allowNull: false },
    Numero_de_paginas: { type: DataTypes.INTEGER, allowNull: false },
    Preco: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
})

// Configurações da API
const api = express()
api.use(cors())
api.use(express.json())

const port = 5000

// Cadastrar um novo livro
api.post('/livros', async (req, res) => {
    try {
        const { Titulo, Autor, Numero_de_paginas, Preco } = req.body
        const novoLivro = await Livros.create({ Titulo, Autor, Numero_de_paginas, Preco })
        res.status(201).json({
            mensagem: 'Livro cadastrado com sucesso!',
            livro: novoLivro
        })
    } catch (erro) {
        console.error('Erro ao cadastrar livro:', erro)
        res.status(400).json({ mensagem: 'Erro ao cadastrar novo livro' })
    }
})

// Buscar todos os livros no banco de dados
api.get('/livros', async (req, res) => {
    try {
        const todosOsLivros = await Livros.findAll()
        res.json(todosOsLivros)
    } catch (erro) {
        console.error('Erro ao buscar livros:', erro)
        res.status(500).json({ mensagem: 'Erro ao buscar os livros!' })
    }
})

// Iniciar o servidor e conectar ao banco de dados
sequelize.sync()
    .then(() => {
        console.log('Banco de dados conectado com sucesso.')
        api.listen(port, () => {
            console.log(`Servidor rodando em http://localhost:${port}`)
        })
    })
    .catch((erro) => {
        console.error('Erro ao conectar ao banco de dados:', erro)
    })