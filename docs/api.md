# API HTTP

Contrato legível por pessoas da `apps/api`. Na etapa E2 ele vira o documento OpenAPI (legível por máquina) em `packages/contracts`. O arquivo OpenAPI faz parte da implementação e **não** vem pronto. Os schemas Zod e os tipos gerados devem bater com este documento.

## Convenções

- URL base (local): `http://localhost:4000`. Só JSON, UTF-8. Datas em ISO 8601 (`2026-12-19T10:30:00.000Z`; `batchDate` é `YYYY-MM-DD`).
- **Autenticação.** Nas etapas E1 a E6 roda com `AUTH_MODE=dev`: a API confia nos cabeçalhos `X-Dev-User: <nome>` e `X-Dev-Role: viewer|analyst|approver|admin`. A partir da E7, `AUTH_MODE=oidc`: `Authorization: Bearer <access token>` verificado no JWKS do IdP (assinatura, `iss`, `aud`, `exp`); o papel sai da claim `groups` (ver domain.md). `AUTH_MODE=dev` deve se recusar a iniciar com `NODE_ENV=production`.
- **Request id.** A API lê `X-Request-Id` (ou `traceparent`, a partir da E13) ou gera um, devolve em `X-Request-Id` e coloca em toda linha de log.
- **Paginação.** Por cursor. `limit` padrão 50, mínimo 1, máximo 200. `cursor` é uma string opaca (base64url do último id visto); o cliente nunca a monta. Resposta: `{ "items": [...], "nextCursor": "..." | null, "totalMatched": 1234 }`.
- **Erros.** `application/problem+json` (RFC 9457): `{ "type", "title", "status", "detail", "instance", ... }`. Erros de validação acrescentam `errors: [{ "path": "justification", "message": "..." }]`. Erro 5xx nunca vaza stack trace.
- **Cache.** Respostas por usuário: `Cache-Control: private, no-store`.

## Tipos de problema

| Sufixo de `type` | Status | Quando |
|---|---|---|
| `validation-error` | 400 ou 422 | 400: JSON malformado ou query com sintaxe errada. 422: bem formado mas viola uma regra (R2, R4, R7, enum inválido). |
| `payload-too-large` | 413 | Corpo acima de 100 kB. |
| `unauthenticated` | 401 | Credencial ausente, inválida ou expirada. |
| `forbidden` | 403 | Autenticado, mas o papel não tem permissão (R1, R8). |
| `not-found` | 404 | Run ou divergência inexistente. |
| `version-conflict` | 409 | `version` diferente da atual (R5). O corpo traz `currentVersion`. |
| `rate-limited` | 429 | Muitas requisições (explicação de IA). Cabeçalho `Retry-After`. |
| `internal-error` | 500 | Inesperado. O corpo traz só o request id. |

O `type` completo é `https://parallax.local/problems/<sufixo>`.

## Endpoints

### `GET /runs`
Qualquer papel. Resposta `200`: `{ "items": Run[] }` (3 runs, sem paginação).

### `GET /runs/:id`
Qualquer papel. `200` `Run`. `404` se o id não existe.

### `GET /runs/:id/divergences`
Qualquer papel. Query: `cursor`, `limit`, `status` (`pending|approved|rejected`), `severity` (`low|medium|high`), `field`, `q` (substring sem diferenciar maiúsculas em `recordKey`, `legacyValue`, `newValue`; máx. 100 caracteres). Vários valores de `status`, `severity` e `field` separados por vírgula. Ordem estável: por `id` crescente. `200` `{ items: DivergenceSummary[], nextCursor, totalMatched }`, onde `DivergenceSummary` tem todos os campos de `Divergence` exceto `decisions` e notas, mais `decisionCount`.

### `GET /divergences/:id`
Qualquer papel. `200` `Divergence` com `decisions[]` e `notes[]`.

