# ADR-0017: Oxlint para análise estática

- **Status:** Aceito
- **Etapa:** E1
- **Data:** 20/12/2026
- **Substitui:** [ADR-0009](0009-fronteiras-eslint-boundaries.md) e a escolha de ESLint no [ADR-0015](0015-estrategia-de-testes.md); as demais decisões do ADR-0015 permanecem.

## Contexto
O projeto usa TypeScript 7.1.2. Em 20/12/2026, `typescript-eslint` 8.76.0 e `eslint-config-next` 16.5.3 declaravam suporte a TypeScript `>=4.8.4 <6.1.0`. Usá-los com TypeScript 7 ficaria fora da faixa declarada.

## Decisão
Adotar **Oxlint** para o lint, mantendo `tsc --noEmit` como verificação de tipos separada. A versão consultada no npm é 1.98.0. A configuração e sua execução no CI ainda precisam ser implementadas e verificadas.

Para a E11, escolher e testar uma forma de verificar as fronteiras de módulos compatível com a configuração adotada; `eslint-plugin-boundaries` e `dependency-cruiser` são alternativas a avaliar, sem presumir compatibilidade. Uma fixture de import proibido deve fazer a verificação falhar.

## Alternativas consideradas
- **ESLint com `typescript-eslint` e TypeScript 6:** respeita as faixas declaradas, mas exigiria trocar a versão de TypeScript do projeto.
- **ESLint com TypeScript 7 fora da faixa declarada:** pode funcionar, mas não tem compatibilidade declarada pelos pacotes consultados.

## Consequências
- Oxlint não é automaticamente equivalente às regras e aos plugins do ESLint. Avaliar explicitamente cobertura de acessibilidade, segurança e fronteiras nas etapas correspondentes.
- Análise de tipos no Oxlint é opcional e exige backend próprio; não substitui a verificação de tipos do projeto.
- A vaga cita ESLint: usar Oxlint não comprova experiência prática com ESLint neste projeto.

## Fontes
- `npm view typescript-eslint@8.76.0 peerDependencies` e `npm view eslint-config-next@16.5.3 peerDependencies`, consultados em 20/12/2026.
- [Plugins do Oxlint](https://oxc.rs/docs/guide/usage/linter/plugins.html) e [análise com tipos](https://oxc.rs/docs/guide/usage/linter/type-aware.html).

## Quando rever
Rever se as regras necessárias não estiverem disponíveis ou não puderem ser verificadas no CI, ou quando houver suporte declarado a TypeScript 7 nas ferramentas ESLint avaliadas.
