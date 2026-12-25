// Controle Financeiro · service worker
// REGRA 3: ao subir o ?v= no HTML, subir também a VERSAO abaixo (com o mesmo número).
const VERSAO = "20.27";
const CACHE_APP = "cf-app-" + VERSAO;
const CACHE_LEMBRETES = "cf-lembretes";

const NUCLEO = [
    "./", // v18.56: a landing
    "./landing.js?v=" + VERSAO,
    "./conta.css?v=" + VERSAO,
    "./transicao.js?v=" + VERSAO, // v18.61: transição entre a landing e as páginas de conta // v18.57: páginas /entrar e /criar-conta
    "./rendimento.js?v=" + VERSAO, // v18.58: catálogo e cálculo de rendimento (app e simulador da landing)
    "./elastico.js?v=" + VERSAO, // v18.58: efeito elástico (app e landing)
    "./app/", // v18.56: o app mora em /app
    "./Controlefinanceiro.css?v=" + VERSAO,
    "./erros.js?v=" + VERSAO, // v18.96: relatórios de erro (Sentry)
    "./assets/sentry/sentry-browser-11.23.0.min.js",
    "./Controlefinanceiro.js?v=" + VERSAO,
    "./Controlefinanceiro-transicao.js?v=" + VERSAO,
    "./Controlefinanceiro-entrada.js?v=" + VERSAO, // 20.04: animação de entrada (a arte de Natal só entra no cache quando é usada)
    "./Controlefinanceiro-sobre.js?v=" + VERSAO, // v18.31: Novidades da tela Sobre (carregadas sob demanda)
    "./Controlefinanceiro-nuvem.js?v=" + VERSAO, // v18.43: conta e sincronização (carregada sob demanda)
    "./Controlefinanceiro-relatorio.js?v=" + VERSAO, // v18.83: relatório para imprimir e Excel (sob demanda)
    "./calculadora.js?v=" + VERSAO, // v19.24: calculadora "Quanto preciso investir?" (núcleo e tela; sob demanda)

    "./Controlefinanceiro-calculadora.js?v=" + VERSAO,
    "./Controlefinanceiro-roupas.js?v=" + VERSAO, // v19.02: roupas do Bufunfa (sob demanda, ao abrir o Sobre)
    "./Controlefinanceiro-emotes.js?v=" + VERSAO, // v19.00: emotes do Bufunfa (sob demanda; cenas e sons entram no cache no primeiro uso)
    "./Controlefinanceiro-natal.js?v=" + VERSAO, // v19.05: fundo do tema de Natal (sob demanda; as imagens de assets/evento/ não entram aqui)
    "./natal.css?v=" + VERSAO,
    "./manifest.webmanifest",
    "./assets/icones.svg", // v18.76: conjunto único de ícones (sprite)
    "./assets/fontes/geist.woff2", // v18.40: fontes no próprio site
    "./assets/fontes/geist-mono.woff2",
    "./assets/fontes/instrument-serif.woff2",
    "./assets/fontes/instrument-serif-italico.woff2",
    "./assets/fontes/space-grotesk.woff2",
    "./assets/fontes/jetbrains-mono.woff2", // v18.56: números da landing
    "./assets/logo-jvm-128.png",
    "./assets/pix-qr.svg", // v18.95: QR do Pix no card Apoie o Bufunfa
    "./assets/fundo-liquid-escuro.webp",
    "./assets/fundo-liquid-claro.webp",
    "./assets/fundo-liquid-escuro-retrato.webp", // v18.37: fundo do celular em pé
    "./assets/fundo-liquid-claro-retrato.webp",
    "./assets/icones/icone-192.png", // logo das notificações, do PDF e das telas de entrar
    "./assets/icones/natal-icone-192.png", // 20.27 (E106): ícone de Natal; em 07/01 os seis voltam sem "natal-"
    "./assets/icones/natal-icone-512.png",
    "./assets/icones/natal-apple-touch-icon.png",
    "./assets/icones/natal-favicon.svg", // v18.97: ícone novo (aba do navegador)
    "./assets/icones/natal-favicon-32.png",
    "./assets/icones/natal-favicon-16.png",
    "./assets/bandeiras/visa.png",
    "./assets/bandeiras/mastercard.png",
    "./assets/bandeiras/elo.png",
    "./assets/bandeiras/amex.png",
    "./assets/bandeiras/hipercard.png"
];

