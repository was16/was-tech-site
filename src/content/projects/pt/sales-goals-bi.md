---
title: Sales Goals BI
summary: Um app web para equipes de varejo acompanharem metas mensais, um ranking de vendedores ao vivo e a previsão do mês.
coverAlt: Painel do Sales Goals BI com a meta do mês da empresa atingida e um ranking de vendedores.
---

## Problema

Em muitas lojas, a meta do mês fica em uma planilha. Os vendedores descobrem tarde demais que estão atrasados, e os gerentes gastam tempo somando números.

## Solução

Cada empresa define metas para a loja e para cada vendedor. O painel mostra o progresso, o ranking, as vendas por dia e onde o mês deve terminar no ritmo atual.

A meta diária se ajusta ao que falta do mês. Um modo TV mostra o ranking em uma tela na área de vendas e se atualiza sozinho. As vendas podem ser digitadas ou enviadas por outro sistema.

## Arquitetura

1. As vendas chegam digitadas ou por um webhook com token secreto.
2. O servidor valida cada uma e aplica as regras de negócio.
3. O banco de dados guarda a venda e, a cada mudança de metas ou configurações, um registro de auditoria.
4. O painel e o modo TV leem os resultados, cada um mostrando só o que a pessoa pode ver.

## Decisões principais

- **O banco de dados separa as empresas.** Toda consulta passa pelas regras de acesso dele, então um filtro esquecido no código não mostra dados de outra empresa. Essas regras têm seus próprios testes automatizados.
- **As metas guardam seu histórico.** Mudar a meta ou o calendário deste mês não altera as metas diárias de dias passados.
- **O link da TV nunca leva valores que não deve mostrar.** O banco de dados os transforma em porcentagens antes de enviar.

## Próximos passos

- Produtos e serviços em cada venda
- Interface em português e inglês
- Distribuição justa dos leads recebidos
