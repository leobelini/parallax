# ADR-0007: i18n com next-intl

- **Status:** Aceito
- **Etapa:** E5
- **Data:** 19/12/2026

## Contexto
Textos em pt-BR e en, datas/números/moeda localizados, troca sem recarregar, funcionando em Server e Client Components.

## Decisão
Usar **`next-intl`** (listado na doc do Next sobre internacionalização). Catálogos JSON por idioma; chaves por feature; `Intl` para formatos. Idioma escolhido pelo usuário em cookie (sem prefixo de rota) para não duplicar URLs.

## Alternativas consideradas
- **i18next/react-i18next**: muito usado, mas exige mais cola com Server Components.
- **Lingui, Paraglide**: boas, menos comuns.
- **Rotas com prefixo `/pt`, `/en`**: bom para SEO, sem valor num app interno.

## Consequências
- Teste que falha se uma chave existir em um idioma e faltar no outro.
- Mensagens com plural e formatação usam ICU.

## Quando rever
Rever se aparecer necessidade de SEO por idioma.
