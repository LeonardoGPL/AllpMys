const mongoose = require("mongoose");

// Define a estrutura e as regras de validação (required) para os documentos inseridos no MongoDB
const EventSchema = new mongoose.Schema(
    {
        titulo: { type: String, required: true },
        descricao: { type: String, required: true },
        dataHora: { type: Date, required: true },
        local: { type: String, required: true },
        categoria: { type: String, required: true },
        vagasTotais: { type: Number, required: true },
        // Relacionamento NoSQL: Armazena um array de ObjectIds referenciando o model 'User'
        // Isso permite saber exatamente quem são os participantes inscritos
        inscritos: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
        imagemUrl: { type: String },
        organizadorId: { type: String, required: true },
    },
    // Timestamps geram automaticamente os campos 'createdAt' e 'updatedAt'
    { timestamps: true },
);

// Propriedade calculada em tempo de execução. Não ocupa espaço no banco de dados.
// Compara a data do evento com a data atual do servidor para definir o status.
EventSchema.virtual("status").get(function () {
    const agora = new Date();
    const dataEvento = new Date(this.dataHora);
    const dataFim = new Date(dataEvento.getTime() + 4 * 60 * 60 * 1000);

    if (agora < dataEvento) return "Futuro";
    if (agora >= dataEvento && agora <= dataFim) return "Ocorrendo";
    return "Finalizado";
});

// Força o Mongoose a incluir as propriedades virtuais quando converter o documento para JSON (para enviar ao Front-end)
EventSchema.set("toJSON", { virtuals: true });
// O terceiro parâmetro 'eventos' obriga o Mongoose a usar esta coleção exata no MongoDB Atlas
module.exports = mongoose.model("Event", EventSchema);
