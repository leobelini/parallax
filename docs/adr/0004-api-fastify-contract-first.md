# ADR-0004: API em Fastify, contract-first com OpenAPI

- **Status:** Aceito
- **Etapa:** E2
- **Data:** 19/12/2026

## Contexto
A API precisa de validação, erros padronizados, boa performance com listas grandes e um contrato OpenAPI que os tipos do front consumam.

## Decisão
Usar **Fastify**. O **arquivo OpenAPI é a fonte do contrato** (escrito à mão a partir de [api.md](../api.md)); `openapi-typescript` gera os tipos; os schemas **Zod** validam em runtime (`fastify-type-provider-zod`); um teste de contrato confere que as respostas reais batem com o OpenAPI. Erros em RFC 9457 por um `errorHandler` único.

## Alternativas consideradas
- **Hono**: leve e moderno; fica como alternativa. Fastify tem ecossistema de plugins e schema nativo, o que facilita o contrato.
- **Express**: o mais conhecido, porém sem validação/serialização por schema embutidas e com o problema conhecido de erros do body-parser caírem em 500 se não mapeados.
- **NestJS**: grande demais para meia dúzia de endpoints.

## Consequências
- Dois lugares descrevem o formato (OpenAPI e Zod); o teste de contrato impede divergência.
- Mapear erros do parser de corpo (JSON inválido → 400; corpo grande → 413) para não virarem 500.

## Quando rever
Rever se o número de endpoints passar de ~30.