### `POST /divergences/:id/decision`
`approver`, `admin`. Corpo `{ "kind": "approve" | "reject", "justification"?: string, "version": number }`. `200` a `Divergence` atualizada. `403` papel, `404`, `409` versão velha, `422` regra R2 e `kind` inválido. Auditoria: `decide`.

### `POST /divergences/decisions:bulk`
`approver`, `admin`. Corpo `{ "kind": "approve" | "reject", "justification"?: string, "items": [{ "id": string, "version": number }] }` com 1 a 200 itens. Sempre `200` com `{ "results": [{ "id", "outcome": "ok" | "skipped" | "conflict", "reason"?: string, "divergence"?: Divergence }] }`. `skipped`: severidade `high` (R4) ou já decidida. `conflict`: versão velha. Rejeitar continua exigindo a justificativa (422 para o pedido inteiro se faltar). Uma entrada de auditoria por item `ok`.

### `POST /divergences/:id/reopen`
`approver`, `admin`. Corpo `{ "justification": string, "version": number }` (10+ caracteres). `200` a `Divergence` de volta a `pending`. `409`, `422` (não estava decidida, ou justificativa curta). Auditoria: `reopen`.

### `POST /divergences/:id/notes`
`analyst`, `approver`, `admin`. Corpo `{ "body": string }` (1 a 500 caracteres). `201` `Note`. Auditoria: `note`.

### `GET /audit`
`admin`. Query: `cursor`, `limit`, `actor`, `action`. Mais recentes primeiro. `200` `{ items: AuditEntry[], nextCursor, totalMatched }`.

### `GET /runs/:id/summary`
Qualquer papel. `200` `{ "runId", "total", "byStatus": { pending, approved, rejected }, "bySeverity": { low, medium, high }, "bySeverityAndStatus": { low: {pending,approved,rejected}, ... } }`.

### `GET /runs/:id/export.xlsx`
`approver`, `admin`. Mesmos filtros da lista (sem paginação). Resposta `200` com `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` e `Content-Disposition: attachment; filename="<runId>-divergences.xlsx"`, em stream. Colunas: `Divergence id`, `Record`, `Field`, `Legacy value`, `New value`, `Severity`, `Status`, `Last decision by`, `Last decision at`, `Justification`. Células que começam com `=`, `+`, `-` ou `@` recebem `'` na frente, para impedir injeção de fórmula em planilha. Auditoria: `export` com os filtros.

### `GET /health`
Sem autenticação. `200` `{ "status": "ok", "version": string, "uptimeSeconds": number, "checkedAt": string }`. Usado pelos healthchecks do Docker e pela página de status.

## Rotas do BFF (`apps/web`, mesma origem do navegador)

O navegador nunca chama a API direto.

| Rota | Função | Etapa |
|---|---|---|
| `GET /auth/login` | Inicia o OIDC: gera `state`, `nonce` e o verifier do PKCE; redireciona ao IdP. | E7 |
| `GET /auth/callback` | Valida `state`; troca o code; valida o ID token; cria a sessão no servidor; define o cookie; redireciona. | E7 |
| `POST /auth/logout` | Destrói a sessão do servidor; redireciona ao endpoint de fim de sessão do IdP. | E7 |
| Server Actions (decisão, massa, reabrir, nota) | Revalidam a entrada com o schema Zod compartilhado, checam sessão e papel, chamam a API com o access token. | E6, E8 |
| `GET /api/export/[runId]` | Repassa em stream, autenticado, o `.xlsx`. | E10 |
| `POST /api/divergences/[id]/explain` | Explicação de IA em texto por stream. Checa papel, mascara dados, limita taxa, audita. | E14 |
| `POST /api/vitals` | Recebe amostras de Web Vitals. | E10 |
| `GET /api/health` | Saúde do web; também informa se API e IdP respondem. | E13 |

Server Actions e Route Handlers são endpoints públicos: cada um checa sessão e papel por conta própria, e cada mutação confere o cabeçalho `Origin`.
