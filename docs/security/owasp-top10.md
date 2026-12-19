# OWASP Top 10 → o que o Parallax faz

Edição **2021** das categorias. Confira se existe uma edição mais recente antes de publicar e atualize a tabela se os nomes mudaram.

| Categoria | O que o Parallax faz | Etapa | Evidência (preencher na E9) |
|---|---|---|---|
| A01 Controle de acesso quebrado | RBAC no BFF e na API; matriz papel × ação testada; sem confiar em botão escondido | E8 | |
| A02 Falhas criptográficas | Tokens só no servidor; cookies `Secure` fora de localhost; HTTPS no modo on-prem; sem segredo no cliente | E7, E13 | |
| A03 Injeção | Texto renderizado como texto; sem HTML dinâmico; validação Zod nas bordas; sem concatenar em consultas; prefixo anti-fórmula no XLSX | E2, E9, E10 | |
| A04 Design inseguro | Modelo de ameaças; regras R1 a R8 no domínio; IA sem ações automáticas | E1, E9, E14 | |
| A05 Configuração insegura | CSP estrita, Trusted Types, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`, `Permissions-Policy`; `AUTH_MODE=dev` bloqueado em produção; erros sem stack | E2, E9 | |
| A06 Componentes vulneráveis | Lockfile, `pnpm audit`/OSV, atualização revisada, varredura de imagem | E9, E13 | |
| A07 Falhas de identificação e autenticação | OIDC + PKCE, `state`, `nonce`, rotação de sessão, expiração, logout real | E7 | |
| A08 Falhas de integridade de software e dados | Lockfile e builds do CI; SRI/hashes (ADR-0008); scripts de build de dependências aprovados à mão | E9, E13 | |
| A09 Falhas de log e monitoramento | Auditoria (R6); logs estruturados com `traceId`; sem dado sensível em log | E8, E13 | |
| A10 SSRF | A API e o BFF só chamam destinos fixos de configuração (API, IdP, provedor de IA); nenhuma URL vinda do usuário é buscada no servidor | E7, E14 | |
