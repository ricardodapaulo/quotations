/*
 * app.js — interface de Untitled.
 * Toda a lógica de escolha está em motor.js; aqui só se mostra e se guarda o livro.
 */
(function () {
  'use strict';

  var data = window.CITACOES;
  var motor = window.Motor.criarMotor(data);
  var TOTAL = data.quotes.length;
  var MIN_LIVRO = 5; // "Create Book" só aparece a partir desta citação
  var ESPERA_CHAVES = 6000;    // ms até a 1.ª palavra-chave da citação ganhar o efeito e ficar clicável
  var INTERVALO_CHAVES = 2000; // ms entre uma palavra-chave e a seguinte (pela ordem no texto)
  var temporizadoresChaves = [];
  var LOCALE = 'en-GB';
  var SUBTITULO = 'Perspectives on artificial intelligence and creative practice';

  // O livro do leitor: uma entrada por citação, pela ordem escolhida.
  // { id, k (palavra que levou até ela) }
  var livro = [];

  var $ = function (id) {
    return document.getElementById(id);
  };

  /** Cria um elemento. children: texto, nó ou lista deles. */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (a) {
        if (a === 'class') node.className = attrs[a];
        else if (a === 'text') node.textContent = attrs[a];
        else if (a.slice(0, 2) === 'on') node.addEventListener(a.slice(2), attrs[a]);
        else if (attrs[a] !== false && attrs[a] != null) node.setAttribute(a, attrs[a] === true ? '' : attrs[a]);
      });
    }
    [].concat(children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function mostrarEcra(id) {
    ['inicio', 'leitura', 'fim'].forEach(function (e) {
      $(e).hidden = e !== id;
    });
  }

  /** Numeração das fontes pela ordem em que aparecem pela 1.ª vez no livro. */
  function numerarFontes(entradas) {
    var numeros = {};
    var lista = [];
    entradas.forEach(function (e) {
      var fonte = motor.quote(e.id).source;
      if (!numeros[fonte]) {
        lista.push(fonte);
        numeros[fonte] = lista.length;
      }
    });
    return { numeros: numeros, lista: lista };
  }

  /** Espaço livre no topo, abaixo do título (definido no CSS: --fade-fim). */
  function margemSegura() {
    return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fade-fim')) || 160;
  }

  /**
   * Espaço antes da 1.ª citação e depois da última: o suficiente para as centrar no ecrã,
   * sem nunca ficar por baixo do título. Com uma só citação que caiba no ecrã, não há scroll.
   */
  function ajustarEspacos() {
    var percurso = $('percurso');
    var entradas = percurso.children;
    if (!entradas.length) {
      percurso.style.paddingTop = percurso.style.paddingBottom = '';
      return;
    }
    var visivel = percurso.clientHeight;
    if (!visivel) return; // ecrã escondido: ajusta-se quando voltar a aparecer
    var raiz = getComputedStyle(document.documentElement);
    var seguroBaixo = parseFloat(raiz.getPropertyValue('--fade-baixo')) || 120;
    var primeira = entradas[0].offsetHeight;
    var ultima = entradas[entradas.length - 1].offsetHeight;
    percurso.style.paddingTop = Math.max(margemSegura(), (visivel - primeira) / 2) + 'px';
    percurso.style.paddingBottom = Math.max(seguroBaixo, (visivel - ultima) / 2) + 'px';
  }

  /**
   * Desloca o scroll da leitura até à entrada li, centrada no ecrã.
   * Se a citação for mais alta do que o espaço livre, alinha-a logo abaixo do título.
   */
  function rolarPara(li, suave) {
    var percurso = $('percurso');
    var visivel = percurso.clientHeight;
    var seguro = margemSegura();
    var alvo = li.offsetHeight <= visivel - 2 * seguro
      ? li.offsetTop + li.offsetHeight / 2 - visivel / 2
      : li.offsetTop - seguro;
    var reduzir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    percurso.scrollTo({ top: alvo, behavior: suave && !reduzir ? 'smooth' : 'auto' });
  }

  function dataHoje() {
    return new Date().toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });
  }

  // ---------- Início ----------

  var TEXTO_INTRO = $('instrucao').textContent.trim();
  var ESCRITA_MIN = 38;        // ms por letra (mais um pouco ao acaso): dá para ler enquanto se escreve
  var ESCRITA_VARIA = 24;
  var PAUSA_PONTO = 450;       // pausa depois de um ponto final
  var PAUSA_VIRGULA = 220;
  var ESPERA_COMECAR = 1200;   // ms entre o fim do texto e "Explore"
  var VEZ_PALAVRA = 7000;      // ms em que cada palavra do início tem o efeito (uma de cada vez)
  var tempoIntro = null;
  var aEscrever = false;
  var tempoRoda = null;
  var filaRoda = [];
  var palavraAtual = null;
  var tempoResize = null;

  function reduzirMovimento() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function baralhar(lista) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /** Recomeça o shimmer de um elemento, para o brilho passar logo quando ganha o efeito. */
  function reiniciarBrilho(elem) {
    elem.style.animation = 'none';
    void elem.offsetWidth;
    elem.style.animation = '';
  }

  /** Texto de abertura escrito à máquina; no fim aparece "Explore". */
  function iniciarIntro() {
    var p = $('instrucao');
    var escrito = document.createTextNode('');
    var cursor = el('span', { class: 'cursor-maquina' });
    var resto = el('span', { class: 'por-escrever', text: TEXTO_INTRO });
    p.textContent = '';
    // Leitores de ecrã leem o texto inteiro de uma vez
    p.appendChild(el('span', { class: 'visualmente-escondido', text: TEXTO_INTRO }));
    p.appendChild(el('span', { 'aria-hidden': 'true' }, [escrito, cursor, resto]));

    var comecar = $('comecar');
    comecar.classList.remove('visivel', 'brilho');
    $('intro').hidden = false;
    $('intro').classList.remove('a-sair');

    var i = 0;
    aEscrever = true;

    function acabar() {
      clearTimeout(tempoIntro);
      aEscrever = false;
      escrito.data = TEXTO_INTRO;
      resto.textContent = '';
      tempoIntro = setTimeout(function () {
        cursor.classList.add('apagado');
        reiniciarBrilho(comecar);
        comecar.classList.add('visivel', 'brilho');
      }, reduzirMovimento() ? 0 : ESPERA_COMECAR);
    }

    function passo() {
      i++;
      escrito.data = TEXTO_INTRO.slice(0, i);
      resto.textContent = TEXTO_INTRO.slice(i);
      if (i >= TEXTO_INTRO.length) return acabar();
      var c = TEXTO_INTRO.charAt(i - 1);
      var espera = ESCRITA_MIN + Math.random() * ESCRITA_VARIA;
      if (c === '.') espera += PAUSA_PONTO;
      else if (c === ',') espera += PAUSA_VIRGULA;
      tempoIntro = setTimeout(passo, espera);
    }

    iniciarIntro.saltar = acabar;
    if (reduzirMovimento()) acabar();
    else tempoIntro = setTimeout(passo, 600);
  }

  /** Clicar no ecrã (ou Enter/Espaço/Esc) enquanto o texto se escreve mostra-o todo. */
  function saltarIntro(ev) {
    if (!aEscrever) return;
    if (ev.type === 'keydown' && ['Enter', ' ', 'Escape'].indexOf(ev.key) < 0) return;
    if (ev.target.closest && ev.target.closest('#comecar')) return;
    iniciarIntro.saltar();
  }

  /** Gerador pseudo-aleatório com semente: a mesma disposição repete-se ao redimensionar. */
  function aleatorio(semente) {
    return function () {
      semente = (semente + 0x6d2b79f5) | 0;
      var t = Math.imul(semente ^ (semente >>> 15), 1 | semente);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var sementePalavras = 1;

  /** As palavras do início: fonte das citações, espalhadas pelo ecrã. */
  function montarInicio() {
    var contentor = $('palavras-inicio');
    contentor.textContent = '';
    sementePalavras = Math.floor(Math.random() * 4294967296);
    baralhar(data.keywords).forEach(function (k) {
      contentor.appendChild(
        el('button', {
          type: 'button',
          class: 'palavra-solta chave por-entrar',
          text: k,
          onclick: function () {
            escolher(k);
          }
        })
      );
    });
  }

  /** Distância entre duas caixas (0 se se tocam); a vertical pesa mais, porque as palavras são largas. */
  function distancia(a, b) {
    var dx = Math.max(0, a.x - (b.x + b.w), b.x - (a.x + a.w));
    var dy = Math.max(0, a.y - (b.y + b.h), b.y - (a.y + a.h));
    return Math.sqrt(dx * dx + 4 * dy * dy);
  }

  /**
   * Espalha as palavras pela área livre do ecrã (abaixo do título e acima do fundo), de forma equilibrada:
   * cada palavra vai para o sítio, entre vários ao acaso, mais afastado das já colocadas e das margens
   * ("best candidate"). Nunca se tocam. Se não couberem (telemóvel), a área cresce e faz-se scroll.
   */
  function distribuirPalavras() {
    var contentor = $('palavras-inicio');
    if (contentor.hidden) return;
    var seccao = $('inicio');
    var raiz = getComputedStyle(document.documentElement);
    var topo = parseFloat(raiz.getPropertyValue('--fade-fim')) || 160;
    var baixo = parseFloat(raiz.getPropertyValue('--fade-baixo')) || 120;
    var margem = parseFloat(raiz.getPropertyValue('--margem')) || 40;
    var botoes = [].slice.call(contentor.children);
    if (!botoes.length) return;

    // As caixas incluem a folga das letras; a parte visível começa e acaba um pouco para dentro
    var pad = parseFloat(getComputedStyle(botoes[0]).paddingTop) || 0;
    var caixas = botoes.map(function (b) {
      return { b: b, w: b.offsetWidth, h: b.offsetHeight };
    });
    // As mais largas primeiro: são as mais difíceis de encaixar
    var ordem = caixas.slice().sort(function (p, q) {
      return q.w - p.w;
    });

    var W = contentor.clientWidth - 2 * margem;
    var hLetra = caixas[0].h - 2 * pad;
    var area = caixas.reduce(function (s, c) {
      return s + (c.w + 48) * (hLetra + 56);
    }, 0);
    var H = Math.max(seccao.clientHeight - topo - baixo, area / W);
    var minimo = 24; // distância mínima entre palavras

    for (var tentativa = 0; tentativa < 8; tentativa++) {
      var rnd = aleatorio(sementePalavras);
      var postas = [];
      var pior = Infinity;
      ordem.forEach(function (c) {
        var melhor = null;
        for (var k = 0; k < 80; k++) {
          var cand = {
            x: margem - pad + rnd() * Math.max(0, W - c.w + 2 * pad),
            y: topo - pad + rnd() * Math.max(0, H - c.h + 2 * pad),
            w: c.w,
            h: c.h
          };
          // A parte visível (sem a folga) é que conta para as distâncias
          var vis = { x: cand.x + pad, y: cand.y + pad, w: cand.w - 2 * pad, h: cand.h - 2 * pad };
          var d = Infinity;
          postas.forEach(function (p) {
            d = Math.min(d, distancia(vis, p.vis));
          });
          // Afastar também das margens, mas com menos peso, para ocupar a área toda
          var borda = Math.min(vis.x - margem, margem + W - (vis.x + vis.w), vis.y - topo, topo + H - (vis.y + vis.h));
          var nota = Math.min(d, 3 * borda + 60);
          if (!melhor || nota > melhor.nota) melhor = { pos: cand, vis: vis, nota: nota, d: d };
        }
        postas.push({ c: c, pos: melhor.pos, vis: melhor.vis });
        pior = Math.min(pior, melhor.d);
      });
      if (pior >= minimo || tentativa === 7) {
        postas.forEach(function (p) {
          p.c.b.style.left = p.pos.x + 'px';
          p.c.b.style.top = p.pos.y + 'px';
        });
        break;
      }
      H *= 1.15; // não couberam bem: mais espaço (com scroll)
    }
    contentor.style.height = Math.max(seccao.clientHeight, topo + H + baixo) + 'px';
  }

  /** Mostra as palavras do início (a aparecer aos poucos) e começa a roda do efeito. */
  function mostrarPalavras() {
    clearTimeout(tempoIntro);
    aEscrever = false;
    $('intro').hidden = true;
    var contentor = $('palavras-inicio');
    contentor.hidden = false;
    $('inicio').scrollTop = 0;
    distribuirPalavras();
    var botoes = [].slice.call(contentor.children);
    var reduzir = reduzirMovimento();
    baralhar(botoes).forEach(function (b, i) {
      b.style.setProperty('--atraso', reduzir ? '0s' : i * 0.06 + 's');
    });
    void contentor.offsetWidth;
    botoes.forEach(function (b) {
      b.classList.remove('por-entrar');
    });
    pararRoda();
    tempoRoda = setTimeout(rodarBrilho, reduzir ? 0 : 2000);
  }

  /** "Explore": o texto sai e as palavras espalham-se pelo ecrã. */
  function comecarLivro() {
    var intro = $('intro');
    intro.classList.add('a-sair');
    setTimeout(mostrarPalavras, reduzirMovimento() ? 0 : 600);
  }

  /** O efeito passa de palavra em palavra, uma de cada vez, por ordem ao acaso. */
  function rodarBrilho() {
    var botoes = [].slice.call($('palavras-inicio').children);
    if (!botoes.length) return;
    if (palavraAtual) palavraAtual.classList.remove('brilho');
    if (!filaRoda.length) {
      filaRoda = baralhar(botoes);
      if (filaRoda[0] === palavraAtual && filaRoda.length > 1) filaRoda.push(filaRoda.shift());
    }
    palavraAtual = filaRoda.shift();
    reiniciarBrilho(palavraAtual);
    palavraAtual.classList.add('brilho');
    tempoRoda = setTimeout(rodarBrilho, VEZ_PALAVRA);
  }

  function pararRoda() {
    clearTimeout(tempoRoda);
    tempoRoda = null;
    filaRoda = [];
    if (palavraAtual) palavraAtual.classList.remove('brilho');
    palavraAtual = null;
  }

  // ---------- Leitura ----------

  /** O leitor escolheu a palavra k: pede ao motor a citação seguinte. */
  function escolher(k) {
    var H = livro.map(function (e) {
      return e.id;
    });
    var resultado = motor.next(k, H);
    if (!resultado.quote) return;
    livro.push({ id: resultado.quote.id, k: k });
    pararRoda();

    // A citação anterior deixa de aceitar cliques e marca a palavra escolhida
    var percurso = $('percurso');
    var anterior = percurso.lastElementChild;
    if (anterior) desativarPalavras(anterior, k);

    mostrarEcra('leitura');
    var li = renderEntrada(livro[livro.length - 1], livro.length);
    percurso.appendChild(li);
    ajustarEspacos();
    atualizarSetas();
    agendarChaves(li);

    window.requestAnimationFrame(function () {
      rolarPara(li, livro.length > 1);
      li.focus({ preventScroll: true });
    });
  }

  /** A citação anterior deixa de aceitar cliques; o trecho escolhido fica marcado. */
  function desativarPalavras(li, escolhida) {
    li.classList.remove('nova');
    var criar = li.querySelector('.botao-principal');
    if (criar) criar.remove();
    li.querySelectorAll('.chave').forEach(function (c) {
      c.classList.add('inativa');
      c.classList.remove('brilho');
      c.removeAttribute('role');
      c.removeAttribute('tabindex');
      c.removeAttribute('aria-label');
      if (c.getAttribute('data-k') === escolhida) c.classList.add('escolhida');
    });
  }

  /**
   * Texto da citação com as 3 palavras-chave clicáveis no próprio texto:
   * a palavra, se aparece; senão, o excerto associado (posições calculadas por scripts/parse.py).
   */
  function textoComChaves(q, ativa) {
    var p = el('p');
    var pos = 0;
    q.keywords
      .slice()
      .sort(function (a, b) {
        return a.start - b.start;
      })
      .forEach(function (kw) {
        if (kw.start > pos) p.appendChild(document.createTextNode(q.text.slice(pos, kw.start)));
        // Começa como texto normal; revelarChaves() ativa-o passados ESPERA_CHAVES ms
        var trecho = el('span', { class: 'chave' + (ativa ? '' : ' inativa'), 'data-k': kw.k, text: q.text.slice(kw.start, kw.end) });
        // Desencontra o brilho das três palavras (não correm em sincronia)
        trecho.style.animationDelay = -(p.querySelectorAll('.chave').length * 3.3) + 's';
        p.appendChild(trecho);
        pos = kw.end;
      });
    if (pos < q.text.length) p.appendChild(document.createTextNode(q.text.slice(pos)));
    return p;
  }

  /** Dá o efeito a uma palavra-chave e torna-a clicável. */
  function revelarChave(c) {
    c.classList.add('brilho');
    c.setAttribute('role', 'button');
    c.setAttribute('tabindex', '0');
    c.setAttribute('aria-label', c.textContent + ' — choose ' + c.getAttribute('data-k') + ' for the next citation');
  }

  function cancelarChaves() {
    temporizadoresChaves.forEach(window.clearTimeout);
    temporizadoresChaves = [];
  }

  /**
   * Agenda a revelação das palavras-chave da citação nova, em cascata pela ordem no texto:
   * a 1.ª aos ESPERA_CHAVES ms, as seguintes de INTERVALO_CHAVES em INTERVALO_CHAVES ms.
   */
  function agendarChaves(li) {
    cancelarChaves();
    li.querySelectorAll('.chave:not(.inativa)').forEach(function (c, i) {
      temporizadoresChaves.push(
        window.setTimeout(function () {
          if (li.isConnected && li === $('percurso').lastElementChild && !c.classList.contains('inativa')) revelarChave(c);
        }, ESPERA_CHAVES + i * INTERVALO_CHAVES)
      );
    });
  }

  /** Clique (ou Enter/Espaço) num trecho ativo: escolhe essa palavra-chave. */
  function aoEscolherChave(ev) {
    var trecho = ev.target.closest('.chave');
    if (!trecho || trecho.classList.contains('inativa') || !trecho.hasAttribute('role')) return;
    if (ev.type === 'keydown') {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      ev.preventDefault();
    }
    escolher(trecho.getAttribute('data-k'));
  }

  function renderEntrada(entrada, n) {
    var q = motor.quote(entrada.id);
    var fontes = numerarFontes(livro.slice(0, n));
    var ultima = n >= TOTAL;
    var criarLivro = n >= MIN_LIVRO
      ? el('button', { type: 'button', class: 'botao botao-principal', text: 'Create Book', onclick: terminar })
      : null;

    var seguinte = ultima
      ? el('div', { class: 'seguinte-fim' }, [
          el('p', { text: 'You have read all ' + TOTAL + ' citations. Your book is complete.' }),
          criarLivro
        ])
      : criarLivro
        ? el('div', { class: 'palavras seguinte' }, criarLivro)
        : null;

    return el('li', { class: 'entrada nova', tabindex: '-1', 'aria-label': 'Citation chosen by the word ' + entrada.k }, [
      el('div', { class: 'miolo-leitura' }, [
        el('blockquote', { class: 'citacao' }, textoComChaves(q, !ultima)),
        el('p', { class: 'nota', text: '[' + fontes.numeros[q.source] + '] ' + q.source }),
        seguinte
      ])
    ]);
  }

  // ---------- Setas: navegar pelas citações já escolhidas ----------

  /** Índice da citação mais próxima do centro do ecrã. */
  function indiceAtual() {
    var percurso = $('percurso');
    var entradas = percurso.children;
    var centro = percurso.scrollTop + percurso.clientHeight / 2;
    var distancia = function (li) {
      return Math.abs(li.offsetTop + li.offsetHeight / 2 - centro);
    };
    var melhor = 0;
    for (var i = 1; i < entradas.length; i++) {
      if (distancia(entradas[i]) < distancia(entradas[melhor])) melhor = i;
    }
    return melhor;
  }

  /**
   * As setas ficam fixas (não fazem scroll) e aparecem a partir da 2.ª citação.
   * Desativa a de cima na 1.ª citação e a de baixo na última.
   */
  function atualizarSetas() {
    var n = $('percurso').children.length;
    $('setas').hidden = n < 2;
    if (n < 2) return;
    var i = indiceAtual();
    $('seta-cima').disabled = i <= 0;
    $('seta-baixo').disabled = i >= n - 1;
  }

  var setasPendentes = false;
  function aoRolar() {
    if (setasPendentes) return;
    setasPendentes = true;
    window.requestAnimationFrame(function () {
      setasPendentes = false;
      atualizarSetas();
    });
  }

  /** Vai para a citação anterior (-1) ou seguinte (+1) à que está no centro do ecrã. */
  function irPara(passo) {
    var entradas = $('percurso').children;
    var destino = entradas[indiceAtual() + passo];
    if (destino) rolarPara(destino, true);
  }

  // ---------- Livro: preview e impressão ----------

  /** Gera as páginas A5 do livro no contentor dado (preview ou impressão). */
  function montarLivro(contentor) {
    contentor.textContent = '';
    if (livro.length === 0) return;
    var fontes = numerarFontes(livro);
    var pagina = 1;

    // Capa: título e data
    contentor.appendChild(
      el('section', { class: 'pagina capa' }, [
        el('div', null, [
          el('p', { class: 'capa-titulo', text: 'Untitled' }),
          el('p', { class: 'capa-subtitulo', text: SUBTITULO })
        ]),
        el('p', { class: 'capa-data', text: dataHoje() })
      ])
    );

    // Uma citação por página
    livro.forEach(function (e) {
      pagina++;
      var q = motor.quote(e.id);
      contentor.appendChild(
        el('section', { class: 'pagina pagina-citacao' }, [
          el('blockquote', { class: 'pag-texto' }, el('p', { text: q.text })),
          el('footer', { class: 'pag-rodape' }, [
            el('p', { class: 'pag-nota', text: '[' + fontes.numeros[q.source] + '] ' + q.source }),
            el('p', { class: 'pag-numero', text: String(pagina) })
          ])
        ])
      );
    });

    // Referências
    pagina++;
    contentor.appendChild(
      el('section', { class: 'pagina pagina-referencias' }, [
        el('h2', { text: 'References' }),
        el(
          'ol',
          { class: 'pag-referencias' },
          fontes.lista.map(function (f, i) {
            return el('li', { text: '[' + (i + 1) + '] ' + f });
          })
        ),
        el('footer', { class: 'pag-rodape' }, el('p', { class: 'pag-numero', text: String(pagina) }))
      ])
    );
  }

  function terminar() {
    if (livro.length < MIN_LIVRO) return;
    var preview = $('livro-preview');
    montarLivro(preview);
    $('continuar').disabled = livro.length >= TOTAL;
    mostrarEcra('fim');
    preview.scrollTop = 0;
  }

  function continuar() {
    if (livro.length === 0) return;
    mostrarEcra('leitura');
    ajustarEspacos();
    var ultima = $('percurso').lastElementChild;
    if (ultima) rolarPara(ultima, false);
    atualizarSetas();
  }

  function novoLivro() {
    if (livro.length && !window.confirm('Start a new book? The current book will be lost.')) return;
    livro = [];
    cancelarChaves();
    $('percurso').textContent = '';
    $('livro-preview').textContent = '';
    $('livro-impressao').textContent = '';
    atualizarSetas();
    mostrarEcra('inicio');
    montarInicio();
    mostrarPalavras();
  }

  function prepararImpressao() {
    montarLivro($('livro-impressao'));
  }

  function imprimir() {
    prepararImpressao();
    window.print();
  }

  // ---------- About ----------

  function montarSobre() {
    var lista = $('sobre-referencias');
    lista.textContent = '';
    var fontes = [];
    data.quotes.forEach(function (q) {
      if (fontes.indexOf(q.source) < 0) fontes.push(q.source);
    });
    fontes
      .sort(function (a, b) {
        return a.localeCompare(b, 'en');
      })
      .forEach(function (f) {
        lista.appendChild(el('li', { text: f }));
      });
  }

  function abrirSobre() {
    var d = $('sobre');
    if (typeof d.showModal === 'function') d.showModal();
    else d.setAttribute('open', '');
  }

  function fecharSobre() {
    var d = $('sobre');
    if (typeof d.close === 'function') d.close();
    else d.removeAttribute('open');
  }

  // ---------- Ligações ----------

  $('imprimir').addEventListener('click', imprimir);
  $('continuar').addEventListener('click', continuar);
  $('novo').addEventListener('click', novoLivro);
  $('percurso').addEventListener('click', aoEscolherChave);
  $('percurso').addEventListener('keydown', aoEscolherChave);
  $('seta-cima').addEventListener('click', function () {
    irPara(-1);
  });
  $('seta-baixo').addEventListener('click', function () {
    irPara(1);
  });
  $('percurso').addEventListener('scroll', aoRolar, { passive: true });
  window.addEventListener('resize', function () {
    ajustarEspacos();
    aoRolar();
    clearTimeout(tempoResize);
    tempoResize = setTimeout(distribuirPalavras, 150);
  });
  $('comecar').addEventListener('click', comecarLivro);
  $('inicio').addEventListener('click', saltarIntro);
  document.addEventListener('keydown', function (ev) {
    if (!$('inicio').hidden) saltarIntro(ev);
  });
  // As fontes mudam a altura das citações: recalcula quando acabarem de carregar
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      ajustarEspacos();
      distribuirPalavras();
    });
  }
  $('abrir-sobre').addEventListener('click', abrirSobre);
  $('fechar-sobre').addEventListener('click', fecharSobre);
  // Fechar o About ao clicar fora da caixa
  $('sobre').addEventListener('click', function (ev) {
    if (ev.target === ev.currentTarget) fecharSobre();
  });
  // Também com Cmd/Ctrl+P: as páginas do livro são geradas antes de imprimir
  window.addEventListener('beforeprint', prepararImpressao);

  montarInicio();
  montarSobre();
  mostrarEcra('inicio');
  iniciarIntro();
})();
