# Checklist de code review

Use no PR de cada etapa (revise o seu próprio PR como se fosse de outra pessoa) e quando o mentor revisar.

## 1. Correção
- [ ] Cumpre os critérios de aceite da história e as regras R1 a R8 envolvidas.
- [ ] Casos de borda: lista vazia, `limit` máximo, texto de 5.000 caracteres, caracteres especiais, dois usuários ao mesmo tempo.
- [ ] Erros esperados têm tratamento e mensagem útil; nenhum `catch` vazio.
- [ ] Sem `as` escondendo um dado externo não validado.

## 2. Segurança
- [ ] Toda Server Action e Route Handler checa sessão e papel.
- [ ] Mutação confere `Origin`.
- [ ] Entrada validada com Zod na borda; saída não vaza detalhes internos.
- [ ] Nenhum segredo, token ou dado sensível em log, URL, HTML ou bundle.
- [ ] Nenhum `dangerouslySetInnerHTML`; dados não confiáveis renderizados como texto.
- [ ] Dependência nova: necessária, mantida, sem vulnerabilidade conhecida.

## 3. Acessibilidade
- [ ] Funciona só com o teclado; foco visível e ordem lógica.
- [ ] Papéis/ARIA só quando o HTML semântico não basta; rótulos em todos os controles.
- [ ] Contraste conferido nos três temas; não depende só de cor.
- [ ] `axe` sem violações.

## 4. Desempenho
- [ ] Sem JS de dados no cliente quando um Server Component resolve.
- [ ] `"use client"` na folha, não na árvore inteira.
- [ ] Listas grandes virtualizadas; busca com debounce.
- [ ] Orçamento de bundle respeitado; o que foi otimizado tem número antes/depois.

## 5. Arquitetura e legibilidade
- [ ] Regra de negócio no domínio, sem React/Next.
- [ ] Respeita as fronteiras (lint verde).
- [ ] Nomes dizem o que a regra faz; funções pequenas; sem duplicação óbvia.
- [ ] Não abstraiu antes da hora (segundo consumidor).
- [ ] ADR criado ou atualizado se houve decisão.

## 6. Testes
- [ ] Um teste por regra/caso novo, escrito antes ou junto (vermelho antes do verde).
- [ ] Asserts fortes (conteúdo, não só status); sem `process.env`/relógio reais.
- [ ] Teste de regressão para cada bug corrigido.

## 7. Documentação
- [ ] `docs/` atualizado se o comportamento, a API ou a configuração mudou.
- [ ] Mensagem de commit no padrão; PR explica o porquê, os riscos e como testar.
