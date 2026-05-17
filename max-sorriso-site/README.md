# Max Sorriso — Landing Page

Landing page premium e responsiva para a clínica odontológica fictícia **Max Sorriso** (Franca/SP).
Foco em captação de pacientes via WhatsApp para tratamentos de implantes, lentes de contato dental, clareamento, alinhadores invisíveis e estética facial.

> ⚠️ Projeto **fictício** para fins de demonstração. Todos os depoimentos, números, CNPJ e dados de contato são exemplos genéricos.

---

## ✨ Stack

- **HTML5** semântico
- **CSS3** com variáveis customizadas, grid e flexbox
- **JavaScript** vanilla (sem dependências)
- **Google Fonts** — Cormorant Garamond + Inter
- Fotos de demonstração via [Unsplash](https://unsplash.com) (CDN)

Sem build, sem framework, sem npm. Deploy direto.

---

## 🎨 Identidade visual

| Token | Valor | Uso |
|---|---|---|
| Branco quente | `#F7F5F2` | Fundo principal |
| Azul petróleo | `#0E3B43` | Cor primária, headings em itálico |
| Verde suave | `#A8C5B5` | Detalhes, ícones, fundos suaves |
| Dourado | `#C9A86A` | Detalhes premium, CTAs secundárias |
| Tinta | `#0E2A2E` | Texto principal |

**Tipografia**

- *Cormorant Garamond* (display, itálicos editoriais)
- *Inter* (corpo, UI, navegação)

---

## 📁 Estrutura

```
.
├── index.html          # Página principal (8 seções + nav + footer)
├── assets/
│   ├── styles.css      # Tema e layout completo
│   └── main.js         # FAQ, menu mobile, reveal on scroll
├── vercel.json         # Configuração de deploy + headers
└── README.md
```

---

## 🧩 Seções

1. **Hero** — Promessa + CTA WhatsApp + prova social + marquee de serviços
2. **Serviços** — 6 cards (Implantes, Lentes, Clareamento, Alinhadores, Harmonização, Geral)
3. **Como funciona** — 4 passos + foto + citação clínica
4. **Atendimento inteligente no WhatsApp** — Diferenciais + mock de conversa em phone frame
5. **Benefícios** — Grid editorial 3×2
6. **Depoimentos** — 4 depoimentos fictícios marcados como exemplos
7. **FAQ** — 6 perguntas em accordion acessível
8. **CTA Final** — Bloco escuro com botão dourado
9. **Footer + botão flutuante de WhatsApp**

---

## 💬 WhatsApp

Todos os links de CTA apontam para `https://wa.me/5516999999999` com uma **mensagem pronta**, codificada por URL.
Para usar com um número real, faça find/replace global de `5516999999999` no arquivo `index.html`.

Exemplos de mensagens contextuais já configuradas:

- **Hero:** "Olá, gostaria de agendar uma avaliação na Max Sorriso."
- **Implantes:** "Quero saber mais sobre implantes."
- **Lentes:** "Quero saber mais sobre lentes de contato dental."
- **CTA Final:** "Olá, gostaria de agendar minha avaliação gratuita na Max Sorriso."

---

## 🚀 Deploy no Vercel

### Via CLI

```bash
npm i -g vercel
vercel
```

### Via Dashboard

1. Acesse [vercel.com/new](https://vercel.com/new)
2. Importe o repositório (ou arraste a pasta)
3. **Framework Preset:** Other
4. **Build Command:** *(em branco)*
5. **Output Directory:** *(em branco — root)*
6. Deploy ✅

O `vercel.json` já cuida de:

- Cache imutável para `/assets/*` (1 ano)
- Headers de segurança (`X-Content-Type-Options`, `Referrer-Policy`, etc.)
- URLs limpas (sem `.html` na barra)

---

## 🔧 Customização rápida

| Quero alterar… | Onde |
|---|---|
| Número de WhatsApp | `index.html` — buscar `5516999999999` |
| Cores da marca | `assets/styles.css` — bloco `:root` |
| Fontes | `<link>` do Google Fonts no `<head>` + `font-family` em `:root` |
| Imagens | URLs Unsplash dentro dos `background-image` ou troque por imagens locais em `assets/` |
| Telefone/endereço/email do footer | `index.html` — bloco `.footer` |

---

## 📱 Responsividade

- ≥ 960px — layout completo, 3 colunas
- 768–960px — navegação colapsa, grids 2 colunas
- < 560px — 1 coluna, menu hambúrguer, CTAs em largura total

Testado em iPhone SE (375px), iPhone 14 (390px), iPad (768px), Desktop (1440px+).

---

## ⚖️ Aviso legal

Conteúdo, marca e dados desta página são **fictícios** e usados apenas para fins de portfolio / demonstração de design. Não estão associados a nenhum profissional, clínica ou marca real.
