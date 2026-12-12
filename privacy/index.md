# Política de privacidade

*Última atualização: 10 de dezembro de 2026 · válida para a versão 3.0.0 do app*

Esta política descreve como o **Bufunfa** trata as informações de quem o usa, conforme a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018). Ela foi escrita a partir do funcionamento real do código, que é público e pode ser conferido no [repositório do projeto](https://github.com/jvm2707/Controle-Financeiro-JVM).

**Responsável pelos dados (controlador):** João Victor Monte de Souza Ramos, CPF 141.542.197-82. Contato para privacidade: falecom.bufunfa@gmail.com.

[TOC]

## Resumo

- **O app funciona sem cadastro.** Os dados financeiros ficam no seu aparelho. O responsável não recebe, não vê e não guarda esses dados.
- **A conta é opcional.** Com ela, o servidor recebe o e-mail e um backup **criptografado no seu aparelho**, que nem o responsável nem o Supabase conseguem ler.
- **O Bufunfa não pede CPF.** O pagamento do Premium é feito pelo Mercado Pago, que pode pedir o CPF conforme as regras dele.
- **Sem anúncios, sem rastreadores, sem cookies de análise e sem venda de dados.** O app não usa Meta Pixel, Google Analytics nem SDKs de rastreio. O único serviço de monitoramento é o Sentry, que recebe só relatórios técnicos de erro (veja [Serviços externos](#servicos-externos)).
- Você pode **baixar, corrigir e apagar** os seus dados pelo próprio app, a qualquer momento.

## O que fica só no seu aparelho

| Armazenamento do navegador | O que guarda |
|---|---|
| `localStorage` | Todos os dados financeiros: despesas, receitas, receitas recorrentes, cartões (apelido, final com 4 dígitos, dias de fechamento e vencimento, limite), categorias, orçamentos, metas e aportes, investimentos, aportes e resgates, meta da reserva, exclusões de ocorrências e histórico de importações de extrato. Também guarda preferências (tema, valores ocultos, tela atual, moedas da cotação, roupa e som do Bufunfa), as roupas ganhas, a carta ao Papai Noel e os dias seguidos com registro (que liberam as roupas; ficam neste aparelho, fora do backup e da sincronização; com conta, as roupas ganhas também ficam na conta, como descrito abaixo), a última cotação obtida, imagens de logos que você enviar para os cartões e, se você informar, o token gratuito da Brapi. Com conta, guarda também o e-mail, o nome de exibição, como o Bufunfa te chama, o acabamento do cartão, os tokens de acesso da sessão e a versão e a data da última sincronização. Com o Premium, guarda uma cópia do plano, da situação e da validade, só para exibir na tela. Guarda ainda a data da primeira abertura e quando as sugestões de criar conta foram mostradas ou recusadas, para não repeti-las. |
| `sessionStorage` | A posição da rolagem da página, por alguns instantes, quando o app é recarregado para aplicar uma atualização; o plano escolhido ao sair para o pagamento no Mercado Pago, até a volta; e o e-mail da tela "Confirme seu e-mail", até a confirmação. Tudo some ao fechar a aba. |
| `IndexedDB` | A referência da pasta escolhida para o backup automático e, se você tiver conta, a chave de criptografia da sincronização, guardada de forma que não pode ser copiada para fora do navegador. Não guarda valores financeiros. |
| Cache do service worker | Os arquivos do próprio app (para funcionar sem internet) e, se você ativar os lembretes, uma lista com o nome, o valor e a data das contas que vencem nos próximos dias, usada para mostrar as notificações no próprio aparelho. |

Sem conta, nada disso é sincronizado entre aparelhos. Em uma janela anônima, tudo é apagado ao fechar a janela. **Os dados guardados no aparelho não são criptografados**: use o bloqueio do próprio aparelho.

## O que vai para a nuvem (só com conta)

O servidor do Bufunfa é o Supabase (`qlstbdvlofczlgkjeqbe.supabase.co`). Cada pessoa só lê as próprias linhas (Row Level Security em todas as tabelas).

| O que | Para quê | Até quando | Como apagar |
|---|---|---|---|
| E-mail da conta, nome de exibição, como o Bufunfa te chama, acabamento do cartão e a marca de que o tutorial já foi visto | Entrar na conta e mostrar o seu perfil nos aparelhos | Enquanto a conta existir | Editar perfil, Trocar e-mail ou Apagar conta |
| Backup criptografado (com o vetor de inicialização e o número da versão) | Sincronizar os aparelhos | Enquanto a conta existir | Apagar conta |
| Código de emergência: só um verificador (HMAC com segredo do servidor) e uma cópia da chave cifrada com o próprio código | Abrir os dados se você perder todos os aparelhos | Enquanto a conta existir; gerar um código novo substitui o anterior | Apagar conta |
| Pedido de aprovação de aparelho novo (nome do aparelho, como "Chrome no Windows", e chaves públicas temporárias) | Levar a chave, cifrada, ao aparelho novo | 10 minutos; é apagado na limpeza automática seguinte (a cada 15 minutos) ou assim que é usado | Sozinho |
| Tentativas de "Perdi o acesso ao meu e-mail" (só um HMAC do e-mail e do IP) | Limitar tentativas | 1 dia | Sozinho |
| Premium: plano, situação, validade, números do pagamento e da assinatura no Mercado Pago e o tema dos e-mails (claro ou escuro) | Liberar o Premium, avisar antes da renovação e escolher o visual dos e-mails | Enquanto a conta existir | Apagar conta |
| Pagamentos: número no Mercado Pago, plano, situação, valor e data da aprovação | Recibos, reembolso e controle financeiro | Pelo prazo exigido por lei; depois de apagar a conta, ficam **sem ligação com ela** | Não são apagados com a conta (obrigação legal) |
| Teste grátis usado: um código gerado a partir do e-mail (e, com Google, do identificador da conta Google), que não permite descobrir o e-mail | Evitar abuso do teste grátis | Guardado para evitar abuso do teste grátis, **sem ligação com a sua conta** depois de apagada | Não é apagado com a conta |
| Lembretes agendados: tipo do aviso (por exemplo, "fatura vence"), data e hora do envio, data real da fatura, um rótulo curto que você escolheu (apelido do cartão ou nome da meta) e o canal | Mandar o e-mail ou a notificação na hora certa | Até o envio; os já enviados são apagados **30 dias depois** | Desligar o lembrete ou Apagar conta |
| Notificação no celular: o endereço de inscrição do aparelho (Web Push) | Entregar a notificação | Até você desligar a opção, sair da conta neste aparelho ou o navegador cancelar a inscrição | Desligar em Conta → Lembretes |
| E-mails parados ("Parar estes lembretes" ou "Parar todos os e-mails") | Não mandar o que você parou | Enquanto a conta existir | Apagar conta |
| Roupas ganhas nas missões: só o nome da roupa (por exemplo, "papai-noel-falido") e o dia em que foi ganha. A carta e a meta ficam no aparelho | Mostrar as roupas e os temas ganhos em todos os seus aparelhos | Enquanto a conta existir | Apagar conta |
| Datas dos e-mails de conta já enviados (boas-vindas, renovação e reembolso) | Não mandar o mesmo aviso duas vezes | Enquanto a conta existir | Apagar conta |
| Links de descadastro já usados (só um código aleatório do link, sem a conta) | Impedir que o mesmo link seja usado de novo | Sem prazo; não identifica ninguém | Não é necessário |

**Valores, saldos, compras, categorias e descrições nunca vão para o servidor em forma legível.** Na sincronização, eles só saem do aparelho criptografados.

## Serviços externos

| Serviço | Para quê | O que recebe |
|---|---|---|
| Cloudflare (Workers), conforme a [política do Cloudflare](https://www.cloudflare.com/privacypolicy/) | Hospedagem da versão 3 | O pedido dos arquivos do site, como em qualquer página. Pode registrar dados técnicos de acesso, como o endereço IP. |
| GitHub Pages, conforme a [declaração de privacidade do GitHub](https://docs.github.com/pt/site-policy/privacy-policies/github-general-privacy-statement) | Hospedagem do endereço atual (`jvm2707.github.io`) | O mesmo que acima. |
| Supabase, conforme a [política do Supabase](https://supabase.com/privacy) | Conta, login, banco e funções do servidor | O que está na tabela da seção anterior. O Supabase envia o código de login ao seu e-mail. |
| Google (opcional), conforme a [política do Google](https://policies.google.com/privacy) | Entrar com Google | O Google confirma sua identidade e informa ao Supabase o e-mail e o nome da conta Google. A senha da conta Google não passa pelo app. |
| Mercado Pago (opcional), conforme a [política do Mercado Pago](https://www.mercadopago.com.br/privacidade) | Pagamento do Premium e reembolso | O plano, o valor e o e-mail da conta. Os dados do cartão são digitados no formulário ou na página do próprio Mercado Pago e **não passam pelo Bufunfa**. Ao abrir o formulário do cartão, o app carrega o script do Mercado Pago (`sdk.mercadopago.com`), que pode coletar dados técnicos do aparelho para prevenir fraude. |
| Resend, conforme a [política do Resend](https://resend.com/legal/privacy-policy) | Enviar os e-mails de boas-vindas, lembrete, renovação e reembolso | O seu e-mail e o texto do aviso. Os lembretes dizem só o que vence, sem valores; os de renovação e reembolso informam o plano, a data e o valor. No máximo 20 e-mails por dia. |
| Serviço de push do navegador (Google, Apple ou Mozilla) | Entregar a notificação no celular | O texto curto do aviso, sem valores. |
| Web3Forms, que repassa ao responsável por e-mail | Formulário de sugestões, no Sobre | O tipo da mensagem, o texto escrito, a versão do app e se o envio foi pelo celular ou pelo computador. Nome e e-mail não são pedidos. |
| Banco Central do Brasil, AwesomeAPI, ExchangeRate-API, CoinGecko, Brapi e Yahoo Finance | Cotações de moedas, taxas e investimentos | Só códigos públicos (por exemplo `USD-BRL`, `PETR4`, `bitcoin`) e datas, **sem dados pessoais**. Na Brapi, o token informado por você acompanha o pedido. |
| Sentry (Functional Software, Inc.), conforme a [política do Sentry](https://sentry.io/privacy/) | Relatórios de erro do app, para encontrar e corrigir falhas | Só dados técnicos do erro: o tipo e a mensagem (sem números, textos digitados, e-mails nem tokens), o arquivo e a linha do código, o endereço da página sem parâmetros, o navegador e o sistema, a versão do app e, quando o app sabe, se a conta tem Premium (sim ou não). **Não recebe** valores, descrições, nomes de cartões, e-mail, identificação da conta, cliques nem o texto dos campos. O endereço IP não é guardado: o Sentry guarda só o país e a cidade aproximados, calculados a partir dele. Os servidores ficam nos EUA, e os relatórios são apagados pelo Sentry em até 90 dias. |
| Canarytokens (Thinkst Applied Research), conforme o [site do Canarytokens](https://canarytokens.org/), pela rede CloudFront da Amazon (Amazon Web Services) | Detectar cópias do site em outro endereço (golpes que imitam o Bufunfa) | As páginas do app e as de entrar e criar conta carregam uma imagem invisível desse serviço externo. Como em qualquer imagem, o serviço e a rede CloudFront recebem o endereço IP do visitante, os dados técnicos do navegador (tipo e idioma) e o endereço do site que pediu a imagem (só o domínio, sem a página nem os seus dados). Nada do que você cadastra no app vai junto. |
| Endereço que você configurar ("Endpoint REST" em investimentos) | Cotação personalizada | Um pedido ao endereço informado, feito pelo seu navegador. |

## Para que usamos e com qual base legal

| Finalidade | Base legal (LGPD, art. 7º) |
|---|---|
| Conta, sincronização, lembretes e Premium | Execução do contrato que você aceita ao usar esses recursos (inciso V) |
| Registros de pagamento | Cumprimento de obrigação legal (inciso II) |
| Proteção contra abuso do teste grátis e contra tentativas de acesso | Legítimo interesse (inciso IX), com dados reduzidos a códigos que não revelam o e-mail |
| Detecção de cópias do site (Canarytokens) | Legítimo interesse (inciso IX): proteger quem usa o app contra páginas falsas que imitam o Bufunfa, só com os dados técnicos de qualquer pedido de imagem |
| Relatórios de erro (Sentry) | Legítimo interesse (inciso IX): manter o app funcionando, só com dados técnicos e sem dados financeiros ou de identificação |
| Notificação no celular e formulário de sugestões | Consentimento (inciso I): você liga ou envia, e pode desligar quando quiser |

O Bufunfa **não vende, não aluga e não compartilha** dados para publicidade. Os serviços acima só recebem o necessário para fazer a parte deles.

## Segurança

- **Criptografia de ponta a ponta:** o backup é compactado e criptografado no aparelho com AES-GCM de 256 bits. A chave é gerada no próprio aparelho, fica guardada nele e nunca é enviada em claro. O código do e-mail só prova quem você é: ele não abre os dados.
- **Aprovação entre aparelhos:** o aparelho novo mostra um código de 4 dígitos; no aparelho que já tem os dados, você confere o código e toca em Aprovar. A chave viaja cifrada entre os dois (ECDH P-256 + HKDF + AES-GCM). Nada é aprovado sem o seu toque.
- **Código de emergência:** 20 caracteres, mostrado **uma única vez**, para você copiar ou baixar. Ele não é guardado: o servidor guarda só um verificador que não o revela e uma cópia da chave cifrada com ele.
- **No servidor:** Row Level Security em todas as tabelas, a chave de serviço nunca vai para o app e o login é por e-mail e senha (a senha vai só ao Supabase, que guarda apenas o hash; o app não a grava), por código de 6 dígitos enviado ao e-mail ou pelo Google. A senha de entrada não abre os dados criptografados.
- **Se você perder todos os aparelhos e o código de emergência, os dados da nuvem não podem ser recuperados, nem pelo responsável.** Os dados de cada aparelho continuam nele.
- Contas criadas antes da versão 3.0, que usavam uma senha de criptografia, digitam essa senha uma última vez; o app recriptografa o backup com uma chave nova e cria o código de emergência.

## Seus direitos

Pela LGPD (art. 18), você pode, a qualquer momento:

| Direito | Como fazer |
|---|---|
| Acessar e baixar os seus dados | **Conta → Baixar meus dados**: gera na hora um arquivo com tudo o que o servidor guarda sobre você (conta, Premium, pagamentos, backup criptografado, lembretes, notificações, e-mails parados, avisos enviados, pedidos de aparelho e se o código de emergência está ativo) e os dados deste aparelho. Chaves e verificadores de segurança não entram no arquivo. |
| Corrigir | **Conta → Editar perfil** (nome e como o Bufunfa te chama) e **Trocar e-mail**. Os dados financeiros você corrige no próprio app. |
| Apagar | **Conta → Apagar conta** (nuvem) e **Sobre → Dados do app → Limpar dados deste navegador** (aparelho). |
| Revogar o consentimento | Desligar a notificação no celular em **Conta → Lembretes**, ou usar o descadastro de qualquer e-mail. |
| Saber com quem compartilhamos e tirar dúvidas | Esta página, ou pelo falecom.bufunfa@gmail.com. |

Pedidos por e-mail são respondidos em até 15 dias. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).

## Crianças e adolescentes

- O Bufunfa pode ser usado de graça por qualquer idade, e sem conta nenhum dado sai do aparelho.
- Menores de 12 anos só podem criar uma conta com o consentimento de um dos pais ou do responsável legal (LGPD, art. 14).
- Pagar o Premium exige 18 anos ou mais, ou a autorização dos pais ou responsáveis. O app pede essa confirmação antes do pagamento.
- O Bufunfa não usa dados de ninguém, de nenhuma idade, para publicidade ou perfil de consumo.

## Notificações e e-mails

Os lembretes são opcionais e configurados em **Conta → Lembretes**. Quem calcula os avisos é o próprio aparelho.

- **No app (grátis):** os avisos aparecem no sino e, se você permitir, como notificação do navegador. Nada vai para o servidor.
- **Por e-mail ou no celular (Premium, com conta):** o servidor recebe só o que está na linha "Lembretes agendados" da tabela acima.
- **Descadastro em 1 clique:** todo e-mail tem "Parar estes lembretes" e "Parar todos os e-mails", sem login.
- **Desligar o push:** em Conta → Lembretes, desligue "Notificação no celular". O endereço do aparelho é apagado do servidor. Sair da conta neste aparelho também apaga.
- **Boas-vindas e reembolso:** a conta nova recebe um e-mail de boas-vindas, uma vez. Quem tem um pagamento reembolsado recebe um e-mail com o plano, a data e o valor.
- **Renovação ou fim do Premium:** todo assinante recebe um e-mail 7 dias antes, com a data e o valor. Esse aviso fica sempre ligado.

## Backups em arquivo

- **Exportar backup:** gera um arquivo `backup-financeiro-AAAA-MM-DD.json` no seu aparelho. O arquivo **não é criptografado**: guarde-o com o mesmo cuidado que teria com um extrato.
- **Backup automático:** nos navegadores que permitem acesso a pastas (como Chrome e Edge no computador), o app grava o arquivo na pasta que você escolher. Se ela for sincronizada com um serviço de nuvem, a cópia segue as regras desse serviço.
- **Conflitos na sincronização:** o app pergunta qual versão manter e baixa antes um arquivo da versão descartada, também sem criptografia.
- **Exportar despesas (CSV), relatórios e planilha do Excel:** gerados no próprio aparelho, sem envio pela internet.

## Como apagar seus dados

- **Nuvem:** Conta → Apagar conta. Apaga a conta, o backup, o código de emergência, o Premium, os lembretes, as inscrições de notificação, os e-mails parados e os avisos enviados. Se a renovação do mensal estiver ligada, ela é desligada antes. Ficam só, sem ligação com a conta: os registros de pagamento (obrigação legal) e o código do teste grátis (para evitar abuso). O Mercado Pago mantém os registros dele conforme a política dele.
- **Aparelho:** Sobre → Dados do app → Limpar dados deste navegador, com dupla confirmação. Apagar os dados do site nas configurações do navegador também remove tudo.

A exclusão não pode ser desfeita. Faça um backup antes, se quiser guardar uma cópia.

## Mudanças nesta política

Mudanças que afetem a privacidade são publicadas nesta página, com a nova data de atualização, e no histórico de versões do app (**Sobre → Novidades e histórico**). Um serviço externo novo só entra depois de aparecer aqui.

## Contato

Dúvidas sobre privacidade ou pedidos sobre os seus dados: falecom.bufunfa@gmail.com. Outros canais estão na página de [contato](../contact/).
