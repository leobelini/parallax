# Requisitos

Status: linha de base v1 (19/12/2026). Fonte da verdade sobre **o que** o Parallax faz. As regras de domínio estão em [domain.md](domain.md) e o contrato HTTP em [api.md](api.md).

## 1. Visão

O Parallax é um console web pequeno usado por um banco fictício, o "Banco Aurora", para revisar as **divergências** encontradas quando o mesmo lote roda no sistema legado e no sistema novo. Analistas dão contexto, aprovadores decidem (aprovar ou rejeitar) e toda ação sensível deixa trilha de auditoria.

Todos os dados são sintéticos. O Parallax é um projeto de portfólio: não é cópia de nenhum produto real e não contém dados de nenhum empregador ou cliente.

## 2. Personas

| Persona | Papel | Objetivo | Dor hoje |
|---|---|---|---|
| Vera, auditora | `viewer` | Conferir o que foi decidido e por quê | Planilhas sem histórico |
| Carlos, analista | `analyst` | Entender cada divergência e deixar notas | Achar o registro certo entre milhares |
| Marta, aprovadora | `approver` | Decidir rápido e com segurança, em lote quando o risco é baixo | Medo de aprovar algo de risco alto por engano; duas pessoas decidindo a mesma linha |
| Davi, administrador | `admin` | Ver quem fez o quê e saber se o sistema está saudável | Sem trilha de auditoria; sem uma página única de status |

## 3. Histórias de usuário e critérios de aceite

Etapa = etapa de implementação em que a história é entregue (ver `docs/guide/`).

| ID | História | Critérios de aceite | Etapa |
|---|---|---|---|
| US-01 | Como qualquer usuário, vejo a lista de runs. | Mostra nome, data do lote, status e total de divergências de cada run. Existem estados vazio e de erro. | E1 |
| US-02 | Como qualquer usuário, abro uma run e navego pelas divergências. | A tabela carrega a primeira página rápido; "próxima página" usa cursor; a tela funciona com 100.000 linhas. | E2, E3 |
| US-03 | Como qualquer usuário, filtro divergências por status, severidade, campo e texto livre. | Os filtros ficam na URL (compartilhável, botão voltar funciona). O texto livre busca em `recordKey`, `legacyValue`, `newValue`. | E2, E3 |
| US-04 | Como qualquer usuário, abro uma divergência num drawer sem sair da run. | O drawer mostra os dois valores, severidade, status e histórico. O link direto da URL do drawer também funciona. | E3 |
| US-05 | Como qualquer usuário, alterno entre tema claro, escuro e alto contraste. | A escolha persiste; sem piscar o tema errado ao carregar; contraste atende WCAG 2.2 AA. | E4 |
| US-06 | Como qualquer usuário, troco o idioma entre pt-BR e inglês. | Todo texto visível, data e número seguem o idioma; sem recarregar; a escolha persiste. | E5 |
| US-07 | Como aprovador, aprovo ou rejeito uma divergência. | Regras R1, R2, R5 no servidor. A atualização otimista volta atrás se falhar. Versão velha mostra mensagem clara de conflito. | E6 |
| US-08 | Como aprovador, decido várias divergências `low`/`medium` de uma vez. | Seleção na página visível. Itens `high` são recusados com motivo por item (R4). Sucesso parcial é informado item a item. | E6 |
| US-09 | Como qualquer usuário, entro e saio com o provedor de identidade corporativo. | OIDC Authorization Code + PKCE. O navegador nunca guarda access nem refresh token. O logout encerra a sessão do servidor e a do IdP. | E7 |
| US-10 | Como cada papel, só faço o que meu papel permite. | A matriz do domain.md é aplicada na API e no BFF. Chamada direta à API sem permissão devolve 403. | E8 |
| US-11 | Como aprovador, reabro uma divergência decidida. | Exige justificativa (R3). O histórico guarda todas as decisões. | E8, E11 |
| US-12 | Como analista, adiciono uma nota em texto puro a uma divergência. | Máximo de 500 caracteres (R7). A nota mostra autor e hora. | E8 |
| US-13 | Como admin, leio a trilha de auditoria. | Lista ator, ação, alvo e hora; filtro por ator e ação; paginada. Só `admin` abre. | E8 |
| US-14 | Como qualquer usuário, leio valores não confiáveis (HTML, scripts, texto longo) sem risco. | Nenhum dos 8 valores-armadilha do [data-spec.md](data-spec.md) executa nem quebra o layout. Violações de CSP são reportadas. | E9 |
| US-15 | Como aprovador, busco e rolo 100.000 divergências sem travar. | Tabela virtualizada; busca com debounce; nenhuma tarefa longa acima do orçamento da NFR-07. | E10 |
| US-16 | Como aprovador, exporto as divergências filtradas para `.xlsx`. | O arquivo abre no Excel/Numbers; colunas tipadas; a exportação é auditada (R6); a UI continua responsiva. | E10 |
| US-17 | Como qualquer usuário, vejo o resumo de uma run. | Contagens por status e por severidade; o gráfico tem alternativa em texto/tabela. | E12 |
| US-18 | Como admin, vejo o status do sistema. | Versão, latência da API, alcance do IdP, hora da última checagem. | E13 |
| US-19 | Como analista, peço uma explicação de IA para uma divergência. | Transmite uma explicação curta; valores sensíveis são mascarados antes de sair do servidor; rótulo "gerado por IA"; funciona (com mensagem de contingência) quando a IA está desligada ou lenta. | E14 |
| US-20 | Como aprovador, imprimo o relatório de uma run. | Página própria para impressão com o resumo e as divergências decididas. Primeiro feita no app legado, depois migrada. | E15 |

