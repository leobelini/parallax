# Keycloak (implementado) × Microsoft Entra ID (estudo)

Este quadro é **estudo**: foi escrito de memória sobre produtos conhecidos e **não foi conferido contra a documentação atual** nem contra um tenant. Antes de afirmar qualquer linha, confira na doc da Microsoft. O Parallax implementa só o lado Keycloak.

| Tema | Keycloak (local) | Entra ID |
|---|---|---|
| Emissor (`iss`) | `http://localhost:8080/realms/<realm>` | `https://login.microsoftonline.com/<tenantId>/v2.0` (endpoint v2.0) |
| Descoberta | `<iss>/.well-known/openid-configuration` | mesmo padrão sob o endpoint v2.0 do tenant |
| Cadastro do app | cliente OIDC confidencial no realm | "App registration" (redirect URI, segredo ou certificado) |
| Identidade estável do usuário | `sub` | `sub` é por aplicação; para um id estável no tenant usar `oid` (e `tid` para o tenant) |
| Grupos | claim `groups` com nomes (ou caminhos, como `/parallax-approver`), via mapper | claim `groups` com **ids (GUIDs)** dos grupos; precisa ser habilitada; alternativa: **app roles** na claim `roles` |
| Muitos grupos | sem limite prático na claim | acima de um limite (por volta de 200 no JWT) a claim de grupos some e o token traz uma referência: é preciso consultar o Microsoft Graph ("group overage") |
| Audiência do access token | configurável por mapper | para API própria, expor um escopo (`api://<client-id>/<escopo>`); versão do token (v1/v2) importa para `iss` e `aud` |
| Refresh | escopo `offline_access`, rotação configurável | escopo `offline_access`; políticas de sessão e Acesso Condicional podem encurtar |
| Logout | `end_session_endpoint` com `id_token_hint` e `post_logout_redirect_uri` | endpoint de logout do v2.0 com `post_logout_redirect_uri`; sessão única (SSO) pode manter outras apps logadas |
| Segurança extra | autenticação multifator por fluxo | MFA e Acesso Condicional gerenciados pelo tenant |
| LDAP | federação de usuários (OpenLDAP/AD) como provedor | sincronização/Entra Connect ou Entra Domain Services; o app não fala LDAP direto |

## O que muda no código do Parallax ao trocar de IdP
1. `OIDC_ISSUER`, `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET` (ou certificado).
2. A função que transforma a claim de grupos em papel: nomes → GUIDs (ou `roles`).
3. Tratamento de overage (consulta ao Graph) se o usuário tiver muitos grupos.
4. Validação de `iss` e `aud` conforme a versão do token.

Isolar o item 2 numa função pura (`rolesFromClaims`) com testes torna a troca pequena.
