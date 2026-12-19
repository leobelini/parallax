# Modelo de ameaças (STRIDE enxuto)

Escopo: Parallax completo (web/BFF, API, IdP, IA). Método: STRIDE por fronteira de confiança. Este documento é o ponto de partida; na E9 cada linha é conferida contra o que foi implementado e marca o resultado na coluna "Verificado".

## Ativos
1. Decisões e trilha de auditoria (integridade e não repúdio).
2. Sessões e tokens (confidencialidade).
3. Valores das divergências, incluindo documentos (fictícios, mas tratados como sensíveis).
4. Disponibilidade do console durante a revisão de um lote.

## Fronteiras de confiança
- Navegador ↔ BFF (internet/rede interna): tudo que vem do navegador é não confiável.
- BFF ↔ API: rede interna; ainda assim a API autentica e autoriza.
- BFF ↔ IdP: tokens trocados servidor a servidor.
- BFF ↔ provedor de IA: dado sai da fronteira da empresa.
- Dados das divergências: **conteúdo não confiável**, mesmo vindo "de dentro".

## Ameaças e mitigações

| ID | STRIDE | Ameaça | Mitigação planejada | Etapa | Teste que prova | Verificado |
|---|---|---|---|---|---|---|
| TM-01 | Spoofing | Roubo do cookie de sessão por XSS | Cookie `HttpOnly`; CSP estrita; Trusted Types | E7, E9 | e2e: `document.cookie` não mostra a sessão; payloads T1 a T3 não executam | |
| TM-02 | Spoofing | Login forjado (CSRF de login, código interceptado) | `state`, `nonce`, PKCE | E7 | unitário: `state` errado → recusa; `nonce` errado → recusa | |
| TM-03 | Spoofing | Cookie de sessão adulterado ou adivinhado | Id opaco aleatório (≥ 128 bits) guardado no servidor | E7 | unitário: id inexistente → 401 | |
| TM-04 | Tampering | Decisão forjada por POST direto (CSRF) | `SameSite=Lax`; checagem de `Origin`; Server Actions com `allowedOrigins` se houver proxy | E9 | e2e/integração: POST com `Origin` de outro site → 403 | |
| TM-05 | Tampering | Dois aprovadores sobrescrevem um ao outro | `version` e 409 (R5) | E6 | integração: versão velha → 409 | |
| TM-06 | Tampering | Valor com HTML/JS altera a página (XSS armazenado) | Renderizar como texto; sem `dangerouslySetInnerHTML`; CSP; Trusted Types | E9 | e2e com T1 a T3 | |
| TM-07 | Tampering | Fórmula maliciosa na planilha exportada (`=cmd|...`) | Prefixar `'` em células que começam com `= + - @` | E10 | unitário do exportador com T-valores | |
| TM-08 | Repudiation | "Eu não aprovei isso" | Auditoria de decide/reopen/note/export/ai_explain com ator e hora (R6) | E8 | integração: cada ação cria uma entrada | |
| TM-09 | Info disclosure | Token no HTML, JS, URL ou `localStorage` | Tokens só no servidor (BFF) | E7 | e2e: busca por tokens no DOM, storage e rede do navegador | |
| TM-10 | Info disclosure | Resposta por usuário guardada em cache compartilhado | `Cache-Control: private, no-store` | E2, E7 | integração: cabeçalho presente nas respostas autenticadas | |
| TM-11 | Info disclosure | Documento/dado sensível enviado à IA | Mascaramento antes de enviar; lista do que nunca vai | E14 | unitário: `000.123.456-00` não aparece no payload do provedor | |
| TM-12 | Info disclosure | Vazamento por erro 500 com stack | Erro genérico + request id | E2 | integração: forçar exceção → corpo sem stack | |
| TM-13 | Info disclosure | Segredo no repositório ou no bundle | `.env` ignorado; sem `NEXT_PUBLIC_` para segredos; varredura de segredos no CI | E1, E13 | CI: varredura passa; bundle sem o segredo | |
| TM-14 | Denial of service | Consulta/exportação pesada derruba a API | Limites (`limit` ≤ 200, `q` ≤ 100, corpo ≤ 100 kB); exportação em stream; limite de taxa na IA | E2, E10, E14 | integração: parâmetros acima do limite → 400/422 | |
| TM-15 | Elevation | Usuário comum chama endpoint de admin | RBAC no BFF e na API (R8) | E8 | matriz papel × ação (cada célula) | |
| TM-16 | Elevation | `AUTH_MODE=dev` esquecido em produção | A API se recusa a iniciar | E2 | unitário: `NODE_ENV=production` + `dev` → erro de boot | |
| TM-17 | Elevation | Prompt injection manda a IA "aprovar tudo" | IA só explica (sem ferramentas nem ações); conteúdo como dado; saída como texto | E14 | integração com T8: nenhuma decisão é criada; saída sem HTML | |
| TM-18 | Tampering | Dependência vulnerável ou comprometida | Lockfile; `pnpm audit`/OSV; atualização revisada; sem scripts de build não aprovados | E9, E13 | CI: auditoria sem vulnerabilidade alta/crítica não tratada | |

## Riscos aceitos
- Sessão em memória (ADR-0003): reiniciar o servidor derruba as sessões. Aceitável em portfólio.
- Dados sintéticos: não há risco de privacidade real, mas o código trata os campos como se houvesse.
