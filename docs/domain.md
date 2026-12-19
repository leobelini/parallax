# Domínio

## Entidades

| Entidade | Campos |
|---|---|
| `Run` | `id` (`run-001`), `name`, `batchDate` (data ISO), `status` (`completed` \| `running` \| `failed`), `totalDivergences` |
| `Divergence` | `id` (`run-001-d000001`), `runId`, `recordKey` (`ACC-000123`), `field` (`balance` \| `interestRate` \| `status` \| `holderName` \| `document` \| `dueDate`), `legacyValue`, `newValue`, `severity` (`low` \| `medium` \| `high`), `status` (`pending` \| `approved` \| `rejected`), `version` (inteiro, começa em 1), `decisions[]` |
| `Decision` | `by`, `at` (data-hora ISO), `kind` (`approve` \| `reject` \| `reopen`), `justification` |
| `Note` | `id`, `divergenceId`, `author`, `body` (texto puro, 1 a 500 caracteres), `createdAt` |
| `AuditEntry` | `id`, `at`, `actor`, `action` (`login` \| `decide` \| `reopen` \| `note` \| `export` \| `ai_explain`), `target`, `detail` |

`legacyValue` e `newValue` são **strings** e são **entrada não confiável**: podem conter marcação, scripts, texto muito longo ou caracteres de controle.

## Estados

```mermaid
stateDiagram-v2
    [*] --> pending
    pending --> approved: approve (R1, R2)
    pending --> rejected: reject (R1, R2)
    approved --> pending: reopen (R3)
    rejected --> pending: reopen (R3)
```

Toda transição acrescenta uma `Decision` em `decisions[]` e soma 1 em `version`.

## Regras

| ID | Regra | Exemplo |
|---|---|---|
| R1 | Só `approver` e `admin` decidem. `pending` vai para `approved` ou `rejected`. | Um `analyst` que envia uma decisão recebe 403. |
| R2 | Rejeitar exige justificativa de 10+ caracteres. Aprovar não exige, **exceto** quando `severity = high` (aí também 10+). | Aprovar `low` sem texto: ok. Aprovar `high` com "ok": 422. |
| R3 | Uma divergência decidida só volta a `pending` por **reabrir**, que exige justificativa (10+). O histórico nunca é apagado. | Reabrir após uma aprovação errada; as duas decisões ficam em `decisions[]`. |
| R4 | Decisão em massa aceita só `low` e `medium`. `high` é sempre decidida uma a uma. | Lote de 10 ids com 2 `high`: 8 `ok`, 2 `skipped` (motivo `high_severity_requires_individual_decision`). |
| R5 | Concorrência otimista: o cliente manda a `version` que viu. Versão diferente da atual devolve 409. | Dois aprovadores abrem a mesma linha; o segundo a enviar recebe 409 e recarrega. |
| R6 | Decidir, reabrir, anotar, exportar e pedir explicação de IA escrevem cada um um `AuditEntry` com o ator. O login também é auditado. | Exportar uma run cria `export` com os filtros em `detail`. |
| R7 | Notas são texto puro, de 1 a 500 caracteres. O servidor recusa texto maior; a UI nunca renderiza uma nota como HTML. | Uma nota `<b>x</b>` aparece literalmente. |
| R8 | A autorização é sempre aplicada no servidor (BFF e API). Esconder botão é só UX. | Chamar `POST /divergences/:id/decision` direto como viewer devolve 403. |

## Matriz de papéis

`S` = permitido.

| Ação | viewer | analyst | approver | admin |
|---|---|---|---|---|
| Listar runs, abrir run, ler divergências, ler resumo | S | S | S | S |
| Adicionar nota | | S | S | S |
| Aprovar / rejeitar (uma) | | | S | S |
| Decidir em massa | | | S | S |
| Reabrir | | | S | S |
| Exportar `.xlsx` | | | S | S |
| Pedir explicação de IA | | S | S | S |
| Ler a trilha de auditoria | | | | S |
| Abrir a página de status | | | | S |

Os papéis vêm dos grupos do IdP `parallax-viewer`, `parallax-analyst`, `parallax-approver`, `parallax-admin`. Quem tem vários grupos recebe o papel **mais alto**. Quem não tem nenhum consegue entrar, mas vê uma página "acesso não concedido" e toda chamada à API devolve 403.

## Invariantes (o código de domínio deve garantir)

1. `status` é `pending` se e somente se `decisions` está vazio ou a última `Decision` é `reopen`.
2. `version` é igual a `decisions.length + 1`.
3. `decisions` só cresce (append-only).
4. A justificativa passa por `trim` antes de checar o tamanho.
5. O código de domínio não importa React, Next, HTTP nem acesso a dados.
