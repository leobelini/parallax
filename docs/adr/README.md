# Decisões de arquitetura (ADRs)

Um arquivo por decisão. Decisão revista vira um novo ADR que substitui o antigo; nada é apagado. "Proposto" significa que o experimento da etapa ainda vai confirmar.

| ADR | Decisão | Status | Etapa |
|---|---|---|---|
| [0001](0001-monorepo-pnpm-turborepo.md) | Monorepo com pnpm Workspaces e Turborepo | Aceito | E1 |
| [0002](0002-estrategia-de-renderizacao.md) | Estratégia de renderização por rota | Proposto | E3 |
| [0003](0003-sessao-no-servidor.md) | Sessão no servidor com cookie opaco | Aceito | E7 |
| [0004](0004-api-fastify-contract-first.md) | API em Fastify, contract-first com OpenAPI | Aceito | E2 |
| [0005](0005-estado-rsc-query-zustand.md) | Onde mora cada tipo de estado | Aceito | E6 |
| [0006](0006-design-system-tokens-radix.md) | Design System: tokens CSS, Tailwind v4, Radix e CVA | Aceito | E4 |
| [0007](0007-i18n-next-intl.md) | i18n com next-intl | Aceito | E5 |
| [0008](0008-csp-nonce-versus-sri.md) | CSP estrita: nonce ou hashes (SRI) | Proposto | E9 |
| [0009](0009-fronteiras-eslint-boundaries.md) | Fronteiras entre módulos verificadas no lint | Substituído por 0017 | E11 |
| [0010](0010-exportacao-xlsx-exceljs.md) | Exportação .xlsx em stream com exceljs | Aceito | E10 |
| [0011](0011-ia-porta-e-provedor-falso.md) | IA atrás de uma porta, com provedor falso por padrão | Aceito | E14 |
| [0012](0012-observabilidade-opentelemetry.md) | Observabilidade com OpenTelemetry, sem fornecedor | Aceito | E13 |
| [0013](0013-proxy-caddy-modo-onprem.md) | Reverse proxy com Caddy no modo on-premises | Aceito | E13 |
| [0014](0014-multi-zones-no-lugar-de-module-federation.md) | Micro-frontends: Multi-Zones primeiro | Proposto | E16 |
| [0015](0015-estrategia-de-testes.md) | Estratégia e ferramentas de teste | Aceito; lint substituído por 0017 | E1 a E12 |
| [0016](0016-idp-keycloak.md) | Keycloak como IdP local; Entra ID como estudo | Aceito | E7 |
| [0017](0017-oxlint.md) | Oxlint para análise estática | Aceito | E1 |
