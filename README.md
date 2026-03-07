# 🎟️ AllpMys - Sistema de Gestão de Eventos

## **Atividade Final**

**Autores:** Leonardo Gomes, Kathleen Caroline Weiss

**Professor:** Fabrício Tonetto Londero

## 📌 Sobre o Projeto

O **EventMaster** é uma aplicação Full-Stack desenvolvida para conectar Organizadores e Participantes de eventos. O sistema permite a criação, gerenciamento e inscrição em eventos, contando com regras de negócios robustas no lado do servidor, como limite de vagas, controle de status de datas e bloqueio de duplicidades.

## 🛠️ Tecnologias Utilizadas

**Front-end:**

- Angular (v17+ com Standalone Components)
- TypeScript
- HTML5 & SCSS (Design Responsivo, Flexbox e CSS Transitions)
- RxJS (Gerenciamento de estados e requisições assíncronas)

**Back-end:**

- Node.js
- Express.js (Roteamento e API REST)
- Mongoose (Modelagem de dados)
- Cors & Dotenv

**Banco de Dados:**

- MongoDB (Hospedado via MongoDB Atlas)

---

## 🚀 Funcionalidades (Requisitos Atendidos)

### 👤 Autenticação e Perfis

- Cadastro e Login de usuários.
- Controle de acesso baseado em dois perfis: **Organizador** e **Participante**.

### 📅 Visão do Organizador (Dashboard)

- **CRUD de Eventos:** Criar, editar, listar e excluir os próprios eventos.
- Inserção de capa do evento via URL com preview dinâmico.
- Proteção contra criação de eventos duplicados (título e horário idênticos).
- Validação de data (bloqueio de agendamento no passado).

### 🎟️ Visão do Participante (Catálogo)

- Catálogo dinâmico com todos os eventos disponíveis.
- Filtros integrados: Busca por texto (Regex), categoria e ordenação por data.
- Sistema de Abas: Separação entre "Explorar Eventos" e "Minhas Inscrições".
- **Regras de Inscrição:** \* Inscrição e cancelamento em eventos.
    - Validação de limite máximo de vagas.
    - Bloqueio de múltiplas inscrições pelo mesmo usuário.

### ⚙️ Lógica Automatizada do Banco de Dados

- Cálculo automático do status do evento (`Futuro`, `Ocorrendo`, `Finalizado`) baseado na data/hora atual.

---

## 💻 Como executar o projeto localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.
- [Angular CLI](https://angular.io/cli) instalado globalmente (`npm install -g @angular/cli`).
- Uma string de conexão válida do MongoDB Atlas.

### Passo 1: Configurando o Back-end

1. no arquivo .env adicione o nome de usuario e a senha do banco
