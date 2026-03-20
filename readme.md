# 🎧 Podcast API

Uma API simples construída com Node.js e TypeScript para listar episódios de podcasts e filtrar episódios pelo nome do podcast.

---

## 📌 Objetivo

Fornecer endpoints HTTP para:

* Listar todos os episódios disponíveis
* Filtrar episódios por nome do podcast

A API segue uma arquitetura em camadas (Controller → Service → Repository), separando responsabilidades e facilitando manutenção e escalabilidade.

---

## ⚙️ Tecnologias Utilizadas

* Node.js (HTTP nativo)
* TypeScript
* TSX (execução em desenvolvimento)
* TSUP (build)

---

## 📁 Estrutura do Projeto

```
src/
├── controllers/        # Camada de entrada (HTTP)
├── models/             # Interfaces e contratos
├── repositories/       # Acesso aos dados (JSON)
├── routes/             # Definição de rotas
├── services/           # Regras de negócio
├── utils/              # Constantes e utilidades
├── app.ts              # Roteamento principal
└── server.ts           # Inicialização do servidor
```

### 🔎 Descrição das Camadas

#### Controllers

Responsáveis por:

* Receber requisições HTTP
* Chamar os services
* Retornar respostas formatadas

#### Services

Contêm a lógica de negócio:

* Processamento de dados
* Definição de status HTTP

#### Repositories

Camada de acesso a dados:

* Leitura do arquivo `podcasts.json`
* Filtragem dos dados

#### Models

Interfaces que definem o formato dos dados:

* `PodcastModel`
* `PodcastTransferModel`

#### Utils

Constantes reutilizáveis:

* Métodos HTTP
* Status codes
* Content types

---

## 🚀 Como Executar o Projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Rodar em ambiente de desenvolvimento

```bash
npm run start:dev
```

### 3. Rodar em modo watch

```bash
npm run start:watch
```

### 4. Build e execução

```bash
npm run dist
npm run start:dist
```

---

## 🌐 Variáveis de Ambiente

Arquivo `.env`:

```
PORT=3000
```

---

## 📡 Endpoints

### 🔹 Listar todos os episódios

```
GET /api/list
```

#### Resposta:

```json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "categories": ["fitness", "bodybuilder"]
  }
]
```

---

### 🔹 Filtrar episódios por podcast

```
GET /api/episodes?p=flow
```

#### Query Params:

| Parâmetro | Tipo   | Descrição       |
| --------- | ------ | --------------- |
| p         | string | Nome do podcast |

---

## 🔁 Fluxo da Requisição

```
Client → app.ts → Controller → Service → Repository → JSON
```

1. `app.ts` identifica rota e método
2. Controller recebe a requisição
3. Service aplica regras de negócio
4. Repository acessa os dados
5. Response é retornado em JSON

---

## 📦 Exemplo de Dados

Os dados são armazenados em:

```
src/repositories/podcasts.json
```

## 📄 Licença

ISC

---

## 👨‍💻 Autor

Projeto desenvolvido para fins de estudo e prática de arquitetura de APIs.
