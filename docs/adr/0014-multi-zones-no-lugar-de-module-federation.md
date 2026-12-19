# ADR-0014: Micro-frontends: Multi-Zones primeiro

- **Status:** Proposto (confirmar na E16 com o experimento)
- **Etapa:** E16
- **Data:** 19/12/2026

## Contexto
A vaga lista Micro-frontends e Modular Monolith como desejáveis. O projeto é de um time só; o custo precisa ser medido, não assumido.

## Decisão
Fazer um experimento pequeno com **Next Multi-Zones** (documentado em `multi-zones.md` na doc instalada): uma zona `apps/reports` servida sob a mesma origem pelo proxy, consumindo `ui` e `core`. Comparar com manter o relatório como módulo no `web` (monólito modular). Registrar build, tamanho, consistência de versões e deploy independente.

## Alternativas consideradas
- **Module Federation**: deploy independente com compartilhamento em runtime; mais complexo e com suporte no Next sujeito a verificação.
- **iframes**: isolamento total, UX e a11y ruins.
- **Não fazer o experimento**: sem evidência.

## Consequências
- Navegação entre zonas é **hard navigation** (doc).
- Sessão precisa valer nas duas zonas (mesma origem e cookie).

## Quando rever
Este ADR é o resultado da E16.
