const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

// ==========================================
// ROTAS DO ORGANIZADOR
// ==========================================
router.post("/", async (req, res) => {
    try {
        const { titulo, dataHora, organizadorId } = req.body;
        const eventoExistente = await Event.findOne({
            titulo,
            dataHora,
            organizadorId,
        });
        // Filtro Dinâmico: Usa Regex para buscar palavras-chave tanto no título quanto na descrição ignorando maiúsculas/minúsculas
        if (eventoExistente) {
            return res.status(400).json({
                erro: "Você já possui um evento cadastrado com este mesmo título e horário.",
            });
        }
        const novoEvento = new Event(req.body);
        await novoEvento.save();
        res.status(201).json(novoEvento);
    } catch (error) {
        res.status(400).json({ erro: "Erro ao criar evento", detalhes: error });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const eventoAtualizado = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: "after" },
        );
        res.json(eventoAtualizado);
    } catch (error) {
        res.status(400).json({ erro: "Erro ao atualizar evento" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        await Event.findByIdAndDelete(req.params.id);
        res.json({ mensagem: "Evento excluído com sucesso" });
    } catch (error) {
        res.status(400).json({ erro: "Erro ao excluir evento" });
    }
});

// 1. Listar TODOS os eventos (Com filtros)
router.get("/", async (req, res) => {
    try {
        const { texto, categoria, ordemData } = req.query;
        let query = {};

        if (
            texto &&
            texto.trim() !== "" &&
            texto !== "undefined" &&
            texto !== "null"
        ) {
            query.$or = [
                { titulo: { $regex: texto, $options: "i" } },
                { descricao: { $regex: texto, $options: "i" } },
            ];
        }
        if (
            categoria &&
            categoria.trim() !== "" &&
            categoria !== "undefined" &&
            categoria !== "null"
        ) {
            query.categoria = categoria;
        }

        const sortOrder = ordemData === "desc" ? -1 : 1;
        const eventos = await Event.find(query).sort({ dataHora: sortOrder });
        res.json(eventos);
    } catch (error) {
        res.status(500).json({ erro: "Erro ao buscar eventos" });
    }
});

// 2. Buscar UM ÚNICO evento
router.get("/:id", async (req, res) => {
    try {
        const evento = await Event.findById(req.params.id);

        if (!evento) {
            console.log("❌ Evento não encontrado no banco.");
            return res
                .status(404)
                .json({ erro: "Evento não encontrado no banco de dados." });
        }

        res.json(evento); // Retorna o evento encontrado
    } catch (error) {
        console.error("❌ Erro ao buscar detalhes:", error.message);
        res.status(400).json({
            erro: "ID de evento inválido ou mal formatado.",
        });
    }
});

// 3. Inscrever-se em um evento
router.post("/:id/inscrever", async (req, res) => {
    try {
        const evento = await Event.findById(req.params.id);
        const { usuarioId } = req.body;

        if (!evento)
            return res.status(404).json({ erro: "Evento não encontrado." });

        // Regra 1: Já está inscrito?
        if (evento.inscritos.includes(usuarioId)) {
            return res
                .status(400)
                .json({ erro: "Você já está inscrito neste evento." });
        }
        // Regra 2: Lotou?
        if (evento.inscritos.length >= evento.vagasTotais) {
            return res
                .status(400)
                .json({ erro: "As vagas para este evento estão esgotadas." });
        }

        evento.inscritos.push(usuarioId);
        await evento.save();
        console.log(`🎉 Usuário inscrito no evento ${evento.titulo}!`);
        res.json({ mensagem: "Inscrição realizada com sucesso!", evento });
    } catch (error) {
        res.status(500).json({ erro: "Erro interno ao realizar inscrição" });
    }
});

// 4. Cancelar Inscrição
router.post("/:id/cancelar-inscricao", async (req, res) => {
    try {
        const evento = await Event.findById(req.params.id);
        const { usuarioId } = req.body;

        if (!evento)
            return res.status(404).json({ erro: "Evento não encontrado." });

        // Remove o ID do usuário do array de inscritos
        evento.inscritos = evento.inscritos.filter(
            (id) => id.toString() !== usuarioId,
        );
        await evento.save();
        console.log(
            `👋 Usuário cancelou inscrição no evento ${evento.titulo}.`,
        );
        res.json({ mensagem: "Inscrição cancelada com sucesso!", evento });
    } catch (error) {
        res.status(500).json({ erro: "Erro ao cancelar inscrição" });
    }
});

module.exports = router;
