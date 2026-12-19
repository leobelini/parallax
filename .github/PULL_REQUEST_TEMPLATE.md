## O que mudou
<!-- Etapa (E<n>), função nova e regras/telas/endpoints envolvidos -->

## Por quê
<!-- Problema que resolve; decisão tomada (link do ADR, se houver) -->

## Como testar
<!-- Comandos e passos manuais -->

## Evidências
- [ ] `pnpm lint` · `pnpm typecheck` · `pnpm test` · `pnpm build`
- [ ] `pnpm e2e` (quando a etapa tem fluxo de navegador)
- [ ] Medições (números antes/depois) quando a etapa pede

## Riscos e o que NÃO foi verificado
<!-- Seja específico: navegador real, Docker, carga, etc. -->

## Checklist (docs/code-review-checklist.md)
- [ ] Segurança: sessão e papel checados no servidor; `Origin` nas mutações; entrada validada
- [ ] Acessibilidade: teclado, foco, contraste, `axe`
- [ ] Testes novos para cada regra/caso
- [ ] Docs e ADRs atualizados
