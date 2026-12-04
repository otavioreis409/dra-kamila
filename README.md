# Site — Dra. Kamilla Mori

Site estático, mobile-first, em português brasileiro. Sem build, sem framework, sem dependências
obrigatórias (só Google Fonts, opcional — o site funciona sem ele, com as fontes de fallback).

## Arquivos

```
kamilla-mori/
├── index.html          página única com todas as seções
├── css/estilo.css      tokens em :root + todo o CSS
├── js/main.js          menu mobile, reveal, links de WhatsApp, ano
├── img/                consultorio.jpg, clinica-1.jpg, clinica-2.jpg (parede.jpg hoje sem uso)
├── favicon.svg
├── DESIGN.md           fonte da verdade visual
└── README.md           este arquivo
```

## O que o usuário precisa preencher (placeholders)

Todas as marcações estão com o comentário `<!-- TROCAR: ... -->` no HTML.

1. **Dados estruturados** — no `<script type="application/ld+json">` do `<head>` (falta o CEP).
2. **Imagem de compartilhamento** — `og:image` hoje aponta para `img/consultorio.jpg`;
   o ideal é uma imagem 1200×630.
3. **Avaliações do Google** — nota e link, quando existirem (seção Depoimentos).
4. **Antes e depois de pacientes** — publicar somente com autorização.

Já preenchidos: **WhatsApp** `(19) 99603-6951` (constante `WHATSAPP_NUMBER` em `js/main.js` —
todos os botões apontam para `wa.me/5519996036951`), **telefone** e **endereço**
(R. Treze de Maio, 218 - Sl 03 · Galeria Kassouf, Centro, Amparo/SP) e **horários**
(segunda a sexta, 9h às 17h; sábado e domingo fechado).

## Como publicar

Para testar localmente, abra `index.html` no navegador (funciona por `file://`) ou sirva com:

```
python -m http.server 8000
```

## Verificação

- Layout mobile (390×844) e desktop (1440×900) conferidos no navegador.
- Sem rolagem lateral (testado também em 360px), foco visível, alvos de toque ≥ 44px,
  `prefers-reduced-motion` respeitado.
- Console sem erros; navegação por âncoras, menu mobile e CTA testados.

## `_dev/` (não publicar)

Cópias de verificação usadas na etapa de teste: `mobile-390.html`, `desktop-1440.html`
(cópia do `index.html` com o reveal das animações desligado) e `wrapper-*.html`
(iframes que fixam a largura do viewport em 360/390/1440). Depois de alterar o
`index.html`, regere essas cópias antes de testar de novo. **Essa pasta nunca vai para o ar.**