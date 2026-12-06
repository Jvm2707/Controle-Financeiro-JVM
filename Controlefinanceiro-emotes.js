// v19.00: emotes do Bufunfa no card do Sobre ("Seu dinheiro, em ordem!").
// Carregado sob demanda só quando a roupa equipada é de evento (localStorage "roupas".equipada).
// Desenhos, animações, durações e sons vêm sem edição da entrega aprovada (assets/bufunfa/ e assets/sons/).
// v19.01: botão de som, giro em ordem com posição salva, para tudo ao sair da aba e window.BufunfaEmotes.montar(evento).
(function emotesDoBufunfa() {
    // Cena cujo repouso serve de Bufunfa parado: os parado-*.svg da entrega não batem com o 1º quadro
    // (sem o saco/lista e com o braço em outra posição); o repouso das cenas bate com o 1º e o último quadro.
    const EVENTO_DA_ROUPA = { "papai-noel-falido": "natal", "cheio-de-promessas": "ano-novo" };
    const CENA_PARADA = { natal: "carta", "ano-novo": "lingua" };
    const ANCORA = { x: 44, y: 78, w: 140, h: 135 }; // emotes.json › ancora.mascote
    const ICONE_SOM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="sb-som-onda" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="sb-som-mudo" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';
    const card = document.querySelector("#sobre .sb-hero");
    const caixa = card && card.querySelector(".sb-hero-mascote");
    const versao = new URL(document.currentScript.src).searchParams.get("v");
    const pacotes = {}; // por evento: cenas, emotes e sons já baixados
    let audio = null;
    let fontes = [];
    let tempos = [];
    let parado = null;
    let camada = null;
    let montado = null;

    if (!caixa) return;

    // <giro>
    // Cada toque toca o próximo emote da roupa, na ordem, e volta ao primeiro depois do último
    function proximoEmote(ultimo, total) {
        return ultimo >= 0 && ultimo < total ? (ultimo + 1) % total : 0;
    }
    // </giro>

    function estado() {
        const e = lerValorLocal("roupas", null);
        return e && typeof e === "object" ? e : {};
    }

    function guardar(mudanca) {
        salvarLocal("roupas", JSON.stringify(Object.assign(estado(), mudanca)));
    }

    function cena(cenas, id) {
        const svg = cenas.getElementById("emote-" + id).content.firstElementChild.cloneNode(true);

        svg.querySelectorAll("[clip-path]").forEach(function(el) {
            el.removeAttribute("clip-path"); // quem corta é o próprio card (overflow hidden com o mesmo arredondado)
        });
        svg.removeAttribute("role");
        svg.removeAttribute("aria-label");
        svg.setAttribute("focusable", "false");
        svg.setAttribute("aria-hidden", "true");
        return svg;
    }

    // Põe o retângulo da âncora (no viewBox 0 0 460 260) exatamente sobre o Bufunfa parado.
    // Usa offsetLeft/Top (sem o transform da inclinação do card) e estica o mar até as bordas do card.
    function posicionar() {
        if (!camada) return;

        let x = 0;
        let y = 0;

        for (let el = parado; el && el !== card; el = el.offsetParent) {
            x += el.offsetLeft;
            y += el.offsetTop;
        }

        const escala = parado.offsetWidth / ANCORA.w;
        const esquerda = x - ANCORA.x * escala;
        const topo = y - ANCORA.y * escala;

        Object.assign(camada.style, {
            left: esquerda + "px",
            top: topo + "px",
            width: 460 * escala + "px",
            height: 260 * escala + "px"
        });
        camada.querySelectorAll('rect[width="460"], rect[data-largura-cheia]').forEach(function(fundo) {
            fundo.setAttribute("data-largura-cheia", "");
            fundo.setAttribute("x", -esquerda / escala);
            fundo.setAttribute("width", card.clientWidth / escala);
            fundo.setAttribute("height", Math.max(34, (card.clientHeight - topo) / escala - fundo.getAttribute("y")));
        });

        // Ondas do "Sete ondas" entram em x=470 da cena, que no PC fica no meio do card: passam a nascer na borda
        // direita do card. Do Bufunfa (x=184) para a esquerda o movimento é o original, para não perder o tempo do pulo e do som.
        const direita = Math.max(470, (card.clientWidth - esquerda) / escala + 10);

        camada.getAnimations({ subtree: true }).forEach(function(anim) {
            const efeito = anim.effect;
            const quadros = efeito.original = efeito.original || efeito.getKeyframes();
            const i = quadros.map(function(q) { return q.transform; }).lastIndexOf("translateX(470px)");

            if (i < 0 || i === quadros.length - 1) return;

            const alvo = parseFloat(quadros[i + 1].transform.slice(11));
            const pino = quadros[i].computedOffset + (quadros[i + 1].computedOffset - quadros[i].computedOffset) * (470 - 184) / (470 - alvo);

            efeito.setKeyframes(quadros.slice(0, i + 1).map(function(q) {
                return { offset: q.computedOffset, easing: q.easing, transform: "translateX(" + direita + "px)" };
            }).concat([{ offset: pino, easing: quadros[i].easing, transform: "translateX(184px)" }], quadros.slice(i + 1)));
        });
    }

    // Para o emote na hora (fim, troca de roupa, aba escondida ou saída da página)
    function parar() {
        tempos.forEach(clearTimeout);
        tempos = [];
        fontes.forEach(function(f) { try { f.stop(); } catch (erro) { /* já tinha terminado */ } });
        fontes = [];
        if (camada) camada.remove();
        camada = null;
        card.classList.remove("sb-emote-ativo");
        if (parado) parado.style.visibility = "";
    }

    function baixar(evento) {
        if (!document.getElementById("emotes-css")) {
            const css = document.createElement("link");

            css.id = "emotes-css";
            css.rel = "stylesheet";
            css.href = "assets/bufunfa/emotes.css?v=" + versao;
            document.head.appendChild(css);
        }
        pacotes[evento] = pacotes[evento] || Promise.all([
            fetch("assets/bufunfa/emotes.json?v=" + versao).then(function(r) { return r.json(); }),
            fetch("assets/bufunfa/emotes-cenas.html?v=" + versao).then(function(r) { return r.text(); })
        ]).then(function(resp) {
            return {
                emotes: resp[0].emotes.filter(function(e) { return e.evento === evento; }),
                cenas: new DOMParser().parseFromString(resp[1], "text/html"),
                sons: {}
            };
        });
        return pacotes[evento];
    }

    // Os sons só baixam com o som ligado; ficam guardados por arquivo
    function som(pacote, nome) {
        audio = audio || new (window.AudioContext || window.webkitAudioContext)();
        pacote.sons[nome] = pacote.sons[nome] || fetch("assets/sons/" + nome)
            .then(function(r) { return r.arrayBuffer(); })
            .then(function(b) { return audio.decodeAudioData(b); });
        return pacote.sons[nome];
    }

    function tocar(pacote, evento) {
        if (camada) return; // toque durante a animação é ignorado

        const indice = proximoEmote((estado().emotes || {})[evento], pacote.emotes.length);
        const emote = pacote.emotes[indice];
        const comSom = estado().som !== false;

        guardar({ emotes: Object.assign({}, estado().emotes, { [evento]: indice }) });
        camada = cena(pacote.cenas, emote.id);
        camada.classList.add("sb-emote-camada", emote.classe);
        card.appendChild(camada);
        posicionar();
        card.classList.add("sb-emote-ativo");
        parado.style.visibility = "hidden";

        if (comSom) {
            audio = audio || new (window.AudioContext || window.webkitAudioContext)();
            audio.resume(); // iOS só libera o áudio dentro do toque

            const inicio = audio.currentTime + 0.05;

            emote.deixas.forEach(function(deixa) {
                som(pacote, deixa.som).then(function(buffer) {
                    if (!camada) return; // parou antes do som carregar

                    const fonte = audio.createBufferSource();
                    const volume = audio.createGain();

                    fonte.buffer = buffer;
                    volume.gain.value = deixa.volume;
                    fonte.connect(volume).connect(audio.destination);
                    fonte.start(Math.max(audio.currentTime, inicio + deixa.t));
                    fontes.push(fonte);
                }).catch(function() {}); // sem som (offline, arquivo fora do cache): a animação segue
            });
        }

        // No fim, o parado volta por baixo e a camada some em 250 ms: alguns emotes terminam fora do repouso
        // (a rena acaba sentada e com a roupa rasgada; o boneco de neve e o rojão ficam na cena)
        tempos.push(setTimeout(function() {
            parado.style.visibility = "";
            camada.classList.add("sb-emote-saindo");
            tempos.push(setTimeout(parar, 250));
        }, emote.duracao * 1000));
    }

    function botaoDeSom() {
        const botao = document.createElement("button");

        function mostrar() {
            const ligado = estado().som !== false;

            botao.setAttribute("aria-pressed", String(ligado));
            botao.classList.toggle("sb-som-desligado", !ligado);
        }

        botao.type = "button";
        botao.className = "sb-som";
        botao.setAttribute("aria-label", "Som do Bufunfa");
        botao.innerHTML = ICONE_SOM;
        botao.addEventListener("click", function() {
            guardar({ som: estado().som === false });
            mostrar();
            if (estado().som === false) {
                fontes.forEach(function(f) { try { f.stop(); } catch (erro) { /* já tinha terminado */ } });
                fontes = [];
            }
        });
        mostrar();
        return botao;
    }

    // Monta o Bufunfa da roupa de evento no card. Movimento reduzido: só a roupa, parada, sem botão e sem som.
    function montar(evento) {
        parar();
        montado = evento;
        caixa.style.visibility = "hidden"; // nada pisca enquanto a roupa carrega

        return baixar(evento).then(function(pacote) {
            if (montado !== evento) return;

            const desenho = cena(pacote.cenas, CENA_PARADA[evento]);

            desenho.setAttribute("viewBox", [ANCORA.x, ANCORA.y, ANCORA.w, ANCORA.h].join(" "));
            desenho.setAttribute("width", ANCORA.w);
            desenho.setAttribute("height", ANCORA.h);
            parado = document.createElement("span");
            parado.className = "sb-parado";
            parado.appendChild(desenho);
            caixa.style.visibility = "";

            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                caixa.replaceChildren(parado);
                return;
            }

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "sb-emote-botao";
            botao.setAttribute("aria-label", "Tocar animação do Bufunfa");
            botao.appendChild(parado);
            botao.addEventListener("click", function() { tocar(pacote, evento); });
            caixa.replaceChildren(botao, botaoDeSom());
        }).catch(function() {
            caixa.style.visibility = "";
            caixa.innerHTML = criarMascote(caixa.dataset.mascote); // sem rede e sem cache: fica o mascote clássico
        });
    }

    function desmontar() {
        parar();
        montado = null;
        parado = null;
        caixa.style.visibility = "";
    }

    new ResizeObserver(posicionar).observe(card);
    document.addEventListener("visibilitychange", function() { if (document.hidden) parar(); });
    window.addEventListener("pagehide", parar);
    window.BufunfaEmotes = { montar: montar, desmontar: desmontar };

    const evento = EVENTO_DA_ROUPA[estado().equipada];
    if (evento) montar(evento);
})();
