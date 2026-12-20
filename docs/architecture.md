# Arquitetura

Visão alvo. Cada parte só passa a existir na etapa indicada; nada aqui está implementado ainda.

## 1. Contexto (C4 nível 1)

```mermaid
flowchart LR
    user["Usuário<br/>(viewer, analyst, approver, admin)"]
    parallax["Parallax<br/>console de revisão de divergências"]
    idp["Provedor de identidade<br/>Keycloak (local) / Entra ID (estudo)"]
    ai["Provedor de IA<br/>(falso por padrão; real opcional)"]
    user -->|HTTPS| parallax
    parallax -->|OIDC| idp
    parallax -->|texto mascarado| ai
```

## 2. Contêineres (C4 nível 2)

```mermaid
flowchart TB
    browser["Navegador<br/>React (Client Components nas folhas)"]
    subgraph web["apps/web (Next.js, App Router)"]
      rsc["Server Components + Server Actions"]
      bff["Route Handlers do BFF<br/>/auth/*, /api/*"]
      session[("Sessões<br/>(servidor)")]
    end
    api["apps/api (Node)<br/>REST + OpenAPI, RBAC, auditoria"]
    data[("Dados sintéticos<br/>em memória/arquivo")]
    idp["Keycloak"]
    otel["Coletor OTel + Jaeger"]
    legacy["apps/legacy<br/>jQuery + Bootstrap"]
    reports["apps/reports<br/>zona Next separada"]
    proxy["Reverse proxy (Caddy)"]

    browser --> proxy
    proxy --> web
    proxy --> legacy
    proxy --> reports
    rsc --> api
    bff --> api
    bff --> session
    bff --> idp
    api --> data
    web -. traces .-> otel
    api -. traces .-> otel
```

`legacy` entra na E15, `reports` na E16, o proxy e o coletor na E13.

## 3. Pacotes e dependências

```
apps/web ─────┬─► packages/ui        (Design System; não importa core)
apps/reports ─┤─► packages/core      (cliente HTTP, erros, i18n, telemetria, flags)
              └─► packages/contracts (OpenAPI, tipos, schemas Zod)
apps/api ─────────► packages/contracts
tudo ─────────────► packages/config  (configurações compartilhadas, tsconfig)
```

Regras de dependência (viram erro de lint na E11):

| Regra | Motivo |
|---|---|
| `apps/*` podem importar `packages/*`; `packages/*` nunca importam `apps/*`. | Direção única. |
| `packages/ui` não importa `packages/core`. | O Design System não conhece infraestrutura. |
| `packages/contracts` não importa nada do monorepo. | É a base. |
| Dentro de `apps/web/src/features/*`, uma feature não importa outra; só `shared`, `core`, `ui`. | Baixo acoplamento, alta coesão. |
| Código de domínio (`features/*/domain`) não importa React, Next, HTTP nem `fetch`. | Testável sem DOM. |
| Só `features/*/infra` (adapters) fala com a API ou com o IdP. | Portas e adapters. |

## 4. Estrutura de pastas alvo

```
parallax/
  apps/
    web/src/
      app/                 rotas (App Router), layouts, loading/error, route handlers
      features/{runs,divergences,decisions,audit,assistant}/
        domain/            regras puras (sem React/Next)
        application/       casos de uso (funções que orquestram domínio e portas)
        infra/             adapters (API, sessão)
        ui/                componentes da feature
      shared/              utilitários realmente comuns
      proxy.ts             CSP, guarda de sessão
    api/src/               config, http, modules/{runs,divergences,audit,health}, seed
    legacy/                página jQuery + Bootstrap (E15)
    reports/               zona separada (E16)
  packages/{ui,core,contracts,config}
  infra/{idp,proxy,otel}
  docs/
```

## 5. Fluxo de login (OIDC Authorization Code + PKCE, BFF)

```mermaid
sequenceDiagram
    participant B as Navegador
    participant W as BFF (apps/web)
    participant K as Keycloak
    participant A as API
    B->>W: GET /auth/login
    W->>W: gera state, nonce, code_verifier (guarda em cookie curto, assinado)
    W-->>B: 302 para o IdP (code_challenge, state, nonce)
    B->>K: autentica
    K-->>B: 302 /auth/callback?code&state
    B->>W: GET /auth/callback
    W->>W: confere state
    W->>K: troca code + code_verifier por tokens (servidor a servidor)
    K-->>W: id_token, access_token, refresh_token
    W->>W: valida id_token (assinatura, iss, aud, exp, nonce); cria sessão no servidor
    W-->>B: Set-Cookie sid (HttpOnly, SameSite=Lax) + 302 /runs
    B->>W: GET /runs (cookie sid)
    W->>A: GET /runs (Authorization: Bearer access_token)
    A-->>W: 200
    W-->>B: HTML
```

O navegador só tem o `sid` opaco. Tokens ficam no servidor.

## 6. Estratégia de renderização por rota (proposta inicial; ADR-0002)

| Rota | Renderização | Cache de dados | Por quê |
|---|---|---|---|
| `/login` (redirect) | dinâmica | nenhum | depende da requisição |
| `/runs` | dinâmica; lista em Server Component | dado de runs é compartilhado entre usuários: `'use cache'` com tag `runs` e `cacheLife('minutes')` | pouca mudança, muita leitura |
| `/runs/[id]` | dinâmica; shell com `Suspense`; tabela em streaming | página de divergências sem cache compartilhado (filtros na URL) | filtros e cursor variam; streaming mostra o shell rápido |
| `/runs/[id]/divergences/[did]` | rota interceptada (drawer) + página completa | detalhe sem cache (muda com decisões) | precisa de dado fresco |
| `/runs/[id]/summary` | dinâmica com `Suspense` | tag `run-summary-<id>`, invalidada ao decidir | agregado barato de cachear |
| `/audit`, `/admin/status` | dinâmicas | nenhum | dado fresco, só admin |
| `/reports/[id]` | dinâmica | nenhum | impressão do estado atual |

A camada de dados fica atrás de funções em `features/*/infra` para que trocar o modelo de cache (ver ADR-0008) mexa num lugar só.

## 7. Onde fica cada tipo de estado

| Tipo | Onde | Ferramenta |
|---|---|---|
| Dado do servidor lido na renderização | Server Component | `fetch` no servidor + cache do Next |
| Dado do servidor mexido no cliente (decidir, notas) | Client Component | TanStack Query (cache, invalidação, otimista) |
| Filtros, página, aba | URL | `searchParams` |
| Seleção em massa, painéis, tema | Cliente | Zustand (só UI) |
| Formulário | Cliente + servidor | React Hook Form + Zod (mesmo schema na Server Action) |
| Sessão | Servidor | store de sessões, cookie opaco |
