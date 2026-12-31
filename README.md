# Bufunfa

Bufunfa (antigo Controle Financeiro JVM): aplicação web gratuita de **controle financeiro pessoal**, em português do Brasil: despesas, receitas, cartões de crédito, orçamento, metas, reserva de emergência e investimentos. Funciona no navegador, sem cadastro, e guarda os dados no aparelho de quem usa. Uma conta opcional sincroniza os dados entre aparelhos (Premium), com o backup criptografado no aparelho antes do envio.

**Acesse:** https://bufunfafinancas.com.br/

- [Sobre o projeto](https://bufunfafinancas.com.br/about/)
- [Documentação técnica](https://bufunfafinancas.com.br/docs/)
- [Política de privacidade](https://bufunfafinancas.com.br/privacy/)
- [Contato](https://bufunfafinancas.com.br/contact/)
- [Guia para agentes de IA (llms.txt)](https://bufunfafinancas.com.br/llms.txt)

## Em resumo

| | |
|---|---|
| Versão | 3.0.0 |
| Tecnologias | HTML, CSS e JavaScript puros, service worker (PWA), SVG |
| Dados | `localStorage` do navegador. Com a conta opcional, um backup criptografado fica no Supabase, com a chave cifrada no servidor |
| Conta (opcional) | E-mail e senha, código por e-mail ou Google |
| Preço | Grátis, sem anúncios. Premium opcional, pago por Pix, com 7 dias de teste sem cartão |
| Hospedagem | Cloudflare Workers (site estático) |
| API, SDK, CLI, MCP | O app não oferece API própria. Ele consulta APIs públicas de cotações e taxas (BCB, AwesomeAPI, ExchangeRate-API, CoinGecko, Brapi, Yahoo Finance) |
| Autor | JVM ([@jvm2707](https://github.com/jvm2707)) |

## Executar localmente

Sirva a pasta com qualquer servidor estático e abra no navegador:

```bash
python -m http.server 8080
# http://localhost:8080/
```

Os detalhes de estrutura, armazenamento, backup e restauração estão na [documentação](https://bufunfafinancas.com.br/docs/).

## Contato

Sugestões e problemas: formulário **Contato e feedback**, no painel **Sobre** do app.
