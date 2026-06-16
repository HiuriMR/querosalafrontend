# 📌 QueroSala

QueroSala é uma aplicação frontend para **gestão de salas corporativas**.  
Permite cadastrar salas, criar reservas, visualizar disponibilidade e acompanhar informações de clima em tempo real.

---

## 🚀 Funcionalidades

- 📊 **Dashboard** com resumo de salas, reservas e capacidade total.
- 🏢 **Gestão de Salas**: cadastrar, editar e excluir salas.
- 📅 **Reservas**: criar, editar e excluir reservas de salas.
- 🌤️ **Clima**: exibe temperatura atual, velocidade do vento e previsão de 7 dias.
- 🔔 **Feedback ao usuário** com toasts de sucesso/erro.
- 📱 **Responsividade**: interface adaptada para diferentes tamanhos de tela.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** → Estrutura das páginas.
- **CSS3** → Estilização com variáveis, grid e flexbox.
- **JavaScript (ES6+)** → Lógica da aplicação e integração com API.
- **Font Awesome** → Ícones.
- **Fetch API** → Comunicação com backend (`http://localhost:8080`).

---

## 📂 Estrutura de Pastas

```plaintext
QueroSala/
│
├── index.html              # Dashboard
├── pages/
│   ├── reservas.html        # Página de reservas
│   ├── salas.html           # Página de salas
│   └── clima.html           # Página de clima
│
├── css/
│   ├── reset.css            # Reset básico
│   ├── variables.css        # Variáveis de design
│   └── style.css            # Estilos principais
│
├── js/
│   ├── api.js               # Funções de integração com backend
│   ├── dashboard.js         # Lógica da página inicial
│   ├── reservas.js          # Lógica da página de reservas
│   ├── salas.js             # Lógica da página de salas
│   └── clima.js             # Lógica da página de clima
│
└── assets/
    └── logo.svg             # Logotipo
```

## ⚙️ Como Executar Localmente

1 - Clone este repositório:

git clone https://github.com/HiuriMR/querosalafrontend.git

2 - Abra o projeto em um servidor local (ex.: Live Server no VSCode).

3 - Certifique-se de que o backend está rodando em http://localhost:8080.

4 - Acesse no navegador:

 . index.html → Dashboard

 . pages/reservas.html → Reservas

 . pages/salas.html → Salas

 . pages/clima.html → Clima

## 🌍 Deploy em Produção

🔹 GitHub Pages
1 - Crie um repositório no GitHub e envie os arquivos do projeto.

2 - Vá em Settings > Pages.

3 - Configure a branch principal (main ou master) e a pasta raiz (/).

3 - O site ficará disponível em:

Código
https://github.com/HiuriMR/querosalafrontend.git

⚠️ Observação: GitHub Pages só serve arquivos estáticos. Se o backend estiver em localhost:8080, será necessário hospedar a API separadamente (Heroku, Render, Railway, etc.).

## 🔹 Vercel

1 - Instale a CLI da Vercel:
npm i -g vercel

2 - No diretório do projeto, rode:
vercel

3 - Siga as instruções para configurar.
4 - O site ficará disponível em um domínio gerado pela Vercel, ex.:
https://querosala.vercel.app

✅ Diferente do GitHub Pages, o Vercel permite configurar proxies para o backend, facilitando a integração.

## 📌 Próximos Passos

🔄 Criar componentes reutilizáveis (Card, Toast).
🎨 Expandir variáveis CSS para tipografia e espaçamento.
🛡️ Melhorar acessibilidade (aria-labels, contraste).
⚡ Adicionar estados de carregamento (loading spinners).
🚀 Evoluir para framework moderno (React/Vue) para maior escalabilidade.

👨‍💻 Autor
Projeto desenvolvido por Hiuri ✨