// Sem estes o app não abre: se um deles não baixar, a instalação falha e a versão anterior continua valendo
const ESSENCIAL = ["./app/", "./Controlefinanceiro.css?v=" + VERSAO, "./rendimento.js?v=" + VERSAO, "./erros.js?v=" + VERSAO,
    "./Controlefinanceiro-transicao.js?v=" + VERSAO, "./Controlefinanceiro.js?v=" + VERSAO, "./elastico.js?v=" + VERSAO];

self.addEventListener("install", function(evento) {
    evento.waitUntil(
        caches.open(CACHE_APP).then(function(cache) {
            return cache.addAll(ESSENCIAL.map(function(url) { return new Request(url, { cache: "reload" }); })).then(function() {
                // Nos demais, um arquivo que faltar não impede a instalação
                return Promise.all(NUCLEO.filter(function(url) { return ESSENCIAL.indexOf(url) < 0; }).map(function(url) { return cache.add(url).catch(function() {}); }));
            });
        }).catch(function(erro) {
            // o cache vazio de uma instalação que falhou ocuparia o lugar da versão anterior na próxima ativação
            return caches.open(CACHE_APP).then(function(cache) { return cache.keys(); }).then(function(itens) { return itens.length ? false : caches.delete(CACHE_APP); }).then(function() { throw erro; });
        })
    );
});

// 20.01: a versão nova fica esperando; só assume quando o app manda (botão "Atualizar" do aviso)
self.addEventListener("message", function(evento) {
    if (evento.data === "atualizar") self.skipWaiting();
    else if (evento.data === "versao" && evento.ports[0]) evento.ports[0].postMessage(VERSAO);
});

self.addEventListener("activate", function(evento) {
    // A versão anterior fica: uma tela já aberta nela ainda pede os arquivos dela. As mais antigas saem.
    // cf-fontes: cache das fontes do Google até a v18.39 (agora as fontes estão no cache do app)
    evento.waitUntil(
        caches.keys().then(function(nomes) {
            const antigos = nomes.filter(function(n) { return n.startsWith("cf-app-") && n !== CACHE_APP; }).slice(0, -1);
            return Promise.all(antigos.concat("cf-fontes").map(function(n) { return caches.delete(n); }));
        }).then(function() {
            // 20.01: a navegação sai junto com o despertar do service worker
            return self.registration.navigationPreload && self.registration.navigationPreload.enable();
        }).then(function() { return self.clients.claim(); })
    );
});

self.addEventListener("fetch", function(evento) {
    const pedido = evento.request;
    if (pedido.method !== "GET") return;
    const url = new URL(pedido.url);

    // Cotações, feedback e outras APIs: sempre da internet (nunca dado velho)
    if (url.origin !== self.location.origin) return;

    // Páginas institucionais (Sobre, Contato, Privacidade, Documentação), arquivos .md e .txt:
    // sempre da internet, sem passar pelo cache do app
    // 20.01: nas navegações, o pedido que o navegador já adiantou (preload); sem ele, o pedido normal
    const internet = function() { return Promise.resolve(evento.preloadResponse).then(function(r) { return r || fetch(pedido); }); };
    const escopo = new URL(self.registration.scope);
    const rota = url.pathname.slice(escopo.pathname.length);
    const ehApp = /^(app\/)?(index\.html)?$/.test(rota); // v18.56: landing (/) e app (/app/)
    const pagina = "./" + rota.replace(/index\.html$/, "");
    if (!ehApp && pedido.mode === "navigate") {
        evento.respondWith(internet()); // usa o adiantado, para a página não ser pedida duas vezes
        return;
    }
    if (!ehApp && /\.(md|txt|xml)$/.test(rota)) return;

    // App: internet primeiro (pega a versão nova); sem internet, a guardada
    if (pedido.mode === "navigate") {
        // A da versão atual: a anterior também está guardada e viria primeiro numa busca em todos os caches
        const guardada = function() {
            return caches.open(CACHE_APP).then(function(cache) { return cache.match(pagina, { ignoreSearch: true }); });
        };
        const daRede = function() {
            return internet().then(function(resposta) {
                // Só guarda a página do app quando carregou certo (nunca uma página de erro 404/500)
                if (!resposta.ok) return resposta;
                const copia = resposta.clone();
                return resposta.clone().text().then(function(texto) {
                    // 20.01: já é a página de outra publicação: a tela segue nesta versão até o toque em "Atualizar"
                    if (texto.indexOf("?v=" + VERSAO) < 0) {
                        self.registration.update().catch(function() {});
                        return guardada().then(function(r) { return r || resposta; });
                    }
                    evento.waitUntil(caches.open(CACHE_APP).then(function(cache) { return cache.put(pagina, copia); }));
                    return resposta;
                });
            }).catch(function() {
                // sem internet e sem a página pedida: abre o app
                return guardada().then(function(r) { return r || caches.open(CACHE_APP).then(function(cache) { return cache.match("./app/"); }); });
            });
        };
        // Com uma versão nova esperando, a página é a guardada desta
        evento.waitUntil(Promise.resolve(evento.preloadResponse).catch(function() {})); // o adiantado que não for usado
        evento.respondWith(self.registration.waiting ? guardada().then(function(r) { return r || daRede(); }) : daRede());
        return;
    }

    // Arquivos do app: os guardados primeiro (o ?v= garante que a versão nova é outro arquivo).
    // Na versão anterior só se procura o que tem ?v=: imagem sem número vem da versão atual ou da internet
    evento.respondWith(
        caches.open(CACHE_APP).then(function(cache) { return cache.match(pedido); }).then(function(atual) {
            return atual || (url.search ? caches.match(pedido) : undefined);
        }).then(function(guardado) {
            return guardado || fetch(pedido).then(function(resposta) {
                if (resposta.ok) {
                    const copia = resposta.clone();
                    caches.open(CACHE_APP).then(function(cache) { cache.put(pedido, copia); });
                }
                return resposta;
            });
        })
    );
});

