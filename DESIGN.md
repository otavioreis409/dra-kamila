# DESIGN.md — Dra. Kamilla Mori

Fonte da verdade visual do site. Tokens e regras ficam em `css/estilo.css` (`:root`).

## Identidade

Dentista (+16 anos) com atuação em harmonização facial e estética dental. Tom: elegante,
acolhedor, empoderador, linguagem natural em pt-BR. Foco em autoestima e resultados
naturais — nada de visual clínico frio nem de promessa exagerada.

## Paleta (tons quentes: off-white, cacau, cobre)

| Token | Valor | Papel |
|---|---|---|
| `--creme` | `#FAF6F1` | fundo padrão das seções |
| `--areia` | `#F2E9E0` | faixas alternadas, blocos de apoio |
| `--papel` | `#FFFFFF` | superfície de cards |
| `--cacau` | `#2E2521` | texto principal, botões, seção CTA escura |
| `--tinta` | `#6A5B52` | texto secundário |
| `--cobre` | `#B07D5A` | detalhe decorativo (aspas, borda, ícones) |
| `--cobre-texto` | `#8A5A3B` | destaque em texto (contraste AA sobre creme) |
| `--nude` | `#E5D3C6` | linha fina, detalhes claros |

Regras: contraste mínimo AA; cobre nunca usado como fundo de texto pequeno; foco visível
sempre (`:focus-visible` com `--cobre-texto`, claro sobre fundos escuros).

## Tipografia

- Títulos: **Cormorant Garamond** (serif), pesos 400–600, `clamp()` responsivo, itálico no destaque.
- Corpo: **Inter**, 400/500/600; base 17px, `line-height` 1.65.
- Escaletas: `h1` clamp(2.9rem → 4.9rem), `h2` clamp(2rem → 3.2rem), `h3` 1.08–1.12rem.

## Espaçamento, raios e motion

- Escala prática de 4px; seções com `padding` clamp(64px → 120px); gutter clamp(20px → 40px).
- Raio: 20px em cards/seções, 999px em botões, arco 200px no topo da foto do hero.
- Transições 200–600ms com `--ease`; `prefers-reduced-motion` zera animações e o reveal.

## Estrutura da página

1. Header sticky (marca, menu, CTA de agendar, menu mobile)
2. Hero (headline de autoestima + foto do consultório) + faixa de provas
3. Sobre a Dra.
4. Serviços (6 cards)
5. Por que confiar (4 diferenciais)
6. O espaço (galeria com fotos reais)
7. Depoimentos (fala institucional + card de Instagram/Google a definir)
8. FAQ (`<details>` acessível)
9. Contato / agendamento (CTA escuro)
10. Rodapé + botão flutuante de WhatsApp

## Referências usadas

- `renovari` (workspace): estrutura enxuta, tokens em `:root`, header sticky, faixa de provas,
  FAQ com `<details>`, botão flutuante — padrão de qualidade da casa.
- `antonelli` (workspace): esqueleto de seções e tom de presença digital local.
- Sites de marca (padrões, nunca identidade): Airbnb (prova social e confiança),
  Nubank (linguagem simples, mobile-first), Apple (hero de foco único, tipografia).
- `design-referencias`: lucide/heroicons (traço dos ícones inline), shadcn-ui/radix
  (comportamento de menu, foco e aria-expanded).

## Conteúdo e placeholders

- Sem preço, prazo, garantia, nota ou depoimento inventado.
- WhatsApp, telefone, endereço e horários são **placeholders visíveis** — ver `README.md`.

## Imagens

`img/consultorio.jpg` (900×1200) e `img/parede.jpg` (1080×620) — fotos reais do consultório.
Nenhum asset externo criado; sem foto da profissional (aguardar material da cliente).