// backend/routes/authRoutes.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Rota de Cadastro (Registro)
router.post("/registro", async (req, res) => {
    try {
        const { nome, email, senha, perfil } = req.body;

        // Verifica se o email já existe
        const usuarioExiste = await User.findOne({ email });
        if (usuarioExiste) {
            return res.status(400).json({ erro: "Email já cadastrado." });
        }

        const novoUsuario = new User({ nome, email, senha, perfil });
        await novoUsuario.save();

        res.status(201).json({
            mensagem: "Usuário criado com sucesso!",
            usuario: novoUsuario,
        });
    } catch (error) {
        res.status(500).json({ erro: "Erro ao registrar usuário" });
    }
});

// Rota de Login
router.post("/login", async (req, res) => {
    try {
        const { email, senha } = req.body;

        // Busca o usuário pelo email
        const usuario = await User.findOne({ email });

        // Verifica se achou e se a senha bate
        if (!usuario || usuario.senha !== senha) {
            return res.status(401).json({ erro: "Email ou senha inválidos." });
        }

        // Retorna os dados do usuário
        res.json({
            _id: usuario._id,
            nome: usuario.nome,
            email: usuario.email,
            perfil: usuario.perfil,
        });
    } catch (error) {
        res.status(500).json({ erro: "Erro ao fazer login" });
    }
});

module.exports = router;
