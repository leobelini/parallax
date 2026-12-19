# Parallax

Console web para **revisar divergências entre a saída de um lote no sistema legado e no sistema novo**, num banco fictício ("Banco Aurora"). Analistas anotam, aprovadores decidem, e tudo deixa trilha de auditoria.

> **Status: planejado.** Existe a documentação completa e o guia por etapa; **nenhuma linha de código foi escrita ainda**. Este README é atualizado ao fim de cada etapa e só passa a descrever o que foi construído e medido.

É um projeto de portfólio com dados 100% sintéticos, construído em 16 etapas pequenas. Cada etapa entrega uma função nova e pratica um requisito de uma vaga de Engenheiro Front-end/Full-stack sênior (Next.js): monorepo, API REST com OpenAPI, Next.js (App Router, Server Components), Design System com temas e acessibilidade, i18n, estado e formulários, OIDC/SSO com BFF, autorização, segurança do front (CSP, Trusted Types, XSS, CSRF), grandes volumes, arquitetura limpa, testes e qualidade, observabilidade, Docker/CI, IA com segurança, modernização de legado e micro-frontends.

## Documentação
Comece por [docs/README.md](docs/README.md).

## Como rodar
Ainda não se aplica. Quando a E1 estiver pronta, esta seção terá os comandos reais (ver o contrato de scripts em [docs/conventions.md](docs/conventions.md)).

## Resultados medidos
Nenhum ainda. Esta seção será preenchida com números reais (latência, Web Vitals, FPS, tamanho de bundle, tempo de CI) conforme as etapas medirem.

## Limites (o que este projeto não prova)
- Alto volume real de acessos, usuários simultâneos e SLA: só há teste de carga local.
- Ambiente corporativo regulado, com auditoria e compliance reais.
- Liderança de time e decisões com impacto de negócio.
- Microsoft Entra ID real (o estudo existe; a integração só conta se houver tenant de verdade), Angular e Jira.
- Operação em produção.
