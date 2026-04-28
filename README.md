<div align="center">

# Crypto*Dash*

**PT** · [EN](#english)

Live cryptocurrency market dashboard with auth, i18n, and real-time data.

![CryptoDash Preview](https://img.shields.io/badge/status-live-c0392b?style=flat-square) ![React](https://img.shields.io/badge/React-18-black?style=flat-square) ![Vite](https://img.shields.io/badge/Vite-5-black?style=flat-square) ![CoinGecko](https://img.shields.io/badge/API-CoinGecko-black?style=flat-square)

</div>

---

# Português

# Sobre

Dashboard de mercado de criptomoedas com dados em tempo real via [CoinGecko API](https://www.coingecko.com/api) — sem chave de API necessária.

Projeto desenvolvido para portfólio com foco em design editorial, arquitetura limpa e experiência de usuário.

# Funcionalidades

- **Autenticação** — cadastro e login com persistência local (localStorage)
- **Tabela de mercado** — top 20 moedas por market cap, ordenável por qualquer coluna
- **Painel de detalhe** — stats completos + gráfico histórico (24h, 7D, 1M, 1Y)
- **Troca de moeda** — USD, BRL, EUR
- **Internacionalização** — Português e Inglês
- **Auto-refresh** — dados atualizados a cada 60 segundos com cache local
- **Animação matrix** — canvas animado com tickers na tela de login

# Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | React 18 |
| Build | Vite 5 |
| Gráficos | Chart.js + react-chartjs-2 |
| Estilização | CSS Modules |
| API | CoinGecko (free tier, sem key) |
| Auth | LocalStorage (mock) |

# Estrutura

```
src/
├── components/
│   ├── AuthPage        # Tela de login/cadastro com canvas animado
│   ├── Header          # Masthead editorial + avatar dropdown
│   ├── MarketTable     # Tabela ordenável com skeleton loader
│   ├── CoinRow         # Linha individual da tabela
│   ├── DetailPanel     # Painel lateral com stats e gráfico
│   └── PriceChart      # Gráfico histórico de preços
├── hooks/
│   ├── useMarkets      # Fetch + polling + cache de mercado
│   └── useHistory      # Fetch + cache de histórico
├── lib/
│   ├── api.js          # Chamadas CoinGecko isoladas
│   ├── auth.js         # Lógica de autenticação (localStorage)
│   └── format.js       # Formatação de preço, %, volume
└── i18n.js             # Traduções PT/EN
```

# Como rodar

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/cryptodash.git
cd cryptodash

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173)

> **Nota:** O proxy do Vite resolve o CORS da CoinGecko em desenvolvimento automaticamente.

# Design

Estética editorial inspirada em publicações como NYT Cooking — fundo creme, tipografia Libre Baskerville, acento vermelho `#c0392b` como único ponto de cor.

---

# English

# About

Cryptocurrency market dashboard with real-time data via [CoinGecko API](https://www.coingecko.com/api) — no API key required.

Built as a portfolio project focused on editorial design, clean architecture, and user experience.

# Features

- **Authentication** — register and login with local persistence (localStorage)
- **Market table** — top 20 coins by market cap, sortable by any column
- **Detail panel** — full stats + price history chart (24h, 7D, 1M, 1Y)
- **Currency switcher** — USD, BRL, EUR
- **Internationalization** — Portuguese and English
- **Auto-refresh** — data updated every 60 seconds with local cache
- **Matrix animation** — animated canvas with falling tickers on login screen

### Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build | Vite 5 |
| Charts | Chart.js + react-chartjs-2 |
| Styling | CSS Modules |
| API | CoinGecko (free tier, no key) |
| Auth | LocalStorage (mock) |

# Project Structure

```
src/
├── components/
│   ├── AuthPage        # Login/register screen with animated canvas
│   ├── Header          # Editorial masthead + avatar dropdown
│   ├── MarketTable     # Sortable table with skeleton loader
│   ├── CoinRow         # Individual table row
│   ├── DetailPanel     # Side panel with stats and chart
│   └── PriceChart      # Price history chart
├── hooks/
│   ├── useMarkets      # Fetch + polling + market cache
│   └── useHistory      # Fetch + history cache
├── lib/
│   ├── api.js          # Isolated CoinGecko calls
│   ├── auth.js         # Auth logic (localStorage)
│   └── format.js       # Price, %, volume formatting
└── i18n.js             # PT/EN translations
```

# Getting Started

```bash
# Clone the repository
git clone https://github.com/seu-usuario/cryptodash.git
cd cryptodash

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

> **Note:** Vite's proxy automatically handles CoinGecko CORS in development.

# Design

Editorial aesthetic inspired by publications like NYT Cooking — cream background, Libre Baskerville typography, red accent `#c0392b` as the single color point.

---

<div align="center">

Feito com React + CoinGecko API

</div>
