# 🚀 API Restful - Gestão de Seleções (Node.js + MySQL)

![GitHub repo size](https://img.shields.io/github/repo-size/luisFernandoJv/NOME-DO-REPO?style=for-the-badge)
![Language](https://img.shields.io/badge/Node.js-20.x-green?style=for-the-badge)
![Database](https://img.shields.io/badge/MySQL-8.0-blue?style=for-the-badge)

## 💻 Sobre o Projeto

Esta API foi desenvolvida para gerenciar dados de seleções de futebol (CRUD completo), aplicando conceitos sólidos de **Engenharia de Software**. O objetivo principal foi implementar uma arquitetura escalável desacoplando as regras de negócio do acesso a dados.

**Destaques Técnicos:**

- **Repository Pattern:** Camada de acesso a dados isolada dos Controllers.
- **Arquitetura em Camadas (MVC):** Separação clara de responsabilidades (Routes -> Controllers -> Repositories -> Database).
- **Clean Code:** Uso de Promises, Async/Await e tratamento de erros padronizado.
- **Segurança:** Variáveis de ambiente (.env) para proteção de credenciais sensíveis.

## 🛠 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL (com driver `mysql2`)
- **Design Pattern:** Singleton (na conexão do banco) & Repository Pattern.
- **Ferramentas:** Nodemon, Dotenv.

## ⚙️ Arquitetura

O projeto segue a seguinte estrutura de pastas para garantir manutenibilidade:

src/
├── app/
│ ├── controllers/ # Lógica de entrada e saída (Request/Response)
│ ├── repositories/ # Lógica de acesso ao Banco de Dados (SQL)
│ └── database/ # Configuração de conexão e Singleton
├── server.js # Entry point do servidor
└── app.js # Configuração do Express e Rotas
