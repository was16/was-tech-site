---
title: Prompt Runner
summary: Um app web só para convidados que transforma anotações curtas em uma apresentação de PowerPoint, com prompts controlados pela equipe.
coverAlt: Prompt Runner mostrando uma execução concluída, com a prévia de um slide e o botão para baixar o arquivo do PowerPoint.
---

## Problema

Quando cada pessoa escreve seus próprios prompts de IA, os resultados variam, ninguém sabe qual prompt gerou qual documento, e o custo vira surpresa no fim do mês.

## Solução

Os administradores escrevem o prompt uma vez e escolhem o provedor e o modelo de IA. As outras pessoas digitam algumas anotações e recebem um texto e um arquivo de PowerPoint editável, com prévia antes de baixar.

Cada execução registra a versão do prompt, os tokens e o custo estimado. O app também funciona sem nenhuma chave de API, com um provedor simulado.

## Arquitetura

1. A execução é salva e a pessoa já vê a página dela.
2. O servidor chama o provedor escolhido em segundo plano.
3. A resposta precisa seguir um formato definido. Se vier inválida, há mais uma tentativa; depois disso, a execução falha com uma mensagem clara.
4. O servidor monta o arquivo do PowerPoint e o guarda de forma privada.
5. O envio por e-mail é opcional e configurado por um administrador.

## Decisões principais

- **Uma interface para todos os provedores.** Trocar de fornecedor de IA é uma configuração, não uma mudança de código. Em troca, o app não usa recursos que só um fornecedor oferece.
- **As versões do prompt nunca mudam.** Cada edição cria uma nova versão, então todo resultado antigo pode ser ligado ao prompt exato que o gerou.
- **As regras de acesso ficam no banco de dados.** Uma verificação esquecida em uma página não expõe as execuções de outra pessoa.
- **Sem fila de tarefas separada.** Há menos para operar, mas, se o servidor parar durante uma execução, a pessoa precisa enviar de novo.

## Próximos passos

- Testar Anthropic, OpenAI e Ollama com chamadas reais. Até agora só o Gemini foi testado assim; os outros têm testes automatizados com respostas simuladas.
- Testar o envio de e-mail com uma conta real.
