# Plano de testes

Ferramentas e motivos: ADR-0015. Casos por etapa: `docs/guide/E<n>.md`. Este documento define a pirâmide e o que cada camada cobre.

## Pirâmide

| Camada | Ferramenta | O que cobre | Não cobre |
|---|---|---|---|
| Unidade (domínio) | Vitest | Regras R1 a R5 e invariantes, sem DOM, em milissegundos | Rede, React |
| Unidade (utilitários) | Vitest | Gerador de seed, cursor, mapeamento de erros, `rolesFromClaims`, mascaramento | — |
| Integração (API) | Vitest + requisições HTTP em memória | Cada endpoint: sucesso, 400, 401, 403, 404, 409, 422 e contrato OpenAPI | Navegador |
| Componente | Vitest + React Testing Library | Comportamento como o usuário usa (papéis ARIA, teclado), estados vazio/erro/carregando | Layout real, CSP |
| Contrato | teste de contrato | Resposta real bate com o OpenAPI | — |
| E2E | Playwright (build de produção) | Fluxos críticos com navegador real | Cada regra de negócio (já cobertas embaixo) |
| Acessibilidade | `axe` (Storybook e Playwright) | Violações detectáveis automaticamente | Experiência com leitor de tela (revisão manual) |
| Performance | Lighthouse CI + orçamentos; `autocannon` | Web Vitals e tamanho de JS; latência da API local | Produção |
| Mutação (opcional) | Stryker ou mutação manual | Se os testes de domínio pegam erro | — |

## Fluxos e2e obrigatórios
1. Login com Keycloak, ver a lista, logout (E7).
2. Filtrar na URL, abrir o drawer, voltar (E3).
3. Aprovar uma divergência `low`; rejeitar com justificativa; ver o conflito 409 com duas abas (E6).
4. Decisão em massa com itens `high` recusados (E6).
5. Papéis: viewer não vê botões e a chamada direta é 403 (E8).
6. Valores T1 a T3 não executam; a violação de CSP é reportada (E9).
7. Rolar a run de 100.000 linhas e exportar (E10).
8. Trocar tema e idioma e manter a escolha (E4, E5).
9. Falha da API mostra a tela de erro padrão (E5).

## Matriz papel × ação (E8)
Um teste parametrizado percorre cada célula de [domain.md](domain.md) para a API **e** para o BFF (4 papéis × ações). Meta: 100% das células.

## Orçamentos (CI da E12)
- Cobertura: domínio ≥ 90%, pacotes ≥ 80% (NFR-10).
- JS de primeiro carregamento de `/runs` ≤ o valor registrado na E3 (NFR-03).
- LCP, INP, CLS (NFR-02) no Lighthouse CI.
- `axe`: zero `serious`/`critical` (NFR-04).
- O CI **deve falhar de propósito** em cada um (prove com uma mudança que estoura o orçamento).

## Dados de teste
Seed determinístico de [data-spec.md](data-spec.md). Testes não dependem de hora nem de `process.env` reais.

## Revisão dos próprios testes
1. Procurar asserts fracos: só status, só `toHaveProperty`, `expect` fora de `it`.
2. Mutação manual: mudar uma linha do código de produção por vez e contar quantos testes falham.
3. Mutação sobrevivente = lacuna de teste ou mutação equivalente; provar qual.
