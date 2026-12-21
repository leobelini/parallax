# Parallax

Console web para **revisar divergências entre a saída de um lote no sistema legado e no sistema novo**, num banco fictício (o "Banco Aurora").

> **Projeto de portfólio, em construção.** Todos os dados são sintéticos. Nada aqui vem de empregador ou cliente real.

## Para que serve este projeto

O Parallax tem dois propósitos.

**1. Um sistema pequeno e bem definido, para praticar engenharia front-end/full-stack de ponta a ponta.**
Quando um banco troca um sistema antigo por um novo, roda o mesmo lote nos dois e compara as saídas. Cada diferença encontrada é uma *divergência* que alguém precisa analisar e decidir. O Parallax é o console dessa revisão:

- **Analistas** entendem cada divergência e deixam notas.
- **Aprovadores** aprovam ou rejeitam (uma a uma ou em massa, quando o risco é baixo), com justificativa.
- **Auditores** conferem o histórico do que foi decidido e por quê.
- **Administradores** veem a trilha de auditoria e o estado do sistema.

É um domínio de segurança alta, com muitos dados (até 100 mil divergências por execução) e regras de negócio claras, o que força decisões reais de arquitetura.

**2. Um treino deliberado das competências de uma vaga sênior de Engenheiro Front-end/Full-stack (Next.js).**
Cada uma das 16 etapas entrega **uma função nova** do sistema e pratica **um requisito** dessa vaga. Assim, cada competência vira algo construído, testado e medido, e não só uma frase no currículo.

## O que o sistema vai ter

Lista de execuções (*runs*), tabela de divergências com filtros e cursor, drawer de detalhe, aprovação e rejeição com concorrência otimista, decisão em massa, login corporativo (OIDC/SSO) por meio de um BFF, permissões por papel, notas, trilha de auditoria, temas (claro, escuro, alto contraste), português e inglês, tabela virtualizada com 100 mil linhas, exportação `.xlsx`, resumo com gráficos acessíveis, página de status, explicação de divergência com IA (com mascaramento de dados) e um relatório legado em jQuery migrado aos poucos para o app novo.

## Etapas e o que cada uma pratica

| Etapa | Função nova | Requisito praticado |
|---|---|---|
| E1 | Lista de runs | Monorepo (pnpm + Turborepo), CI |
| E2 | Navegar pelas divergências (API) | REST, OpenAPI, validação, erros, Node.js |
| E3 | Telas de run e drawer | Next.js: App Router, Server Components, streaming, cache |
| E4 | Temas e componentes | Tailwind, Design System, tokens, Radix, Storybook, WCAG |
| E5 | Troca de idioma, erros padronizados | Front-end Core, i18n |
| E6 | Aprovar/rejeitar, decisão em massa | TanStack Query, Zustand, React Hook Form, Zod |
| E7 | Login e logout | OAuth 2.0, OIDC, SSO, sessão segura, BFF |
| E8 | Papéis, reabrir, notas, auditoria | Autorização (RBAC) |
| E9 | Exibir valores não confiáveis | OWASP, XSS, CSRF, CSP, Trusted Types |
| E10 | 100 mil linhas e exportação | Performance, Web Vitals, grandes volumes |
| E11 | Histórico e domínio no lugar certo | Feature-based, Clean Architecture, DDD, SOLID |
| E12 | Resumo da run | Testes, acessibilidade, Lighthouse, análise estática |
| E13 | Status e entrega | Observabilidade, Docker, CI/CD, on-premises |
| E14 | Explicar divergência com IA | Integração de IA com segurança |
| E15 | Relatório legado migrado | Modernização de legado (jQuery, Bootstrap) |
| E16 | Zona separada e fechamento | Micro-frontends, documentação |

O detalhe de cada etapa está em [docs/guide/](docs/guide/README.md).

## Como o projeto é feito (com honestidade)

- **O código é escrito por mim**: aplicação, testes e configurações.
- A **documentação** (requisitos, domínio, API, ADRs, modelo de ameaças, plano de testes e o guia de cada etapa) foi escrita **antes** do código, com apoio de um assistente de IA que atua como mentor (explica, revisa e questiona, mas não implementa).
- **Decisões que mudam** viram um novo ADR que substitui o antigo, sem apagar o histórico.
- Cada etapa é uma branch `e<n>-...` e termina em PR e numa tag `v0.<n>`.
- As metas de desempenho e segurança são **hipóteses** até serem medidas. Os números reais entram aqui conforme cada etapa os medir.

## Status

- `main`: documentação.
- **E1 (monorepo e lista de runs):** em andamento na branch `e1-monorepo`. Já tem o workspace (`apps/api`, `apps/web`, `packages/contracts`, `packages/config`), o endpoint `GET /runs`, a tela de runs, testes, Oxlint (ADR-0017) e um workflow de CI (lint, typecheck, test e build), que passou no GitHub Actions na branch `e1-monorepo`.

## Como rodar (branch `e1-monorepo`)

Requisitos: Node 26 ou superior e pnpm 12.

```bash
git switch e1-monorepo
pnpm install
cp apps/web/.env.example apps/web/.env.local
pnpm turbo run lint typecheck test build   # verificação completa
pnpm dev                                   # web em :3000 e api em :4000
```

A lista fica em `http://localhost:3000/runs`.

## Documentação

Comece por [docs/README.md](docs/README.md): requisitos, domínio, API, dados sintéticos, arquitetura, decisões (ADRs), segurança, plano de testes, convenções e runbook.

## Resultados medidos

Nenhum ainda.

## Limites (o que este projeto não prova)

- Alto volume real de acessos, usuários simultâneos e SLA: só há teste de carga local.
- Ambiente corporativo regulado, com auditoria e compliance reais.
- Liderança de time e decisões com impacto de negócio.
- Microsoft Entra ID real (o estudo existe; só conta como integrado se houver um tenant de verdade), Angular e Jira.
- Operação em produção.
