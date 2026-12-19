# ADR-0008: CSP estrita: nonce ou hashes (SRI)

- **Status:** Proposto (decidir na E9 com experimento)
- **Etapa:** E9
- **Data:** 19/12/2026

## Contexto
Uma CSP sem `unsafe-inline` em scripts precisa liberar os scripts do Next. A doc diz que **nonce exige renderização totalmente dinâmica** (a página estática é gerada sem requisição, então não recebe nonce) e é **incompatível com Partial Prerendering**. Em uma verificação anterior (projeto de estudo separado, sem navegador), com `cacheComponents` ligado a página `/` era estática, o header tinha nonce novo e as tags `<script>` do HTML **não** tinham `nonce`; desligando `cacheComponents` e `partialPrefetching` e usando `connection()`, os scripts receberam o nonce. A doc também lista, como alternativa experimental, CSP por **hash via Subresource Integrity** (`experimental.sri`), que mantém a geração estática.

## Decisão
Experimentar na E9 as opções A, B e C e registrar o resultado neste ADR:
- **A. Nonce + páginas dinâmicas** (`proxy.ts` gera o nonce; `cacheComponents` desligado; `await connection()`). Verificada na cópia de estudo.
- **B. Hashes por SRI** (`experimental.sri`) mantendo `cacheComponents`. Não verificada: é experimental.
- **C. `unsafe-inline` só em estilos** e nonce/hash em scripts.
**Expectativa inicial:** A, porque o app é autenticado e não ganha nada com HTML estático. Se A for escolhida, `'use cache'` deixa de existir; o cache passa para o modelo anterior (`fetch` com `revalidate`/tags, `unstable_cache`), descrito em `caching-without-cache-components.md`. O isolamento da camada de dados (ADR-0002) existe para essa troca custar um arquivo.

## Alternativas consideradas
- **`unsafe-inline` em scripts**: derrota o propósito da CSP contra XSS.
- **Sem CSP**: reprovado pelos requisitos NFR-06.

## Consequências
- Trade-off: segurança estrita contra shell estático e cache de CDN.
- Trusted Types (report-only, depois enforce) também precisa conviver com os scripts do Next e do tema.
- Verificar no **navegador** (nenhuma das verificações anteriores usou navegador).

## Quando rever
Este ADR é o resultado da E9; mudar de A para B quando SRI deixar de ser experimental.
