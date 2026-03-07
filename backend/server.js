require("dotenv").config();
const dns = require("dns");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();
app.use(cors());
app.use(express.json());

mongoose
    .connect(process.env.MONGO_URI, {
        dbName: "Eventos",
    })
    .then(() => console.log("✅ MongoDB Conectado com sucesso!"))
    .catch((err) =>
        console.error("❌ Erro ao conectar no MongoDB:", err.message),
    );

app.get("/", (req, res) => res.send("API de Eventos Rodando!"));

const eventRoutes = require("./routes/eventRoutes");
app.use("/api/eventos", eventRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
