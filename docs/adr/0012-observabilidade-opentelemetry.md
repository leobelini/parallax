# ADR-0012: Observabilidade com OpenTelemetry, sem fornecedor

- **Status:** Aceito
- **Etapa:** E13
- **Data:** 19/12/2026

## Contexto
Em ambiente on-premises não se pode assumir um SaaS de monitoramento. Precisamos correlacionar um clique no navegador com o log da API.

## Decisão
Instrumentar web (via `instrumentation.ts`, conforme `open-telemetry.md` da doc do Next) e api com **OpenTelemetry**, exportando por OTLP para um coletor e um visualizador de traces locais (Jaeger) no compose. Propagar `traceparent` do navegador ao BFF e à API; logs JSON com `traceId` e `requestId`.

## Alternativas consideradas
- **Sentry/Datadog direto**: bons, mas amarram a um fornecedor; podem ser configurados depois como destino do OTLP.
- **Só logs**: não mostra a cadeia da requisição.

## Consequências
- O que **não** é medido: produção, volume real e custo de retenção.
- Cuidado para não colocar dado sensível em atributos de span.

## Quando rever
Rever se houver um backend de observabilidade corporativo.
