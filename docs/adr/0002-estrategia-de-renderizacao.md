# ADR-0002: Estratégia de renderização por rota

- **Status:** Proposto (confirmar na E3 com `next build`)
- **Etapa:** E3
- **Data:** 19/12/2026

## Contexto
O Next 16 oferece renderização estática, dinâmica, streaming com `Suspense` e o modelo de cache atual (`cacheComponents`, `'use cache'`, `cacheLife`, tags). O app é autenticado, então quase tudo depende da requisição.

## Decisão
Seguir a tabela da seção 6 de [architecture.md](../architecture.md): páginas dinâmicas com shell em `Suspense`, dados compartilhados e pouco voláteis com `'use cache'` + tag, dados por filtro/usuário sem cache compartilhado. `"use client"` só nas folhas. Isolar a leitura de dados em funções de `features/*/infra`.

## Alternativas consideradas
- **SPA com Vite**: bastaria para app interno atrás de login, mas a vaga pede Next com Server Components. A escolha por RSC aqui é de aprendizado e de demonstração, e o ADR deve dizer isso com honestidade.
- **Tudo estático/ISR**: não serve para dados por usuário.
- **Tudo cliente**: manda mais JavaScript e esconde dado em API pública.

## Consequências
- A tabela de rotas do `next build` deve bater com a tabela do ADR; diferenças viram atualização do ADR.
- O ADR-0008 pode forçar a troca do modelo de cache; o isolamento da camada de dados limita o estrago.

## Quando rever
Rever ao fim da E3 (preencher a coluna "medido") e na E9.
