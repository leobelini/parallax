# Runbook (operação local e on-prem simulado)

Convenção alvo. Cada seção passa a valer na etapa indicada; ajuste os comandos para o que for de fato implementado e registre a mudança aqui.

## Portas

| Serviço | Porta | Etapa |
|---|---|---|
| web (Next.js) | 3000 | E1 |
| api | 4000 | E1 |
| Keycloak | 8080 | E7 |
| Storybook | 6006 | E4 |
| Caddy (HTTPS) | 8443 | E13 |
| Jaeger (UI) | 16686 | E13 |
| Coletor OTLP | 4317/4318 | E13 |

## Subir tudo em desenvolvimento
1. `pnpm i`
2. `cp .env.example .env.local` (e preencher os valores locais; nunca commitar)
3. `pnpm idp:up` (E7 em diante) e esperar o Keycloak responder em `http://localhost:8080`
4. `pnpm dev`
5. Abrir `http://localhost:3000`

Usuários de teste: `vera`, `carlos`, `marta`, `davi`, `eve` (senhas só no realm de importação local; **não** documentar senhas reais; não reutilizar nenhuma senha sua).

## Verificações rápidas
- API viva: `curl -s http://localhost:4000/health`
- Web viva: `curl -s http://localhost:3000/api/health`
- Cabeçalhos de segurança: `curl -sI http://localhost:3000/runs`

## Docker (E7, E13)
- Antes de tudo: `docker info`. Se o daemon não responder, ligue o OrbStack (`orb start`) e tente de novo. Se não puder, marque a etapa como **não testada**.
- Parar serviços: `pnpm idp:down` / `docker compose down`. Se houver pedido de aprovação ao parar o OrbStack, não insista: pare pela interface.

## Problemas comuns

| Sintoma | Causa provável | O que checar |
|---|---|---|
| `pnpm i` reclama de scripts de build | pnpm 12 bloqueia scripts de dependências | `allowBuilds` no `pnpm-workspace.yaml`; liberar só o necessário |
| Turbopack: "Could not find the Next.js package" | `node_modules` por symlink em cópia | rodar `pnpm install --frozen-lockfile` na cópia |
| Login volta para `/auth/login` em laço | cookie `Secure` em `http://localhost` ou `redirect_uri` diferente | `OIDC_REDIRECT_URI` igual ao do cliente no Keycloak |
| 401 em toda chamada da API | `AUTH_MODE` ou `OIDC_AUDIENCE` errados | log da API (motivo da recusa) |
| `409` ao decidir | versão velha (R5) | recarregar a divergência |
| Scripts sem `nonce` e CSP bloqueando | página estática com CSP por nonce | ADR-0008 |
| Build lento no CI | cache do Turborepo sem hit | variáveis de ambiente e entradas declaradas em `turbo.json` |

## Entrega (E13)
- `pnpm stack:up` sobe web, api, Keycloak, proxy e coletor.
- Imagens só são publicadas em registro depois da aprovação explícita do autor.
- Retorno ao estado anterior: `git revert` do commit e novo deploy; sessões em memória caem no reinício (aceito, ADR-0003).
