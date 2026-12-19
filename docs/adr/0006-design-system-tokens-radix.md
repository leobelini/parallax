# ADR-0006: Design System: tokens CSS, Tailwind v4, Radix e CVA

- **Status:** Aceito
- **Etapa:** E4
- **Data:** 19/12/2026

## Contexto
Precisamos de componentes reutilizáveis, temas em runtime (claro, escuro, alto contraste), acessibilidade WCAG e documentação viva.

## Decisão
`packages/ui` com **tokens como CSS variables** (declaradas no `@theme` do Tailwind v4), temas por atributo `data-theme` no `<html>` aplicado antes da hidratação, **primitivos do Radix** para comportamento acessível (Dialog, Select, Tabs, Tooltip, Toast), **CVA** para variantes e **Storybook** com `axe` e *play functions*.

## Alternativas consideradas
- **Biblioteca pronta (MUI, Chakra)**: acelera, mas esconde o que a vaga quer ver (tokens, temas, a11y feitos à mão).
- **shadcn/ui copiado**: bom ponto de partida, porém o código vira do app e o pacote compartilhado perde sentido.
- **CSS-in-JS**: conflita com Server Components e CSP estrita.

## Consequências
- Extrair do app só componentes com uso real (regra dos três usos ou segundo consumidor).
- Tema sem flash exige um script inline mínimo no `<head>` **com nonce/hash** (ver ADR-0008).

## Quando rever
Rever na E9, por causa do script inline do tema.
