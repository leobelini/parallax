# ADR-0009: Fronteiras entre módulos verificadas no lint

- **Status:** Substituído por [ADR-0017](0017-oxlint.md)
- **Etapa:** E11
- **Data:** 19/12/2026

## Contexto
Feature-based só funciona se as regras de dependência forem verificadas por máquina.

## Decisão
Usar **`eslint-plugin-boundaries`** com as regras de [architecture.md](../architecture.md) seção 3 (feedback no editor e no CI). `dependency-cruiser` entra só se for preciso gerar o grafo visual.

## Alternativas consideradas
- **`dependency-cruiser`** sozinho: ótimo grafo e regras, mas fora do ESLint (outra etapa de CI e outro feedback).
- **Só revisão de código**: não escala.
- **Nx module boundaries**: exigiria Nx (ADR-0001).

## Consequências
- Regras novas exigem manter os `elements` do plugin alinhados às pastas.
- Um teste que tenta um import proibido (num arquivo de fixture) prova que a regra quebra o lint.

## Quando rever
Rever se o ESLint ficar lento no CI.
