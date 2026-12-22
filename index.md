# Bufunfa

Bufunfa (antigo Controle Financeiro JVM): aplicação web gratuita de **controle financeiro pessoal**, em português do Brasil, para organizar despesas, receitas, cartões de crédito, metas, reserva de emergência e investimentos. Funciona no navegador, sem cadastro, e guarda os dados no aparelho de quem usa.

- **Página inicial:** <https://jvm2707.github.io/Controle-Financeiro-JVM/>
- **Abrir o app:** <https://jvm2707.github.io/Controle-Financeiro-JVM/app/>
- **Versão:** 3.0.0 (novembro de 2026)
- **Preço:** grátis, sem anúncios. Premium opcional: R$ 14,90 por mês, R$ 94,90 por ano no Pix (R$ 99,90 no cartão) ou vitalício de fundador por R$ 159,90 (pagamento único, 50 vagas em dois lotes de 25), com 7 dias grátis
- **Idioma e moeda:** português (Brasil), valores em reais (R$)
- **Autor:** JVM ([github.com/jvm2707](https://github.com/jvm2707))

## Para que serve

Para quem quer acompanhar o próprio dinheiro mês a mês: quanto entrou, quanto saiu, o que ainda vence, quanto já está comprometido no cartão e quanto falta para cada objetivo. É uma ferramenta de **uso pessoal**. Não é banco, corretora nem consultoria, não movimenta dinheiro e não se conecta a contas bancárias.

## Principais funcionalidades

- **Início:** saldo total (conta, investimentos e metas) com o detalhe de onde está o dinheiro, receitas e despesas do mês, previsão de saldo no fim do mês, vencimentos em linha do tempo, orçamento por categoria, metas, cotação de moedas e últimos lançamentos.
- **Despesas:** únicas, recorrentes (com pausa) ou parceladas; Pix, débito, dinheiro, boleto ou cartão de crédito; categorias com limite de orçamento e aviso quando uma categoria passa o total do mês anterior; excluir categoria movendo os lançamentos para outra; busca pelo nome em Lançamentos; edição e exclusão em série; seleção múltipla; importação de extratos OFX e CSV.
- **Cartões de crédito:** fatura atual, limite usado, melhor dia de compra, próximas faturas e pagamento da fatura inteira.
- **Receitas:** receitas do mês e recorrentes com reajuste.
- **Metas:** objetivos com valor, prazo, aportes e valor mensal sugerido.
- **Reserva e investimentos:** reserva de emergência, simulador de evolução, comparação de taxas de bancos, cadastro por banco e produto (com faixas de rendimento, como "115% do CDI até R$ 5 mil"), carteira com cotações públicas, resgates com data escolhida e estimativa de IR e IOF, comparação com a poupança no simulador (taxa do Banco Central), aviso quando a soma numa instituição passa da garantia do FGC e a calculadora "Quanto preciso investir?" (quanto ter aplicado em renda fixa para o rendimento líquido pagar um valor por mês, com CDI do Banco Central, IR por prazo e limites de cada produto; simulação, não recomendação).
- **Relatórios:** evolução anual e semestral, balanço do mês, despesas por categoria, comparação entre meses e relatório mensal.
- **Backup e exportação:** arquivo de backup, restauração, backup automático em pasta e, no Premium, relatórios em PDF, Excel ou CSV.
- **Lembretes:** fatura, contas fixas, orçamento, meta do mês e backup, no sino do app e, no Premium, por e-mail ou notificação no celular, sem valores no texto.
- **App instalável (PWA):** funciona sem internet depois de aberto uma vez e pode avisar sobre vencimentos.

## Como usar

1. Abra o endereço do app no navegador do computador ou do celular.
2. Na primeira visita, um tutorial curto e uma configuração inicial ajudam a cadastrar a receita e as contas fixas.
3. Lance despesas, compras no cartão, receitas e aportes pelo botão **+**. As listas ficam em **Lançamentos** (Todos, Despesas e Cartões); as receitas aparecem em Todos, com o filtro de tipo.
4. Cadastre os cartões em **Lançamentos → Cartões** para que as compras caiam na fatura certa.
5. Faça backups periódicos em **Backup** (no menu **Mais**, no celular, ou no menu lateral, no computador), principalmente antes de trocar de aparelho ou limpar o navegador.

## Como os dados são armazenados

Os dados ficam no `localStorage` do navegador, no próprio aparelho, e o app funciona sem conta. O autor não tem acesso aos dados. Para usar em outro aparelho, há duas opções: exportar um backup e restaurá-lo lá, ou criar uma conta opcional em **Conta e sincronização**. Com conta, o servidor (Supabase) recebe apenas o e-mail, as roupas ganhas nas missões (nome e dia) a lista de aparelhos conectados, o PIN opcional (só um HMAC) e o backup criptografado no próprio aparelho. A chave desse backup também fica guardada no servidor, protegida, para abrir os dados em um aparelho novo só com o login (a sincronização faz parte do Premium, com 7 dias grátis). Detalhes na [política de privacidade](https://jvm2707.github.io/Controle-Financeiro-JVM/privacy/).

## Limitações

- A sincronização entre aparelhos exige conta e é feita pelo backup inteiro: em caso de alteração nos dois lados, o app pergunta qual versão manter.
- Login com e-mail e senha, código no e-mail ou Google. Num aparelho novo, os dados da nuvem abrem com o login e com o PIN, se houver. Os dados de cada aparelho continuam nele.
- Os dados no aparelho e o arquivo de backup JSON não são criptografados; só o backup enviado à nuvem é.
- Limpar os dados do navegador apaga os dados do app. Para recomeçar do zero, use **Backup → Limpar dados**: com conta, o login continua e o backup da nuvem também é limpo.
- Cotações dependem de serviços públicos de terceiros e podem falhar.
- O app não oferece API própria, SDK, CLI ou servidor MCP. Ele apenas consulta APIs públicas de cotações e taxas (Banco Central do Brasil, AwesomeAPI, ExchangeRate-API, CoinGecko, Brapi e Yahoo Finance), enviando só códigos e datas.
- Simulações são estimativas e não constituem recomendação de investimento.

## Mais informações

- [Sobre o projeto](https://jvm2707.github.io/Controle-Financeiro-JVM/about/)
- [Documentação](https://jvm2707.github.io/Controle-Financeiro-JVM/docs/)
- [Política de privacidade](https://jvm2707.github.io/Controle-Financeiro-JVM/privacy/)
- [Contato](https://jvm2707.github.io/Controle-Financeiro-JVM/contact/)
- [Guia para agentes de IA (llms.txt)](https://jvm2707.github.io/Controle-Financeiro-JVM/llms.txt)
- [Código-fonte no GitHub](https://github.com/jvm2707/Controle-Financeiro-JVM)
