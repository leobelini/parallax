# ADR-0011: IA atrás de uma porta, com provedor falso por padrão

- **Status:** Aceito
- **Etapa:** E14
- **Data:** 19/12/2026

## Contexto
A vaga pede integração de IA considerando arquitetura, segurança e UX. Chamar um modelo com dados de banco, e conteúdo não confiável, é arriscado.

## Decisão
A feature fala com uma **porta** (`ExplainPort`) que o domínio define; o adapter padrão é um **provedor falso determinístico**; um provedor real só entra por `AI_PROVIDER` e `AI_API_KEY`. Fluxo: checar sessão e papel → limitar taxa → **mascarar** dados sensíveis → enviar o conteúdo da divergência como **dado**, nunca como instrução → transmitir a resposta como **texto** → auditar. Sem chave, a feature mostra uma mensagem de contingência.

## Alternativas consideradas
- **Chamar o provedor no navegador**: expõe a chave e os dados.
- **SDK espalhado pelo código**: acopla o domínio a um fornecedor.
- **Sem IA**: ignora um requisito explícito.

## Consequências
- Testes com fixtures (incluindo T8 de [data-spec.md](../data-spec.md)); prompt injection não é "resolvido", é mitigado e documentado.
- Registrar o que **não** é enviado ao modelo.

## Quando rever
Rever ao trocar de provedor ou ao permitir ações automáticas (hoje a IA só explica).
