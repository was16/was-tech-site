---
title: AI Support Copilot
summary: Uma caixa de atendimento para lojas online que esconde dados pessoais antes de guardar a mensagem. Triagem e rascunhos com IA vêm a seguir.
coverAlt: Caixa de entrada do AI Support Copilot com uma lista de chamados e um chamado aberto em que o nome e o e-mail do cliente estão mascarados.
---

## Problema

Lojas pequenas respondem às mesmas perguntas por e-mail o dia todo. Usar IA para ajudar costuma significar enviar nomes, endereços e telefones dos clientes para outra empresa.

## Solução

Os e-mails dos clientes viram chamados em uma única caixa de entrada. Os dados pessoais são trocados por etiquetas antes de qualquer coisa ser salva, e os valores originais ficam criptografados em um lugar separado.

Hoje já funciona receber, mascarar e ler os chamados, com a caixa de entrada atualizando ao vivo. As etapas de IA ainda não foram construídas. A loja da demonstração é fictícia.

## Arquitetura

1. Um fluxo no n8n lê a caixa de e-mail e envia cada mensagem ao app.
2. O app mascara nomes, e-mails, telefones e endereços, e descarta números de cartão.
3. O chamado e os originais criptografados são salvos juntos, ou nada é salvo.
4. A caixa de entrada mostra o novo chamado sem recarregar a página.

## Decisões principais

- **O mascaramento é código comum, não IA.** Funciona offline e pode ser testado. Ele segue regras para textos em inglês, então pode deixar passar casos incomuns ou esconder uma palavra inofensiva.
- **O mesmo e-mail nunca cria dois chamados.** O n8n pode tentar de novo com segurança depois de uma falha.
- **Uma pessoa vai enviar toda resposta.** A IA vai sugerir, nunca reembolsar nem responder sozinha.

## Próximos passos

- Uma base de conhecimento com as políticas da loja
- Triagem por assunto e urgência, com consulta de pedidos no Shopify
- Rascunhos de resposta com fontes, para uma pessoa revisar
