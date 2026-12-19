# ADR-0016: Keycloak como IdP local; Entra ID como estudo

- **Status:** Aceito
- **Etapa:** E7
- **Data:** 19/12/2026

## Contexto
Precisamos de um IdP OIDC rodando localmente, com grupos e opcionalmente LDAP. O Microsoft Entra ID não roda localmente.

## Decisão
Usar **Keycloak** em Docker com um realm de importação (usuários e grupos fictícios) e, opcionalmente, **OpenLDAP** federado. Documentar as diferenças para o Entra ID em [security/keycloak-vs-entra-id.md](../security/keycloak-vs-entra-id.md) como **estudo**.

## Alternativas consideradas
- **Mock leve de OIDC**: mais rápido, mas esconde a complexidade real (grupos, logout, rotação).
- **Entra ID real**: exige tenant; fica opcional e só vira "implementado" se for configurado de verdade.

## Consequências
- O app depende só de OIDC padrão e da claim `groups`; trocar de IdP é configuração.
- Tag da imagem a escolher e anotar (não verificada).

## Quando rever
Rever se for configurado um tenant de desenvolvimento do Entra ID.
