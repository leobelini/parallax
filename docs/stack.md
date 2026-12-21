# Stack e versões

Versões consultadas com `npm view <pacote> version` em **19/12/2026**. São a referência de partida. **Confirme de novo no início de cada etapa** (`npm view <pkg> version dist-tags peerDependencies`) e leia a doc instalada antes de usar uma API (a doc do Next fica em `node_modules/next/dist/docs/`).

| Área | Pacote | Versão consultada | Etapa |
|---|---|---|---|
| Monorepo | `turbo` | 2.11.17 | E1 |
| Linguagem | `typescript` | 7.1.2 | E1 |
| Lint | `oxlint` | 1.98.0 (consultado em 20/12/2026; ainda não configurado) | E1 |
| Testes | `vitest` / `@vitest/coverage-v8` | 5.1.2 | E1 |
| Testes | `@testing-library/react` | 16.3.3 | E3 |
| E2E | `@playwright/test` | 1.66.1 | E7 |
| A11y | `@axe-core/playwright` | 4.14.1 | E12 |
| Performance | `@lhci/cli` | 0.18.0 | E12 |
| Mutação (opcional) | `@stryker-mutator/core` | 10.2.0 | E12 |
| API | `fastify` | 5.12.10 | E2 |
| API | `fastify-type-provider-zod` | 7.0.0 | E2 |
| API | `@fastify/swagger` | 9.10.0 | E2 |
| Contrato | `openapi-typescript` | 7.13.0 | E2 |
| Validação | `zod` | 4.6.7 | E2 |
| Carga | `autocannon` | 9.0.0 | E2, E10 |
| Estilo | `tailwindcss` | 4.3.5 | E3 |
| DS | `@radix-ui/react-dialog` (e demais primitivos) | 1.3.6 | E4 |
| DS | `class-variance-authority` | 0.7.1 | E4 |
| DS | `storybook` | 11.0.7 | E4 |
| i18n | `next-intl` | 4.17.4 | E5 |
| Estado | `@tanstack/react-query` | 5.108.9 | E6 |
| Estado | `zustand` | 5.1.0 | E6 |
| Formulário | `react-hook-form` | 7.94.0 | E6 |
| OIDC | `openid-client` | 6.9.1 | E7 |
| OIDC | `jose` | 6.3.1 | E7 |
| Fronteiras (alternativas a avaliar) | `eslint-plugin-boundaries` / `dependency-cruiser` | 7.4.5 / 18.9.1; compatibilidade não verificada | E11 |
| Planilha | `exceljs` | 4.4.0 | E10 |
| Web Vitals | `web-vitals` | 6.2.3 | E10 |
| Telemetria | `@opentelemetry/sdk-node` | 0.303.0 | E13 |
| Telemetria | `@vercel/otel` | 2.3.0 | E13 |
| Versionamento | `@changesets/cli` | 3.2.0 | E5 |

Observação: `next` e `react` não foram consultados no npm agora; use o que `pnpm add next react react-dom` instalar e confira a versão (referência de partida em 19/12/2026: Next 16.5.x, React 19.3.x).

**Não verificado:** imagens Docker (Keycloak, OpenLDAP, Caddy, Jaeger, SonarQube), porque o daemon do Docker não foi conferido. Use tags estáveis atuais e anote a tag escolhida.
