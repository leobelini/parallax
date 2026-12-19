# ADR-0010: Exportação .xlsx em stream com exceljs

- **Status:** Aceito
- **Etapa:** E10
- **Data:** 19/12/2026

## Contexto
Exportar até 100.000 linhas sem travar a UI nem estourar memória, com colunas tipadas.

## Decisão
Usar **`exceljs`** no modo de escrita em stream (`WorkbookWriter`) na API, repassado pelo BFF como resposta em stream. Valores de célula que começam com `=`, `+`, `-` ou `@` recebem `'` na frente (injeção de fórmula). Exportar gera auditoria.

## Alternativas consideradas
- **SheetJS**: popular, mas o pacote do npm está defasado e a distribuição oficial é por CDN própria; mais atrito num monorepo.
- **CSV**: simples, porém sem tipos e com problemas de codificação/Excel; o requisito pede arquivo do Office.
- **Gerar no cliente**: carrega 100 mil linhas no navegador.

## Consequências
- Medir tempo e memória (NFR-08) e registrar.
- Abrir o arquivo de verdade no Excel/Numbers; a validação automática não basta.

## Quando rever
Rever se `exceljs` ficar sem manutenção.