// ---------- Lembretes de vencimento (também com o app fechado) ----------
function hojeLocal() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function maisUmDia(data) {
    const d = new Date(data + "T12:00:00");
    d.setDate(d.getDate() + 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function dataBR(data) { return data.slice(8, 10) + "/" + data.slice(5, 7) + "/" + data.slice(0, 4); }

async function verificarLembretes() {
    const cache = await caches.open(CACHE_LEMBRETES);
    const resposta = await cache.match("lembretes.json");
    if (!resposta) return;
    const dados = await resposta.json();
    if (!dados.ativo || !Array.isArray(dados.itens)) return;
    const hoje = hojeLocal(), amanha = maisUmDia(hoje);
    dados.avisados = dados.avisados || {};
    let mudou = false;
    for (const item of dados.itens) {
        if (dados.avisados[item.id] === hoje) continue;
        let titulo = null, corpo = "Abra o Bufunfa para ver o valor."; // E97: nunca o valor
        if (item.data < hoje) { titulo = item.titulo + " está atrasada"; corpo = "Venceu em " + dataBR(item.data) + ". " + corpo; }
        else if (item.data === hoje) titulo = item.titulo + " vence hoje";
        else if (item.data === amanha) titulo = item.titulo + " vence amanhã";
        if (!titulo) continue;
        dados.avisados[item.id] = hoje;
        mudou = true;
        await self.registration.showNotification(titulo, { body: corpo, tag: item.id, icon: "assets/icones/icone-192.png", badge: "assets/icones/badge-96.png" });
    }
    if (mudou) await cache.put("lembretes.json", new Response(JSON.stringify(dados), { headers: { "Content-Type": "application/json" } }));
}

self.addEventListener("periodicsync", function(evento) {
    if (evento.tag === "lembretes-vencimento") evento.waitUntil(verificarLembretes());
});

// Lembretes por notificação (Web Push da função "lembretes"): o texto vem cifrado e nunca tem valores
self.addEventListener("push", function(evento) {
    let dados = {};
    try { dados = evento.data ? evento.data.json() : {}; } catch (erro) { /* corpo inválido: usa o texto padrão */ }
    evento.waitUntil(self.registration.showNotification(String(dados.titulo || "Bufunfa").slice(0, 80), {
        body: String(dados.corpo || "Você tem um lembrete. Abra o Bufunfa para ver.").slice(0, 200),
        icon: "assets/icones/icone-192.png", badge: "assets/icones/badge-96.png", tag: "lembrete-" + String(dados.titulo || "")
    }));
});

// v18.87 (A15): o navegador trocou o endereço do push. Inscreve de novo com a mesma chave; o app envia o endereço novo ao servidor na próxima abertura.
self.addEventListener("pushsubscriptionchange", function(evento) {
    const antiga = evento.oldSubscription;
    const chave = antiga && antiga.options && antiga.options.applicationServerKey;
    if (chave) evento.waitUntil(self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: chave }).catch(function() {}));
});

self.addEventListener("notificationclick", function(evento) {
    evento.notification.close();
    evento.waitUntil(
        self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function(janelas) {
            const aberta = janelas.find(function(j) { return j.url.startsWith(self.registration.scope + "app/"); }); // o app, não a landing
            if (aberta) return aberta.focus();
            return self.clients.openWindow("./app/");
        })
    );
});
