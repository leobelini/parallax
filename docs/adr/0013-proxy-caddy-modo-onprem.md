# ADR-0013: Reverse proxy com Caddy no modo on-premises

- **Status:** Aceito
- **Etapa:** E13
- **Data:** 19/12/2026

## Contexto
O modo on-prem precisa de uma entrada única com TLS e roteamento por caminho (web, legacy, reports).

## Decisão
Usar **Caddy** no compose, com TLS local e roteamento por caminho para os apps. Ele também serve para o strangler da E15 (rota por rota).

## Alternativas consideradas
- **nginx**: ubíquo, mais configuração para TLS local.
- **Traefik**: ótimo com Docker, mais conceitos.
- **Sem proxy**: não demonstra o cenário on-prem.

## Consequências
- Cabeçalhos de segurança ficam no Next (`proxy.ts`); o proxy não os duplica.
- Tag da imagem a escolher e anotar (não verificada).

## Quando rever
Rever se a infraestrutura do cliente já tiver um proxy padrão.
