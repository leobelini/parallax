# ADR-0005: Onde mora cada tipo de estado

- **Status:** Aceito
- **Etapa:** E6
- **Data:** 19/12/2026

## Contexto
Há leitura no servidor (RSC), interações no cliente (decidir, notas), estado de URL e estado só de UI. Misturar ferramentas sem regra gera duplicação e inconsistência.

## Decisão
Seguir a tabela da seção 7 de [architecture.md](../architecture.md): RSC para leitura inicial; TanStack Query para o que o cliente muda e precisa invalidar/otimizar; URL para filtros; Zustand **só** para estado de UI (seleção em massa, painéis); React Hook Form + Zod para formulários, com o **mesmo schema** na Server Action. Após uma decisão: invalidar a query do cliente **e** chamar `revalidateTag` no servidor.

## Alternativas consideradas
- **Só TanStack Query**: duplica o que o servidor já entrega no HTML.
- **Só Server Actions + `revalidatePath`**: simples, mas sem otimismo/rollback nem tratamento rico de conflito.
- **Redux**: peso e cerimônia sem ganho neste tamanho.
- **Context para seleção em massa**: re-renderiza demais; seletores do Zustand evitam isso.

## Consequências
- Duas fontes de verdade temporárias (RSC e cache do cliente) exigem a regra de invalidação acima.
- Zustand não guarda dado do servidor.

## Quando rever
Rever se algum store do Zustand começar a guardar dado do servidor.
