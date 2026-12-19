# ADR-0001: Monorepo com pnpm Workspaces e Turborepo

- **Status:** Aceito
- **Etapa:** E1
- **Data:** 19/12/2026

## Contexto
O sistema tem dois apps desde o início (web e api) e pacotes compartilhados (contratos, UI, core, config). Precisamos de refactors atômicos, tipos compartilhados e build/test com cache.

## Decisão
Usar **pnpm Workspaces** para os pacotes e **Turborepo** para orquestrar tarefas (`lint`, `typecheck`, `test`, `build`) com cache e ordem por dependência.

## Alternativas consideradas
- **Nx**: mais recursos (geradores, grafo, regras de módulo nativas), mais configuração e mais conceitos; a vaga aceita Turborepo ou Nx. Fica como comparação por escrito, sem implementar.
- **Scripts do pnpm sem orquestrador**: simples, mas sem cache nem paralelismo por dependência.
- **Repositórios separados**: perde refactor atômico e tipos compartilhados.

## Consequências
- Segunda execução com cache (`FULL TURBO`) deve aparecer no CI e local (NFR-12).
- Custo: cuidado com o que entra na chave de cache (variáveis de ambiente e arquivos de entrada declarados em `turbo.json`).
- O pnpm 12 bloqueia scripts de build de dependências; liberar só as necessárias.

## Quando rever
Revisar se o tempo de CI passar de ~10 minutos ou se o número de pacotes passar de ~10.
