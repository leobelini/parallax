# Documentação do Parallax

Ordem de leitura sugerida:

1. [requirements.md](requirements.md): o que o sistema faz (histórias, critérios de aceite, requisitos não funcionais).
2. [domain.md](domain.md): entidades, estados, regras R1 a R8 e matriz de papéis.
3. [api.md](api.md): contrato HTTP e rotas do BFF.
4. [data-spec.md](data-spec.md): dados sintéticos e os 8 valores-armadilha.
5. [architecture.md](architecture.md): contexto, contêineres, pastas, regras de dependência, fluxo de login, renderização por rota.
6. [adr/](adr/README.md): decisões de arquitetura.
7. [security/](security/): modelo de ameaças, OWASP, Keycloak × Entra ID.
8. [test-plan.md](test-plan.md), [conventions.md](conventions.md), [stack.md](stack.md), [runbook.md](runbook.md), [code-review-checklist.md](code-review-checklist.md).
9. [guide/](guide/README.md): **guia de estudo por etapa** (E1 a E16) com o que implementar, casos de teste, armadilhas e "pronto quando".

## O que já está pronto e o que ele implementa
- **Pronto (documentação):** tudo acima.
- **Ele implementa:** todo o código, os testes, as configurações, o arquivo OpenAPI, o Dockerfile/compose, os workflows de CI e a página legada.
- **Ele só confere e atualiza:** as colunas "Verificado"/"Evidência" dos documentos de segurança, a coluna "medido" dos ADRs e os números das metas, conforme cada etapa mede.

Documentos marcados como "Proposto" (ADR-0002, 0008, 0014) dependem de um experimento da etapa para virar "Aceito".
