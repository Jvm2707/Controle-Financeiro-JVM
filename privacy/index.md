# Política de privacidade

*Última atualização: 2 de dezembro de 2026 · válida para a versão 3.0.0 do app*

Esta política descreve como o **Bufunfa** trata as informações de quem o usa. Ela foi escrita a partir do funcionamento real do código, que é público e pode ser conferido no [repositório do projeto](https://github.com/jvm2707/Controle-Financeiro-JVM).

## Resumo

- **O app funciona sem cadastro.** É um conjunto de arquivos estáticos executados no seu navegador.
- **Os dados financeiros ficam no seu aparelho**, no armazenamento local do navegador. O autor não recebe, não vê e não guarda esses dados.
- **A conta é opcional.** Quem cria uma conta para sincronizar entre aparelhos envia ao servidor (Supabase) apenas o **e-mail**, a **senha da conta** (para o login) e o **backup criptografado no próprio aparelho**. A chave de recuperação, gerada no aparelho, nunca é enviada, e nem o autor nem o Supabase conseguem ler o backup. Entrar com o Google também é opcional: nesse caso, o Google informa apenas o nome e o e-mail da conta Google. Se você preencher em Editar perfil, a conta guarda também o nome de exibição, como o Bufunfa te chama e o acabamento do cartão Bufunfa.
- **O Premium é opcional e o pagamento é processado pelo Mercado Pago.** O Bufunfa não pede CPF e não recebe nem guarda dados de cartão; quem pede o CPF, quando exige, é o Mercado Pago. O Bufunfa guarda apenas o plano, a situação, a validade, o valor, a data e os números do pagamento e da assinatura.
- **O app não usa cookies, ferramentas de análise (analytics), anúncios nem rastreamento.** O formulário de cartão e a página de pagamento do Mercado Pago, abertos só quando você assina, seguem as regras do Mercado Pago.
- Alguns recursos **consultam serviços públicos na internet** (cotações e taxas) ou **enviam uma mensagem quando você usa o formulário de feedback**. Esses envios estão descritos abaixo.

## Onde os dados ficam

| Armazenamento do navegador | O que guarda |
|---|---|
| `localStorage` | Todos os dados financeiros: despesas, receitas, receitas recorrentes, cartões (apelido, final com 4 dígitos, dias de fechamento e vencimento, limite), categorias, orçamentos, metas e aportes, investimentos, aportes e resgates, meta da reserva, exclusões de ocorrências e histórico de importações de extrato. Também guarda preferências (tema, valores ocultos, tela atual, moedas da cotação), a última cotação obtida, imagens de logos que você enviar para os cartões e, se você informar, o token gratuito da Brapi. Com conta, guarda também o e-mail, o nome de exibição, como o Bufunfa te chama, o acabamento do cartão, os tokens de acesso da sessão e a versão e a data da última sincronização. Com o Premium, guarda uma cópia do plano, da situação e da validade, apenas para exibir na tela. O tema (escuro, claro ou automático) fica só neste aparelho. Guarda ainda a data da primeira abertura e quando as sugestões de criar conta foram mostradas ou recusadas, para não repeti-las. |
| `sessionStorage` | Apenas a posição da rolagem da página, por alguns instantes, quando o app é recarregado para aplicar uma atualização. |
| `IndexedDB` | A referência da pasta escolhida para o backup automático e, se você tiver conta, a chave de criptografia da sincronização, guardada de forma que não pode ser copiada para fora do navegador. Não guarda valores financeiros. |
| Cache do service worker | Os arquivos do próprio app (para funcionar sem internet), inclusive as fontes, e, se você ativar os lembretes, uma lista com o nome, o valor e a data das contas que vencem nos próximos dias, usada para mostrar as notificações no próprio aparelho. |

Esses dados ficam **no navegador e no endereço em que o app foi aberto**. Sem conta, eles não são sincronizados entre aparelhos ou navegadores. Em uma janela anônima, tudo é apagado ao fechar a janela.

## O que sai do seu aparelho

| Situação | Para onde | O que é enviado |
|---|---|---|
| Abrir o app | GitHub Pages (hospedagem) | O pedido dos arquivos do site, como em qualquer página da web. O GitHub pode registrar dados técnicos de acesso, como o endereço IP, conforme a [declaração de privacidade do GitHub](https://docs.github.com/pt/site-policy/privacy-policies/github-general-privacy-statement). |
| Cotações de moedas, taxas e investimentos | Banco Central do Brasil, AwesomeAPI, ExchangeRate-API, CoinGecko, Brapi e Yahoo Finance | Somente códigos públicos (por exemplo `USD-BRL`, `PETR4`, `bitcoin`) e datas. **Valores, saldos e descrições não são enviados.** Na Brapi, o token informado por você acompanha o pedido. |
| Investimento com "Endpoint REST" | O endereço que você mesmo configurar | Um pedido ao endereço informado, feito pelo seu navegador. |
| Criar conta, entrar, sincronizar e apagar a conta (opcional) | Supabase (`qlstbdvlofczlgkjeqbe.supabase.co`), conforme a [política de privacidade do Supabase](https://supabase.com/privacy) | O e-mail e a senha da conta (no cadastro e no login), o nome de exibição, o apelido e o acabamento do cartão (se você preencher em Editar perfil) e o backup **criptografado no aparelho** antes do envio, com os dados técnicos necessários para abri-lo (vetor de inicialização, o tipo da chave e o número da versão). A chave não é enviada. O Supabase registra a data de cada envio. |
| Entrar com Google (opcional) | Google, conforme a [política de privacidade do Google](https://policies.google.com/privacy), e Supabase | O Google confirma sua identidade e informa ao Supabase o e-mail e o nome da conta Google. A senha da conta Google não passa pelo app. A chave de recuperação continua sendo necessária para abrir o backup num aparelho novo e nunca sai do aparelho. |
| Assinar o Premium (opcional) | Mercado Pago, conforme a [política de privacidade do Mercado Pago](https://www.mercadopago.com.br/privacidade), e Supabase | Para criar o pagamento, o Bufunfa informa ao Mercado Pago o plano, o valor e o e-mail da conta. Os dados do cartão são digitados no formulário do próprio Mercado Pago (mensal com renovação automática, dentro do app) ou na página do Mercado Pago (anual, vitalício e 1 mês sem renovação, com Pix ou cartão) e **não passam pelo Bufunfa**. Ao abrir o formulário do cartão, o app carrega o script do Mercado Pago (`sdk.mercadopago.com`), que pode coletar dados técnicos do aparelho para prevenção de fraude. O Mercado Pago avisa o servidor do Bufunfa (Supabase) quando o pagamento muda de situação, e o servidor guarda o plano, a situação, a validade, o valor, a data da aprovação e os números do pagamento e da assinatura. Se você pedir reembolso, o servidor pede ao Mercado Pago a devolução do primeiro pagamento do plano. O Bufunfa não pede CPF; o Mercado Pago pode pedir, conforme as regras dele. |
| Enviar feedback | Web3Forms, que repassa ao autor por e-mail | O tipo da mensagem, o texto escrito, a versão do app e se o envio foi feito pelo celular ou pelo computador. Nome e e-mail não são pedidos. |

Nenhum desses envios inclui suas despesas, receitas, saldos, metas ou investimentos em forma legível. Na sincronização, eles só saem do aparelho criptografados.

## Backups e exportações

- **Backup:** gera um arquivo `backup-financeiro-AAAA-MM-DD.json` no seu aparelho com todos os dados financeiros. O arquivo **não é criptografado**: guarde-o com o mesmo cuidado que teria com um extrato.
- **Restaurar backup:** lê um arquivo escolhido por você, confere se o formato é válido e substitui os dados atuais, depois de pedir confirmação.
- **Backup automático:** disponível nos navegadores que permitem acesso a pastas (como Chrome e Edge no computador). O app grava o arquivo na pasta que você escolher. Se essa pasta for sincronizada com um serviço de nuvem (Google Drive, OneDrive etc.), a cópia passa a seguir as regras desse serviço.
- **Exportar despesas (CSV) e relatório do mês:** os arquivos são gerados no próprio aparelho, sem envio pela internet.

## Conta e sincronização (opcional)

- **Criptografia de ponta a ponta:** o backup é compactado e criptografado no aparelho com AES-GCM de 256 bits. A chave é gerada aleatoriamente no próprio aparelho, fica guardada nele e é mostrada **uma única vez** como **chave de recuperação**, para você copiar ou baixar em arquivo. Ela é diferente da senha da conta e nunca é enviada.
- **Quem consegue ler:** apenas quem tem a chave de recuperação. O autor do app e o Supabase guardam só o texto criptografado.
- **Aparelho novo:** o app pede a chave de recuperação uma vez. **Sem ela, o backup da nuvem não pode ser aberto; os dados do aparelho continuam.** Guarde-a fora do aparelho.
- **Contas criadas antes da versão 3.0:** quem usava uma senha de criptografia digita essa senha uma última vez; o app recriptografa o backup com uma chave nova no aparelho e mostra a chave de recuperação.
- **Sincronização:** faz parte do Premium. Sem Premium, o backup em arquivo continua disponível de graça.
- **Baixar meus dados:** em Conta, gera na hora um arquivo com tudo o que o servidor tem sobre você (dados da conta, registro do Premium, pagamentos e backups criptografados) e os dados deste aparelho.
- **Conflitos:** quando o aparelho e a nuvem foram alterados separadamente, o app pergunta qual versão manter e baixa antes um arquivo de segurança da versão descartada. Esse arquivo não é criptografado.
- **Sair:** encerra a sessão neste aparelho. Os dados do aparelho continuam.
- **Apagar a conta:** o botão "Apagar conta" apaga a conta, todos os backups e o registro do Premium do servidor. Se a renovação do mensal estiver ligada, ela é desligada antes. Os registros de pagamentos (plano, situação e valor) continuam no servidor sem ligação com a conta, para controle financeiro, assim como o código do teste grátis (veja Premium), e o Mercado Pago mantém os dele conforme a política dele. Os dados do aparelho continuam.

## Premium (opcional)

- **Quem processa o pagamento:** o Mercado Pago. O Bufunfa não recebe, não vê e não guarda número de cartão, código de segurança ou dados bancários.
- **O que o servidor do Bufunfa guarda:** o plano (teste grátis, mensal, anual ou vitalício), a situação (ativo, pendente, recusado ou cancelado), a data de validade, se você quer o aviso por e-mail antes do fim ou da próxima cobrança e os números do pagamento e da assinatura no Mercado Pago. Esse aviso por e-mail ainda não é enviado: por enquanto o servidor só guarda a sua escolha. Para cada pagamento, guarda o plano, a situação, o valor e a data da aprovação, que aparecem em Assinatura como recibos. Cada pessoa só lê os próprios registros; só o servidor grava.
- **Teste grátis:** 7 dias, sem cartão, uma vez por conta. O servidor só concede se a conta nunca teve Premium. Ao terminar, nada é cobrado. Para evitar que o teste grátis seja usado mais de uma vez, guardamos um código gerado a partir do seu e-mail. Ele não permite descobrir o e-mail e continua guardado mesmo se você apagar a conta. Quem entra com o Google tem também um código gerado a partir do identificador da conta Google, com a mesma proteção.
- **Reembolso:** até 7 dias depois da primeira compra do plano, o botão "Pedir reembolso" faz o servidor pedir a devolução ao Mercado Pago, encerrar o Premium e, no mensal, desligar a renovação.
- **Renovação:** só o mensal pode renovar sozinho, no cartão. Desligar a renovação, em Assinatura, é a forma de parar; o Premium segue até o fim do período pago. O anual e o vitalício são pagamentos únicos e não renovam.
- **Confirmação:** o Premium só é ativado depois que o servidor confere o pagamento diretamente na API do Mercado Pago.
- As regras de cobrança, renovação e cancelamento estão nos [termos de uso](../terms/).

## Notificações

Os lembretes de vencimento são opcionais e gerados pelo próprio navegador, a partir dos dados salvos no aparelho. Não existe servidor de notificações.

## Como apagar seus dados

- No app: **Sobre → Dados do app → Limpar dados deste navegador**, com dupla confirmação.
- Dados da nuvem: **Conta → Apagar conta**.
- Pelo navegador: apagar os dados do site `jvm2707.github.io` nas configurações também remove tudo.

A exclusão não pode ser desfeita. Faça um backup antes, se quiser guardar uma cópia.

## Limitações e responsabilidades

- **Os dados guardados no aparelho não são criptografados** (a criptografia vale para o backup enviado à nuvem). Qualquer pessoa com acesso ao seu aparelho e ao seu navegador consegue ver os dados. Use o bloqueio do próprio aparelho.
- Os dados podem ser perdidos se você limpar o navegador, trocar de aparelho sem backup ou se o navegador remover dados do site por falta de espaço. **Fazer backups é responsabilidade de quem usa.**
- O app não tem como recuperar dados apagados nem abrir o backup da nuvem sem a chave de recuperação, porque o autor não tem cópia legível deles.
- Cotações dependem de serviços de terceiros e podem estar indisponíveis ou atrasadas. Simulações e comparações de taxas são estimativas e não constituem recomendação de investimento.

## Alterações nesta política

Mudanças no funcionamento que afetem a privacidade serão refletidas nesta página e no histórico de versões do app (**Sobre → Novidades e histórico**).

## Contato

Dúvidas sobre privacidade podem ser enviadas pelo formulário descrito na página de [contato](../contact/).