## 4. Requisitos não funcionais

As metas são **hipóteses** até serem medidas. Cada etapa registra o valor medido no registro de andamento do projeto.

| ID | Área | Requisito | Medido em |
|---|---|---|---|
| NFR-01 | Latência da API | `GET /runs/run-003/divergences?limit=50` com p95 ≤ 150 ms num notebook de desenvolvimento, local, build de produção, 20 conexões simultâneas. | E2, E10 |
| NFR-02 | Web Vitals | Em `/runs/run-001`, build de produção: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 (Lighthouse e `web-vitals`). | E10, E12 |
| NFR-03 | Orçamento de JavaScript | JS do primeiro carregamento de `/runs` ≤ 170 kB gzip. Reajustar para a linha de base real depois da E3 e registrar. | E3, E12 |
| NFR-04 | Acessibilidade | WCAG 2.2 AA. Zero violações `serious`/`critical` do `axe` em toda tela e todo story do Storybook. Uso completo por teclado. | E4, E12 |
| NFR-05 | Segurança de sessão | Cookie de sessão `HttpOnly; Secure (fora de localhost); SameSite=Lax`. Nenhum token em HTML, JS, `localStorage` ou URL. | E7 |
| NFR-06 | Segurança de conteúdo | CSP estrita (sem `unsafe-inline` em scripts), Trusted Types em modo enforce, zero violações de CSP no uso normal. | E9 |
| NFR-07 | Tabelas grandes | Rolagem da tabela de 100.000 linhas mantém ≥ 55 fps e nenhuma tarefa longa > 100 ms num notebook de desenvolvimento. | E10 |
| NFR-08 | Exportação | 100.000 linhas exportadas em ≤ 10 s com memória limitada; a UI segue interativa. | E10 |
| NFR-09 | i18n | 100% dos textos da UI vêm de catálogos de mensagens (pt-BR, en). | E5 |
| NFR-10 | Cobertura de testes | Código de domínio ≥ 90% de linhas; cada pacote ≥ 80%. O CI falha abaixo do limiar. | E12 |
| NFR-11 | Observabilidade | Toda requisição leva um trace id do navegador ao BFF e à API; logs estruturados trazem esse id. | E13 |
| NFR-12 | Build | `pnpm i && turbo run lint typecheck test build` passa do zero; a segunda execução usa cache. | E1 |
| NFR-13 | Entrega | `docker compose up` sobe o sistema inteiro do zero; a suíte e2e passa contra ele. | E13 |
| NFR-14 | Navegadores | Últimas duas versões de navegadores Chromium, Firefox e Safari. Trusted Types é aplicado onde há suporte (Chromium). | E9 |

## 5. Fora de escopo

Banco de dados real (usar arquivo/memória), gestão de usuários, upload, e-mail, multi-tenant, pagamentos, mobile nativo, tenant real de SSO (o Microsoft Entra ID é estudado, não integrado, a menos que ele configure um tenant de desenvolvimento).

## 6. Glossário

- **Run**: uma execução de um lote comparada nos dois sistemas.
- **Divergência**: campo de um registro cujo valor difere entre legado e novo.
- **Decisão**: aprovar, rejeitar ou reabrir, com justificativa e autor.
- **BFF**: a parte servidor do app web. O navegador só fala com ele; ele guarda a sessão e chama a API.
- **IdP**: provedor de identidade (Keycloak localmente).
