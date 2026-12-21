# ADR-0015: Estratégia e ferramentas de teste

- **Status:** Aceito; escolha de lint substituída pelo [ADR-0017](0017-oxlint.md)
- **Etapa:** E1 a E12
- **Data:** 19/12/2026

## Contexto
Qualidade precisa estar em todas as etapas, e a vaga cita testes unitários, de componente, e2e, a11y e performance.

## Decisão
**Vitest** (unitário, integração), **React Testing Library** (componente), **Playwright** (e2e, com `@axe-core/playwright`), **Lighthouse CI** com orçamentos, **ESLint** com regras de a11y e segurança, **SonarQube** (Docker) ou SonarCloud. Pirâmide e casos em [test-plan.md](../test-plan.md). Limiar de cobertura no CI (NFR-10).

## Alternativas consideradas
- **Jest**: equivalente, mas Vitest é o padrão adotado no projeto.
- **Cypress**: também aceito pela vaga; Playwright cobre múltiplos navegadores e é o que ele já usa.

## Consequências
- E2E contra build de produção, não contra `dev`.
- Teste instável é investigado (causa), não repetido.

## Quando rever
Rever se o tempo da suíte passar de ~10 minutos.
