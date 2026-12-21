# Convenções

## Idioma
- **Documentação** (README, `docs/`, ADRs, guias): português (pt-BR).
- **Código, identificadores, nomes de teste, comentários e mensagens de commit**: inglês.
- Textos da UI: catálogos pt-BR e en (a partir da E5).

## Git
- Branches: `e<n>-<tema>` (ex.: `e1-monorepo`). Uma branch por etapa, PR para `main`.
- Commits no padrão Conventional Commits: `feat(api): add cursor pagination`, `fix(web): keep filters on back`, `docs: ...`, `test: ...`, `chore: ...`, `refactor: ...`. Imperativo, em inglês, até 72 caracteres.
- Identidade de commit: usar o e-mail `noreply` do GitHub, nunca um e-mail pessoal. Nunca force-push.
- Cada etapa termina com a tag `v0.<n>` (E16: `v1.0.0`).

## Contrato de scripts (raiz)

Todo pacote expõe os mesmos nomes; a raiz roda tudo via Turborepo.

| Script | O que faz |
|---|---|
| `pnpm dev` | sobe web e api em modo desenvolvimento |
| `pnpm lint` | Oxlint; cobertura de fronteiras, a11y e segurança a verificar nas respectivas etapas ([ADR-0017](adr/0017-oxlint.md)) |
| `pnpm typecheck` | `tsc --noEmit` em cada pacote |
| `pnpm test` | Vitest (unitários e de componente) |
| `pnpm build` | build de produção de todos os pacotes e apps |
| `pnpm e2e` | Playwright contra o build de produção |
| `pnpm storybook` / `pnpm storybook:build` | Design System |
| `pnpm idp:up` / `pnpm idp:down` | Keycloak (e LDAP) no Docker |
| `pnpm stack:up` | compose completo "on-prem" (E13) |

## Variáveis de ambiente (`.env.example`, sem segredos reais)

| Variável | App | Etapa | Descrição |
|---|---|---|---|
| `PORT` | api | E1 | porta da API (padrão 4000) |
| `AUTH_MODE` | api | E2 | `dev` ou `oidc`; `dev` proibido em produção |
| `API_URL` | web | E1 | URL da API vista pelo servidor do web |
| `OIDC_ISSUER` | web, api | E7 | URL do realm do IdP |
| `OIDC_CLIENT_ID` | web | E7 | id do cliente OIDC |
| `OIDC_CLIENT_SECRET` | web | E7 | segredo do cliente confidencial (só `.env.local`) |
| `OIDC_REDIRECT_URI` | web | E7 | `http://localhost:3000/auth/callback` |
| `OIDC_AUDIENCE` | api | E7 | audiência esperada no access token |
| `SESSION_SECRET` | web | E7 | assina o cookie curto do fluxo de login |
| `SESSION_TTL_SECONDS` | web | E7 | duração da sessão |
| `AI_PROVIDER` | web | E14 | `fake` (padrão) ou o nome do provedor real |
| `AI_API_KEY` | web | E14 | só se usar provedor real; nunca no git |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | web, api | E13 | endereço do coletor |
| `NEXT_PUBLIC_*` | web | — | **proibido** para qualquer segredo |

## Estilo de código
- TypeScript estrito (`strict`, `noUncheckedIndexedAccess`). Sem `any` sem justificativa em comentário.
- Sem `as` para "calar" o compilador em dados externos: valide com Zod na borda.
- Funções pequenas; nomes que dizem a regra de negócio (`canDecide`, não `check`).
- Erros esperados são valores/tipos de domínio, não strings soltas. Nenhum `catch` vazio.
- Nada de `console.log` em código commitado (usar o logger).
- Componente que usa estado, efeito ou evento do navegador leva `"use client"`; a diretiva fica **na folha**.
- Texto da UI nunca fica no componente: vem do catálogo (E5 em diante).
- Todo `dangerouslySetInnerHTML` é proibido por lint; exceção só com ADR.

## Testes
- Nome: `it("rejects a high severity approval without justification")` (comportamento, em inglês).
- Um teste de unidade por regra (R1 a R8) no domínio; um teste de contrato por endpoint; um e2e por fluxo crítico. Detalhes em [test-plan.md](test-plan.md).
- Teste não lê `process.env` real nem relógio real (injetar).

## ADRs
- Um arquivo por decisão em `docs/adr/NNNN-titulo.md`. Decisão revista = novo ADR que substitui o antigo (o antigo ganha "Substituído por ADR-XXXX"; nunca apague).
