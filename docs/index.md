# Documentação do Bufunfa

Guia técnico do projeto: tecnologias, estrutura dos arquivos, como executar, como os dados são armazenados e como funcionam o backup e a restauração.

- **Aplicação:** <https://v3-bufunfa.jvmsr07.workers.dev/>
- **Repositório:** [github.com/jvm2707/Controle-Financeiro-JVM](https://github.com/jvm2707/Controle-Financeiro-JVM)
- **Versão documentada:** 3.0.0

## Recursos que não existem

Para evitar confusão: o projeto **não oferece API própria, SDK, CLI, servidor MCP, webhooks nem integração bancária**. Ele apenas consome APIs públicas de cotações e taxas (listadas abaixo). Não há servidor de aplicação próprio. Tudo roda no navegador de quem usa; a única exceção é a conta opcional, em que o Supabase guarda o e-mail, um backup criptografado no aparelho e, cifrada, a chave desse backup. Agentes de IA e ferramentas automatizadas podem **ler** as páginas públicas e os arquivos em Markdown, mas não conseguem consultar nem alterar os dados financeiros de ninguém.

## Tecnologias

| Área | O que é usado |
|---|---|
| Interface | HTML, CSS e JavaScript puros, sem framework e sem etapa de compilação obrigatória |
| Gráficos | SVG desenhado pelo próprio código |
| Dados | `localStorage` do navegador (JSON) |
| Offline e instalação | Service worker (`sw.js`) e Web App Manifest (PWA) |
| Backup automático | File System Access API, com a pasta escolhida guardada no IndexedDB |
| Lembretes | Notifications API e Periodic Background Sync no aparelho; e-mail (Resend) e Web Push (VAPID) pela Edge Function `lembretes`, só com tipo, data, rótulo e canal |
| Dados externos | APIs públicas de cotações: Banco Central do Brasil (SGS), AwesomeAPI, ExchangeRate-API, CoinGecko, Brapi e Yahoo Finance |
| Conta e sincronização (opcional) | Supabase (Auth e tabela `backups` com RLS), chamado pela API REST com `fetch`, sem SDK; Premium opcional pelo Mercado Pago (Pix dentro do app), com a Edge Function `pagamento` conferindo o webhook (`x-signature`) e gravando a tabela `premium` (o app só lê o próprio registro); criptografia com Web Crypto (AES-GCM com chave aleatória gerada no aparelho) e compactação com `CompressionStream` |
| Feedback | Web3Forms (envio da mensagem por e-mail ao autor) |
| Detecção de cópias | Canarytoken "CSS cloned website" (canarytokens.org): uma imagem invisível pedida pelo CSS publicado do app e das telas de login avisa o responsável se o site for servido em outro domínio. Só na publicação; a pasta de testes não tem |
| Relatórios de erro | Sentry, SDK oficial servido pelo próprio site (`assets/sentry/`), configurado em `erros.js`: só erros, sem dados pessoais |
| Fontes | Geist, Geist Mono, Instrument Serif e Space Grotesk (licença OFL), hospedadas no próprio site em `assets/fontes/` |
| Hospedagem | Cloudflare Workers, como site estático. O endereço antigo (`jvm2707.github.io`) fica no GitHub Pages |

## Estrutura dos arquivos publicados

```text
/Controle-Financeiro-JVM/
├── index.html              Página inicial (apresentação; quem já usa o app vai direto para app/)
├── landing.js              Decide, antes de pintar, se a visita vai direto para o app
├── app/index.html          Aplicação (todas as telas)
├── entrar/, criar-conta/   Entrar e criar conta (formulários do Controlefinanceiro-nuvem.js, sem o JS do app)
├── conta.css               Visual dessas duas páginas
├── transicao.js            Transição entre a landing e as páginas de conta (o botão vira o cartão)
├── rendimento.js           Catálogo de bancos e cálculo de rendimento (app e simulador da landing)
├── elastico.js             Efeito elástico nas bordas da página (app e landing)
├── index.md                Descrição da aplicação em Markdown, para agentes
├── Controlefinanceiro.js   Lógica do app
├── Controlefinanceiro-sobre.js  Histórico de versões da tela Sobre (carregado ao abrir o Sobre)
├── Controlefinanceiro-nuvem.js  Conta e sincronização (carregado ao abrir a conta ou se houver sessão)
├── Controlefinanceiro-calculadora.js  Tela "Quanto preciso investir?" (carregada ao abrir a calculadora)
├── calculadora.js          Contas da calculadora (sem tela); os produtos vêm do catálogo em rendimento.js
├── Controlefinanceiro.css  Estilos do app
├── sw.js                   Service worker (cache offline e lembretes)
├── manifest.webmanifest    Manifesto do app instalável
├── llms.txt                Guia do projeto para agentes de IA
├── robots.txt              Regras para buscadores e agentes de IA
├── sitemap.xml             Páginas indexáveis
├── 404.html                Página de erro "não encontrada"
├── .nojekyll               Publica os arquivos como estão (sem Jekyll)
├── about/                  Sobre (index.html e index.md)
├── contact/                Contato (index.html e index.md)
├── privacy/                Política de privacidade (index.html e index.md)
├── docs/                   Esta documentação (index.html e index.md)
└── assets/                 Imagens, fundos, fontes, o estilo das páginas institucionais e icones.svg (todos os ícones do app, usados com <use>)
```

Na publicação, o JavaScript e o CSS do app vão minificados. A versão legível fica com o autor. Os arquivos `index.md` têm o mesmo conteúdo das páginas HTML correspondentes.

## Como executar

O app não precisa de instalação nem de dependências. Para rodar uma cópia local:

1. Baixe ou clone o repositório.
2. Sirva a pasta com qualquer servidor estático. Por exemplo:

```bash
python -m http.server 8080
# ou
npx serve .
```

3. Abra `http://localhost:8080/` no navegador.

Abrir o `app/index.html` direto do disco (`file://`) também funciona para o uso básico, mas o service worker, a instalação como app e os lembretes só funcionam em `http://localhost` ou em HTTPS.

Os dados de uma cópia local ficam separados dos dados do site oficial, porque o navegador separa o armazenamento por endereço.

## Armazenamento local

Cada conjunto de dados é salvo como texto JSON em uma chave do `localStorage`. As principais:

| Chave | Conteúdo |
|---|---|
| `gastos` | Despesas: únicas, ocorrências de recorrentes e parcelas |
| `receitas` | Receitas por mês, com os lançamentos de cada uma |
| `receitasFixas` | Receitas recorrentes e o histórico de reajustes |
| `cartoes` | Cartões: apelido, final, dias de fechamento e vencimento, limite e aparência |
| `categorias` e `orcamentos` | Categorias e limite mensal de cada uma |
| `metas` | Metas com aportes |
| `investimentos`, `aportesInvestimentos`, `resgatesInvestimentos` | Carteira de investimentos e movimentações |
| `metaReservaGeral` | Valor-alvo da reserva de emergência |
| `ocorrenciasExcluidas` | Ocorrências de recorrentes apagadas (para não serem recriadas) |
| `avisoMudanca` | Dia em que o aviso de mudança de endereço apareceu pela última vez; só no endereço antigo (v20.17) |
| `importacoesExtrato` | Registro das importações de OFX e CSV (evita duplicidade) |
| `cacheApi` | Últimas cotações obtidas, para uso offline |

Também há chaves de preferência (por exemplo `tema`, `ocultarValores`, `secaoAtual`) e de estado da interface. Se o conteúdo de uma chave estiver danificado, o app guarda uma cópia com o sufixo `_corrompido` e continua funcionando.

As despesas recorrentes são mantidas com 12 meses de ocorrências à frente. Cada ocorrência guarda a data em que foi gerada, o que impede duplicidade ao editar datas.

## Backup e restauração

- **Fazer backup** (tela Backup) gera `backup-financeiro-AAAA-MM-DD.json` com receitas, receitas recorrentes, despesas, metas, investimentos, aportes, resgates, meta da reserva, exclusões de ocorrências, categorias, orçamentos, cartões e, desde a v20.11, o tema (`aparencia`: `tema`, `temas` e `em`, a hora da escolha). O arquivo leva o campo `versao` (formato atual: 15), o campo `app` (`v3`, desde a v20.06) e a data de geração. O arquivo sem `app` veio da v2: ao restaurá-lo, o app explica uma única vez o novo cálculo do saldo total (controle em `avisoSaldo`, no `localStorage`).
- **Restaurar backup** valida o arquivo (listas obrigatórias, datas no formato `AAAA-MM-DD`, valores numéricos positivos) e substitui os dados atuais depois da confirmação. Backups de versões anteriores continuam aceitos.
- **Backup automático** grava `backup-auto-financeiro-AAAA-MM-DD.json` na pasta escolhida, nos navegadores com suporte à File System Access API (Chrome e Edge no computador).
- **Exportar** (tela Relatórios, no Premium; o teste grátis inclui) gera, no próprio aparelho, um relatório A4 em PDF pela impressão do navegador (tema claro ou escuro, com a opção de esconder os valores), uma planilha do Excel (.xlsx) com as abas Resumo, Categorias, Lançamentos e Metas ou um CSV que abre no Excel e no Google Planilhas. O período pode ser um mês, vários meses, um ano ou datas escolhidas, inclusive do primeiro lançamento até hoje.

O arquivo de backup não é criptografado.

## Conta e sincronização (opcional)

- **Login com senha (v19.42):** principal. `/auth/v1/token?grant_type=password`, `/auth/v1/signup` (confirmação de e-mail obrigatória: sem sessão, tela "Confirme seu e-mail" e `/auth/v1/resend`), `/auth/v1/recover` (link volta com `type=recovery` e abre "Senha de entrada", `PUT /auth/v1/user`). Mínimo de 8 caracteres; erro genérico; espera crescente a partir da 5ª falha. A senha de entrada não participa da criptografia.
- **Confirmação do cadastro (v19.43):** o e-mail de confirmação traz o código de 6 dígitos e o link. A tela "Confirme seu e-mail" aceita o código (`/auth/v1/verify` com `type: "signup"`) e reenvia com `/auth/v1/resend` (espera de 60 s). O e-mail fica no `sessionStorage` da aba até a confirmação. Entrar com conta não confirmada (`email_not_confirmed`) leva a essa tela.
- **Login por código (v18.79, opção secundária):** código de 6 dígitos por e-mail (`/auth/v1/otp`, `create_user` só em Criar conta; `/auth/v1/verify` com `type: email`) ou o link do mesmo e-mail. Contas antigas com senha entram pelo código também.
- **Proteção contra robôs (build 20.30):** em `/entrar/` e `/criar-conta/`, entrar com senha, criar conta, senha nova, código por e-mail e reenvio levam um token do Cloudflare Turnstile (`gotrue_meta_security.captcha_token`), novo a cada tentativa e conferido pelo Supabase. O script vem de `challenges.cloudflare.com` só ao enviar o formulário; se não carregar, o pedido vai sem token e o servidor decide. O app (`/app/`) não faz esses pedidos nem carrega o script.
- **O que vai para o servidor:** o e-mail da conta (Supabase Auth) e uma linha na tabela `backups` com `dados_cifrados`, `iv`, `sal` e `versao`. Cada pessoa só lê e altera a própria linha (Row Level Security).
- **Entrar com Google (opcional):** pelo OAuth do Supabase (`/auth/v1/authorize?provider=google`). O botão só aparece quando o provedor está ativo no painel (`/auth/v1/settings`). Num aparelho novo, os dados abrem com o login (e o PIN, se houver).
- **Criptografia:** o mesmo JSON do backup é compactado (gzip) e criptografado no aparelho com AES-GCM de 256 bits e um vetor de inicialização novo a cada envio. Desde a v3, a chave é gerada aleatoriamente no aparelho (`generateKey`), guardada no IndexedDB e nunca enviada em claro; a coluna `sal` recebe o marcador `chave-aleatoria`. Contas antigas, com chave derivada da senha de criptografia (PBKDF2), são recriptografadas com uma chave nova quando a senha é digitada uma última vez. **Código de emergência:** 20 caracteres base32 sem ambíguos; HKDF-SHA-256 com sais diferentes deriva a chave que cifra uma cópia da chave dos dados e o verificador de login. A função `conta` guarda `HMAC-SHA256(RECUPERACAO_PEPPER, verificador)` e a cópia na tabela `recuperacao` (sem policy), e a ação `registrar`, que cria ou troca o código, só aceita um aparelho conhecido; em "Perdi o acesso ao meu e-mail" ela confere o verificador (limite de 5 por e-mail no mesmo IP e 20 por IP por hora, mesma resposta para e-mail inexistente e código errado) e devolve um `token_hash` de magic link e a cópia cifrada. A chave de recuperação em Base64 das versões anteriores continua aceita no campo do código. A sincronização exige Premium (teste grátis de 7 dias pela ação `teste` da função `pagamento`, uma vez por e-mail: a tabela `testes_usados` guarda só o HMAC-SHA256, com o segredo `TESTE_PEPPER`, do e-mail normalizado e do ID da conta Google, sem ligação com a conta).
- **Chave no servidor, PIN e aparelhos (v19.47):** a função `conta` guarda a chave dos dados de todas as contas na tabela `chaves_conta`, cifrada com AES-GCM por uma chave derivada (HKDF, info `bufunfa-chave-servidor-v1`, dado adicional = id da conta) do segredo `RECUPERACAO_PEPPER`, que só a função tem. Ações: `guardar_chave` (o aparelho que já tem a chave a envia uma vez; trocar só de aparelho conhecido), `chave` (aparelho conhecido recebe direto; aparelho novo passa pelo PIN, se houver, e gera o e-mail "Foi você?"), `pin` e `tirar_pin` (desde a v19.56, com PIN na conta, exigem o PIN atual ou o código do e-mail; o erro conta nas mesmas 5 tentativas), `esqueci_pin` e `redefinir_pin` (código de 6 números por e-mail, 10 minutos), `aparelhos` e `desconectar`, e `nao_fui_eu` (sem login, pelo token do e-mail: apaga o aparelho e o código de emergência criado depois que ele entrou, encerra as sessões e, em conta com senha, troca a senha por uma aleatória e envia o link de senha nova). O PIN, os códigos, o segredo de cada aparelho e o token do e-mail ficam só como HMAC. 5 erros de PIN bloqueiam por 15 minutos (no servidor). As tabelas `chaves_conta` e `aparelhos` têm RLS sem policy: só a função lê. Ao entrar, o app compara `nuvemDono` com a conta: dados de outra conta nunca são enviados sem perguntar; continuar baixa um arquivo de segurança, guarda uma cópia no IndexedDB (`copia:<id da conta>`) e limpa os dados, temas e roupas da outra conta; quando ela entra de novo, a cópia volta e é apagada. Desde a v19.48, se a chave no servidor for outra (409), o aparelho pede a troca, que a função só aceita de aparelho conhecido ou se a chave abrir o backup guardado.
- **Limite:** o backup criptografado precisa caber em 5 MB; acima disso, o app avisa e não envia.
- **Quando sincroniza:** ao entrar, quando a internet volta, ao voltar para a aba e 5 segundos depois de uma alteração nos dados ou no tema. Só a aba visível envia. A configuração dos lembretes (v20.32) é enviada ao ser alterada, antes de os avisos serem agendados.
- **Conflitos:** o envio só é aceito se a nuvem ainda estiver na versão conhecida pelo aparelho. Se os dois lados mudaram, o app pergunta qual manter e baixa antes um arquivo de segurança da versão descartada (`backup-financeiro-AAAA-MM-DD-antes-da-nuvem.json` ou `-antes-do-aparelho.json`). O tema e a configuração dos lembretes nunca geram essa pergunta: vale a escolha mais recente (`em`) de cada um. Quando só eles mudam, o app reenvia os dados que já estão na nuvem com a escolha nova e guarda em `versaoDados` a última versão em que os dados mudaram.
- **Senha de criptografia errada:** nada é enviado nem recriado. Substituir a nuvem só pelo botão "Começar do zero na nuvem", com confirmação e arquivo de segurança antes.
- **Sugestões de conta:** no máximo uma a cada 7 dias; "Agora não" adia aquela sugestão por 14 dias e, depois de 3 recusas seguidas, elas param. O controle fica em `ofertasConta` e `primeiroUso` no `localStorage` (fora do backup).
- **Tela Conta (v18.74):** é a seção `#conta` do app (antes era uma gaveta). Mostra o cartão Bufunfa, o plano e, desde a v19.47, um card só com Sincronização, Aparelhos, Acesso (PIN, senha de entrada e código de emergência) e Baixar meus dados, com Sair e Apagar conta embaixo. Roupas, Temas e Missões ficam em Seu Bufunfa (menu do computador e Mais, no celular); no computador, Instalar e Termos ficam no Sobre; no celular (v20.20), Instalar, Novidades, Dúvidas e Fale com a gente são linhas do Mais, e os Termos ficam no Sobre; Lembretes, no sino. Antes: Seus dados, Este aparelho (Temas, Roupas do Bufunfa e instalar o app; desde a v19.05 o tema Escuro/Claro/Auto fica em Conta › Temas, junto dos temas de cor e de evento, salvos em `temas` = `{ cor, evento }`; desde a v19.06 são 10 temas de cor, 2 grátis e 8 no Premium, cada um com fundo próprio em `assets/temas/`, e a tela Missões de evento mostra a missão de cada evento com o estado e o botão do próximo passo; desde a v19.19, com conta, as roupas ganhas também ficam na tabela `conquistas` (RLS do dono, só `conquista` e `ganha_em`, ler e inserir; a do aparelho sobe no login e a data da conta vence; desde a v19.97, o prêmio de evento se ganha sem conta, mas equipar a roupa ou o tema pede a conta gratuita, e o pedido fica em `roupas.esperaConta` até a pessoa entrar), grátis e fora do backup cifrado) e Sessão. Editar perfil grava `nome_exibicao` e `acabamento` (e `apelido` vazio, campo que saiu na v20.08) nos metadados da conta pela ação `perfil` da Edge Function `pagamento`, que valida tamanho e exige Premium para ouro, prata e grafite (o básico é o do plano grátis). **Tutorial (v18.81):** aparece uma vez por pessoa; a marca `tutorialVisto` fica no aparelho e, com conta, em `user_metadata.tutorial_visto` (gravado pelo app em `PUT /auth/v1/user` ao entrar). Não abre com dados no aparelho, com sessão ou com `?pagamento=` no endereço.
- **Premium e Assinatura:** a tela Pagar vende `anual`, `vitalicio` e `mensal_avulso` (1 mês, soma à validade) sem sair do app. Hoje só o Pix é oferecido: o código do cartão e da renovação continua no projeto, desligado pela chave `CARTAO_LIGADO` do `Controlefinanceiro-nuvem.js`. `criar_pix` cria o Pix e devolve só o número, o código copia e cola, a imagem do QR e a validade; `pagar_cartao` recebe o token dos campos seguros do Mercado Pago (nunca o número do cartão), sempre à vista e sem renovar; `situacao` responde só ao dono do pagamento. O valor é calculado no servidor, o CPF só é repassado ao Mercado Pago e a vaga do vitalício é confirmada numa função do banco, com devolução automática se esgotar. O SDK do Mercado Pago só é carregado na aba Cartão; `assinar` cria a renovação do `mensal` ou do `anual` com o mesmo token do cartão (com período pago em curso, a primeira cobrança fica para o fim dele); `renovacao` só desliga (`ligar: false`); `config` com login devolve também o desconto do vitalício (50% dos meses pagos e não usados, até 40% do preço), calculado no servidor; `reembolso` devolve todas as compras do plano se a primeira tiver menos de 7 dias e tira só os dias delas (no vitalício, os meses que ele substituiu voltam); `preferencias` guarda `lembrar_email`, que não muda nada: o aviso por e-mail antes da cobrança (7 dias no anual, 3 no mensal) sai sempre. O aviso "Recurso do Premium" só abre por clique e não aparece no teste nem com Premium; o que ainda não existe aparece como "Em breve".
- **Limpar dados (v20.02):** em Backup, uma janela só. Com conta, a linha de `backups` não é apagada: recebe um backup vazio com a marca `limpeza` (`versao`, `em` e `todos`) dentro dos dados cifrados, que segue nos envios seguintes. Um aparelho com versão anterior à marca também é limpo, em vez de devolver os dados antigos; se ele tiver alterações posteriores à limpeza, o app pergunta. A nuvem é limpa antes do aparelho: se ela falhar, nada é apagado aqui.
- **Chaves locais:** `nuvemSessao` (e-mail, tokens e perfil), `nuvemResumo` (nome e plano para o menu), `nuvemPremium`, `nuvemVersao`, `nuvemAlterado` e `nuvemUltima` no `localStorage`; `nuvemPagamento` (número, plano e validade de um pagamento aberto, até ele ser confirmado); `nuvemDono` (de qual conta são os dados deste navegador) e `nuvemAparelho` (id e segredo aleatório do aparelho); a chave, se lembrada, fica no IndexedDB `bufunfa-nuvem`.

## Atualizações e cache

Cada publicação muda o parâmetro `?v=` dos arquivos JS e CSS e a constante `VERSAO` do `sw.js`. Assim, quem já instalou o app recebe os arquivos novos, e os caches antigos são apagados.

## Segurança

- A página do app declara uma Content-Security-Policy que só permite scripts do próprio site. As páginas de entrar e criar conta aceitam também o script do Cloudflare Turnstile (`challenges.cloudflare.com`).
- Textos digitados pelo usuário são inseridos como texto, não como HTML.
- Não há cookies nem ferramentas de rastreamento. Os relatórios de erro (Sentry) passam por um filtro em `erros.js` que tira números, textos, e-mails, tokens e parâmetros de endereço antes do envio.

## Como contribuir

O repositório é público e o histórico de alterações pode ser acompanhado pelos commits. Sugestões e relatos de problemas podem ser enviados pelo formulário **Contato e feedback**, dentro do app (veja a página de [contato](../contact/)).

O repositório não declara uma licença de uso. Antes de reutilizar o código em outro projeto, consulte o autor.

## Páginas relacionadas

- [Sobre o projeto](../about/)
- [Política de privacidade](../privacy/)
- [Termos de uso](../terms/)
- [Guia para agentes de IA (llms.txt)](../llms.txt)
- [Mapa do site (sitemap.xml)](../sitemap.xml)
