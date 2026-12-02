# Origami Pagamentos S.A. — Website

Página institucional da Origami Pagamentos S.A., feita em **Next.js 16 + React 19 + TypeScript**.
Identidade laranja e preta (logótipo laranja `#EF680C`), tipografia Manrope e JetBrains Mono.

O site é gerado como **exportação estática** (pasta `out/`) e publicado no **Netlify**, com o formulário de contacto a funcionar através do **Netlify Forms**.

---

## 1. Correr no computador

Requisitos: **Node.js 20.9 ou superior**.

```bash
npm install
npm run dev
```

Abrir <http://localhost:3000>.

> Em local o formulário de contacto **não envia** pedidos (não há Netlify). Mostra uma mensagem a explicar isso.

Para gerar a versão final, como o Netlify faz:

```bash
npm run build      # gera a pasta out/
npm start          # serve a pasta out/ em http://localhost:3000
```

---

## 2. Editar textos

Todos os textos da página estão num só ficheiro: **`lib/content.ts`**.
Os títulos em dois tons são listas de duas partes: `["parte a branco", "parte a cinzento"]`.

**Fundador e Director-Geral:** nome, cargo e mensagem estão em `founder`, dentro de `lib/content.ts`. A foto é `public/fundador.jpg` (formato 4:5, 1040×1300 px); para trocar, substitua o ficheiro mantendo o nome.

Os valores que aparecem nas interfaces ilustrativas (montantes em Kz, nomes de lojas, números de cartão) estão nos componentes `components/Hero.tsx`, `components/Cards.tsx` e na barra de estado da Interoperabilidade (`interop.methods` em `lib/content.ts`).

---

## 3. Publicar: GitHub → Netlify

### GitHub

```bash
git init
git add .
git commit -m "Website Origami Pagamentos"
git branch -M main
git remote add origin https://github.com/<conta>/origami-pagamentos.git
git push -u origin main
```

### Netlify

1. Netlify → **Add new site → Import an existing project → GitHub** e escolher o repositório.
2. As definições já estão no `netlify.toml` (comando `npm run build`, pasta `out`, Node 22). Basta carregar em **Deploy**.
3. Cada `git push` para `main` volta a publicar o site automaticamente.

### Formulário de contacto (Netlify Forms)

- O formulário chama-se **`contacto`** e é detetado automaticamente no primeiro deploy.
- Ver pedidos: Netlify → o site → **Forms → contacto**.
- Receber por e-mail: **Site configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification**.
- Proteção anti-spam: campo isco (*honeypot*) `bot-field` já incluído.

### Domínio próprio

Netlify → **Domain management → Add a domain** e seguir as instruções de DNS.

---

## 4. Estrutura

```
public/
  fundador.jpg      foto do Fundador e Director-Geral
app/
  layout.tsx        metadados, fontes e estilos
  page.tsx          ordem das secções
  globals.css       todos os estilos (por secção)
  icon.svg          favicon (símbolo laranja)
components/
  Nav.tsx           navegação fixa + menu no telemóvel
  Hero.tsx          título, captura de e-mail e faixa halftone que encolhe ao fazer scroll
  Payments.tsx      Pagamentos: 3 colunas com ícones de pontos animados
  Interop.tsx       Interoperabilidade: fluxo meios de pagamento → Origami → destinos
  Cards.tsx         Cartões: 2 cards ilustrados + 3 cards pequenos
  About.tsx         Sobre a Origami: grelha com pilares, Missão e Visão
  Founder.tsx       Fundador e Director-Geral: foto com animação ao passar o rato
  Contact.tsx       Contacto: formulário com validação + paisagem halftone
  Footer.tsx        rodapé
  MobileCta.tsx     botão de contacto fixo no telemóvel
  Halftone.tsx      canvas de pontos laranja
  Scramble.tsx      texto que se baralha
  Sprite.tsx        logótipo e ícones SVG partilhados
lib/
  content.ts        TEXTOS DO SITE
  logo.ts           caminhos SVG do logótipo oficial (não editar)
  halftone.ts       motor dos padrões de pontos
  scramble.ts       efeito de texto baralhado
```

---

## 5. Notas

- Animações respeitam a preferência do sistema "reduzir movimento".
- Os padrões de pontos só animam quando estão visíveis no ecrã.
- Sem dependências externas em tempo de execução: as fontes são servidas pelo próprio site (`@fontsource`).
