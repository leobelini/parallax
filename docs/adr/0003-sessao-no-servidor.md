# ADR-0003: Sessão no servidor com cookie opaco

- **Status:** Aceito
- **Etapa:** E7
- **Data:** 19/12/2026

## Contexto
O BFF precisa guardar tokens (access, refresh, id) que não podem ir ao navegador. Em um estudo anterior foi usado cookie assinado com o payload dentro; aqui o conteúdo é sensível.

## Decisão
Guardar a sessão **no servidor** (store em memória no desenvolvimento, interface para trocar por Redis) e mandar ao navegador só um id opaco em cookie `HttpOnly; Secure` (fora de localhost) `SameSite=Lax`. Rotação do id no login, expiração absoluta e por inatividade, revogação no logout. Tokens renovados no servidor com rotação do refresh token.

## Alternativas consideradas
- **Cookie assinado/criptografado com o payload dentro** (sessão stateless): sem store, mas tokens viajam no cookie, o tamanho cresce e a revogação é difícil.
- **Token no `localStorage`/memória do navegador (SPA pura)**: exposto a XSS.

## Consequências
- Em memória, a sessão some ao reiniciar e não escala horizontalmente; para on-prem com várias instâncias seria preciso um store compartilhado (documentar, não implementar).
- Server Actions e Route Handlers precisam checar a sessão cada um.

## Quando rever
Rever se o app passar a ter mais de uma instância.
