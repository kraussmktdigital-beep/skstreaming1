# Arquitetura proposta

## Primeira fase
1. Web Next.js: descoberta, perfis, salas e experiência responsiva.
2. App Expo: experiência complementar Android/iOS.
3. Backend/API: autenticação, autorização, perfis, salas, chat, eventos de presentes.
4. PostgreSQL: dados relacionais.
5. Serviço de vídeo: ingestão e distribuição ao vivo, selecionado após estimar audiência e orçamento.
6. Pagamentos: integração Pix/gateway apenas após desenho jurídico, antifraude e reconciliação financeira.

## Subdomínios planejados
- `skstreaming.com`: página e plataforma web.
- `www.skstreaming.com`: redirecionar para domínio principal.
- `app.skstreaming.com`: opcional, se a aplicação for separada.
- `studio.skstreaming.com`: painel do criador, quando houver necessidade.

## Segurança antes de produção
- Autenticação e autorização no servidor.
- Políticas de acesso por linha no banco (RLS, se Supabase for escolhido).
- Rate limiting e proteção contra spam.
- Moderação, denúncia, bloqueio e trilha de auditoria.
- Segredos somente em variáveis de ambiente do servidor.
- Testes de carga e observabilidade.
- Revisão jurídica do modelo de cotas antes de qualquer oferta, venda ou negociação.

## Domínio
O domínio fica no Registro.br. Depois de criar o projeto na hospedagem, usar exatamente os registros DNS que o provedor indicar. Não substituir nameservers nem apagar registros existentes sem revisar e guardar uma cópia.
