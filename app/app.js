{
  var _self$claude, _window$claude, _window$claude$snapsh, _window$claude2, _window$claude3;
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(),
    junto = s => norm(s).replace(/[^\p{L}\p{N}]/gu, '');
  const lig = n => n === 1 ? '' : 's',
    num = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  const CANAL = {
    1: 'Victor Slalom',
    2: 'Inline Slalom',
    3: 'Angola Slalom Series',
    W: 'WSSA',
    A: 'Aprenda Slalom',
    S: 'Slalom Academy',
    I: 'InMove Skates',
    K: 'Slalom Skating',
    L: 'Lorenzo Guslandi',
    M: 'Munobal',
    O: 'Kompakombo',
    T: 'Team SomeWhatThere',
    R: 'ROOL',
    J: 'Skater YJS',
    Z: 'Zen So Cool',
    V: 'Carolin Vi',
    P: 'Proyecto Freestyle TV',
    N: 'Wuka Slalom (NGU)',
    Y: 'Style Slalom Tutorials',
    F: '4 Wheel Freestyle',
    G: 'InGravity Shop',
    H: 'Sinead Howick',
    ...CANAIS_EXTRA
  };
  const NIVEIS = ['Iniciação', 'Intermédio', 'Avançado'],
    SEMNIVEL = 'Por classificar';
  const CATS = [[0, 'Base do slalom', 'O que se aprende primeiro', 'Snake'], [4, 'Clássicas', 'Nelson, Crazy, X, Eagle', 'Nelson'], [1, 'Giros', 'Rodar sem perder a linha', 'Mabrouk'], [2, 'Sentadas', 'Baixo, perto dos cones', 'Footgun'], [3, 'Saltos', 'Pés no ar entre os cones', 'X Jump'], [6, 'Slides', 'Travar a deslizar', 'Powerslide Heel'], [5, 'Mais manobras', 'As menos vistas, de vários canais', 'Peacock']];
  const TODAS = [...CATS, ...PROVAS.flatMap(p => p.cats || [])];
  const FAMD = ['Manobra de base', 'Manobra de giro', 'Manobra baixa', 'Manobra com salto', 'Manobra clássica', 'Manobra', 'Slide'];
  const bases = {};
  function diz(m) {
    var _Loja$plano$textos, _bases$b;
    const t = (_Loja$plano$textos = Loja.plano.textos) === null || _Loja$plano$textos === void 0 ? void 0 : _Loja$plano$textos[m.id];
    if (t) return t;
    if (m.tx) return m.tx.diz;
    const b = norm(m.nome).replace(/\b(back(wards?)?|arriere|forwards?|avant|reverse|toe|heel|one cone|1 cone|one foot|1 foot|flat)\b/g, ' ').replace(/\s+/g, ' ').trim(),
      o = b && b !== norm(m.nome) ? (_bases$b = bases[b]) !== null && _bases$b !== void 0 ? _bases$b : bases[b] = MN.find(x => x.fam < 7 && norm(x.nome) === b) || null : null,
      g = etiquetas(m).map(t => ({
        'De costas': 'de costas',
        'Um pé': 'num só pé',
        'Ponta': 'na ponta',
        'Calcanhar': 'no calcanhar',
        'Um cone': 'à volta de um cone'
      })[t]);
    const j = g.length > 1 ? g.slice(0, -1).join(', ') + ' e ' + g.at(-1) : g[0] || '';
    if (!o && m.fam === 5) return j ? j[0].toUpperCase() + j.slice(1) + '.' : '';
    return (o ? `Variante de ${o.nome}` : FAMD[m.fam]) + (j ? ', ' + j : '') + '.';
  }
  const TIPOS = ['Manobras', 'Tutoriais', 'Combos', 'Competições', 'Treinos e shows', 'Slides', 'Saltos', 'Base de patinagem'];
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const MN = MANOBRAS.map(([nome, fam, nv, v]) => ({
    nome,
    fam,
    nv,
    v,
    id: slug(nome),
    tx: TEXTOS[nome.toLowerCase()]
  }));
  const POR = {},
    NOME = {};
  MN.forEach(m => {
    while (POR[m.id]) m.id += '-b';
    POR[m.id] = m;
    NOME[m.nome.toLowerCase()] = m;
  });
  Desenho.poe(POR);
  const pega = n => NOME[n.toLowerCase()];
  const etiquetas = m => {
    const n = ' ' + m.nome.toLowerCase() + ' ',
      t = [];
    if (/ back|backward|arri[eè]re/.test(n)) t.push('De costas');
    if (/one foot|1 foot|one toe/.test(n)) t.push('Um pé');
    if (/\btoe\b/.test(n)) t.push('Ponta');
    if (/\bheel\b/.test(n)) t.push('Calcanhar');
    if (/one cone|1 cone/.test(n)) t.push('Um cone');
    return t;
  };
  const TAGS = ['De costas', 'Um pé', 'Ponta', 'Calcanhar', 'Um cone'];
  const CH = 'turma-ass-1',
    CC = 'turma-ass-contas',
    U = {};
  const lê = (k, p) => {
    try {
      const g = JSON.parse(localStorage.getItem(k) || 'null');
      return g && typeof g === 'object' ? g : p;
    } catch {
      return p;
    }
  };
  let CT = {
    ativa: '',
    l: [],
    ...lê(CC, {})
  };
  if (Loja.fora && !CT.v8) {
    CT.v8 = 1;
    CT.ativa = '';
    try {
      localStorage.setItem(CC, JSON.stringify(CT));
    } catch {}
  }
  const porta = () => Loja.fora ? !CT.ativa : CT.l.length && !CT.ativa && Loja.modo === 'local';
  const conta = () => CT.l.find(c => c.id === CT.ativa),
    chave = () => CT.ativa && CT.ativa !== 'eu' ? CH + '-' + CT.ativa : CH;
  function abreConta() {
    var _conta, _conta2;
    for (const k in U) delete U[k];
    Object.assign(U, {
      nome: '',
      ap: {},
      fav: [],
      clipes: [],
      notas: {},
      dias: [],
      vista: 'cartao'
    }, lê(chave(), {}));
    Social.limpa();
    Loja.usa(CT.ativa, ((_conta = conta()) === null || _conta === void 0 ? void 0 : _conta.tipo) === 'treinador', (_conta2 = conta()) === null || _conta2 === void 0 ? void 0 : _conta2.nuvem);
    if (medProntas && Conquistas.ve().mudou) grava();
  }
  let medNovas = [],
    medProntas = false;
  const grava = () => {
      try {
        localStorage.setItem(chave(), JSON.stringify(U));
      } catch {}
      if (Loja.naNuvem) Nuvem.progresso();
    },
    guarda = () => {
      if (medProntas) {
        const n = Conquistas.ve().novas;
        if (n.length) {
          medNovas.push(...n);
          setTimeout(anunciaM, 60);
        }
      }
      grava();
      Social.mudou();
      Avisos.manda();
    },
    guardaCT = () => localStorage.setItem(CC, JSON.stringify(CT));
  abreConta();
  const hoje = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const I = {
    sino: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
    casa: '<path d="M3 11 12 4l9 7M6 9.500V20h12V9.500"/>',
    meta: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    turma: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.200 2.700 3.500 5.500"/>',
    eu: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.500 3.600-7 8-7s7.400 2.500 8 7"/>',
    lupa: '<circle cx="11" cy="11" r="7"/><path d="m16.500 16.500 4.500 4.500"/>',
    volta: '<path d="M20 12H4m7-7-7 7 7 7"/>',
    filtro: '<path d="M3 6h18M7 12h10M10 18h4"/>',
    vista: '<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="14" width="16" height="6" rx="2"/>',
    mais: '<path d="M12 5v14M5 12h14"/>',
    clipe: '<rect x="2.500" y="6" width="13" height="12" rx="2.500"/><path d="m15.500 11 6-3.500v9l-6-3.500"/>',
    estrela: '<path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>',
    link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
    x: '<path d="M5 5l14 14M19 5 5 19"/>',
    certo: '<path d="m4 12.500 5 5L20 6.500"/>',
    seta: '<path d="m9 5 7 7-7 7"/>',
    lista: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    lapis: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>',
    apito: '<circle cx="8" cy="14" r="5"/><path d="M8 9h13v3h-8"/>'
  };
  I.livro = '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6"/>';
  I.lixo = '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>';
  I.cima = '<path d="m6 15 6-6 6 6"/>';
  I.baixo = '<path d="m6 9 6 6 6-6"/>';
  I.sair = '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>';
  I.agenda = '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>';
  I.imagem = '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.500" cy="10" r="1.500"/><path d="m4 18 5.500-5 3.500 3 3-2.500 4.500 4"/>';
  I.social = '<path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12.500h5"/>';
  I.rel = '<circle cx="12" cy="13" r="7.500"/><path d="M12 9v4l2.500 2M9.500 2.500h5"/>';
  I.niveis = '<path d="M5 20v-5M12 20V10M19 20V4"/>';
  I.cadeado = '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
  I.dica = '<path d="M9 17a6 6 0 1 1 6 0v1.500H9zM10 21.500h4"/>';
  I.aviso = '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.500v.1"/>';
  I.taca = '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 5H4c0 3 1 5 3.500 5M17 5h3c0 3-1 5-3.500 5M12 14v4M8 20.500h8"/>';
  I.cheio = '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>';
  I.cor = '<path d="M12 3s6.500 6.800 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 9.800 12 3 12 3z"/><path d="M9 15a3 3 0 0 0 3 3"/>';
  I.local = '<path d="M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>';
  I.pontos = '<circle cx="12" cy="5" r="1.200"/><circle cx="12" cy="12" r="1.200"/><circle cx="12" cy="19" r="1.200"/>';
  I.pbase = '<path d="M6 3h6v7l5 2c1.500.6 2 1.500 2 3v1H6zM12 6h-2M12 9h-2"/><circle cx="7.500" cy="19.500" r="1.500"/><circle cx="12.500" cy="19.500" r="1.500"/><circle cx="17.500" cy="19.500" r="1.500"/>';
  I.pslalom = '<path d="M12 3 7 19h10zM4 21h16M9.700 11h4.600M8.500 15h7"/>';
  I.pspeed = '<circle cx="12" cy="14" r="7"/><path d="M12 14V9.500M9.500 3h5M12 3v4M18 6.500l1.500 1.500"/>';
  I.pslides = '<path d="M9 5l6 3-2 5 6 3-1 2.500L5 13l2-4zM3 17l2 1M5 20.500l3 1M10 19l3 1.500"/>';
  I.pjump = '<path d="M4 21V11M20 21V11M4 13h16M6 8c2-5 10-5 12 0M18 8V4.500M18 8h-3.500"/>';
  const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const noClaude = !!((_self$claude = self.claude) !== null && _self$claude !== void 0 && _self$claude.use);
  let bloqueado = !/^https?:$/.test(location.protocol);
  const semFotos = () => {
    document.documentElement.dataset.semfoto = 1;
    $$('.foto img').forEach(i => i.remove());
  };
  if (noClaude) {
    const prova = new Image();
    prova.onerror = () => {
      bloqueado = true;
      semFotos();
    };
    prova.src = 'https://i.ytimg.com/vi/9ZIGmWcbJ0A/default.jpg';
  }
  const repete = i => {
    const n = +i.dataset.n || 0;
    if (n > 3) return;
    i.dataset.n = n + 1;
    setTimeout(() => {
      if (i.isConnected) i.src = i.src.split('?')[0] + '?' + (n + 1);
    }, 2000 * (n + 1));
  };
  addEventListener('error', e => {
    var _i$closest;
    const i = e.target;
    if (!noClaude && (i === null || i === void 0 ? void 0 : i.tagName) === 'IMG' && (_i$closest = i.closest) !== null && _i$closest !== void 0 && _i$closest.call(i, '.foto')) {
      i.style.visibility = 'hidden';
      repete(i);
    }
  }, true);
  document.addEventListener('load', e => {
    const i = e.target;
    if ((i === null || i === void 0 ? void 0 : i.tagName) !== 'IMG') return;
    if (i.naturalWidth === 120 && i.src.includes('/mq2.')) return void (i.src = i.src.replace('/mq2.', '/mqdefault.'));
    i.style.visibility = '';
  }, true);
  addEventListener('online', () => $$('.foto img').forEach(i => {
    if (!i.naturalWidth) {
      i.dataset.n = 0;
      repete(i);
    }
  }));
  document.addEventListener('error', e => {
    var _e$target$matches, _e$target;
    if (noClaude && (_e$target$matches = (_e$target = e.target).matches) !== null && _e$target$matches !== void 0 && _e$target$matches.call(_e$target, '.foto img')) e.target.remove();
  }, true);
  const CAPA = new Set(MANOBRAS.flatMap(m => m[3]).filter(v => 'WKTY'.includes(v[0])).map(v => v[1]));
  const foto = (id, bola = 1, extra = '') => `<span class="foto${id === '9lR_2TycCK0' ? ' faixas' : ''}">${id && !document.documentElement.dataset.semfoto ? `<img src="https://i.ytimg.com/vi/${id}/${CAPA.has(id) ? 'mqdefault' : 'mq2'}.jpg" alt="" loading="lazy" decoding="async">` : ''}${bola ? '<span class="bola"></span>' : ''}${extra}</span>`;
  let T = {
      t: 0,
      dur: 0,
      on: false,
      vel: 1
    },
    cx = null;
  const capa = (id, nome, loja) => `<button data-act="tocar" aria-label="Ver o vídeo de ${esc(nome)}" style="display:block;width:100%;height:100%">${foto(loja ? '' : id)}</button>`;
  const tela = (id, nome, loja = '') => `<div class="tela" data-yt="${esc(id || '')}" data-loja="${esc(loja)}" data-nome="${esc(nome)}">${capa(id, nome, loja)}</div>`;
  const comandos = `<div class="passo" role="group" aria-label="Comandos do vídeo" hidden><button data-act="quadro" data-v="-1" aria-label="Imagem anterior">${ic('volta')}Imagem</button><button data-act="pausa">Pausa</button><button data-act="quadro" data-v="1" aria-label="Imagem seguinte">Imagem<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="transform:scaleX(-1)">${I.volta}</svg></button><button data-act="vel" aria-label="Velocidade">1×</button></div>`;
  const passo = () => {
    const p = cx === null || cx === void 0 ? void 0 : cx.nextElementSibling;
    return p !== null && p !== void 0 && p.matches('.passo') ? p : null;
  };
  const vivo = () => cx !== null && cx !== void 0 && cx.isConnected ? $('iframe,video.vivo', cx) : null;
  const manda = (func, ...args) => {
    const v = vivo();
    if (!v) return;
    if (v.tagName === 'IFRAME') return v.contentWindow.postMessage(JSON.stringify({
      event: 'command',
      func,
      args
    }), 'https://www.youtube.com');
    if (func === 'pauseVideo') v.pause();
    if (func === 'playVideo') v.play().catch(() => {});
    if (func === 'seekTo') v.currentTime = args[0];
    if (func === 'setPlaybackRate') v.playbackRate = args[0];
  };
  function para() {
    if (!cx) return;
    const p = passo();
    if (cx.isConnected) {
      cx.innerHTML = capa(cx.dataset.yt, cx.dataset.nome, cx.dataset.loja);
      if (p) p.hidden = true;
      hidrata();
    }
    cx = null;
  }
  function semVideo(c, id, x, outra) {
    c.innerHTML = `<div class="semv"><p>${x}</p>${outra ? '<button class="btn go" data-act="tocar">Tentar de novo</button>' : ''}</div>`;
    const p = c.nextElementSibling;
    if (p !== null && p !== void 0 && p.matches('.passo')) p.hidden = true;
  }
  function carrega(c, id) {
    const d = document.createElement('div');
    d.className = 'carrega';
    d.setAttribute('role', 'status');
    d.innerHTML = `${id && !document.documentElement.dataset.semfoto ? `<img src="https://i.ytimg.com/vi/${id}/${CAPA.has(id) ? 'mqdefault' : 'mq2'}.jpg" alt="">` : ''}<svg class="roda" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="7"/><path d="M32 5a27 27 0 0 1 27 27" fill="none" stroke="#ffc72c" stroke-width="7" stroke-linecap="round"/><circle cx="32" cy="32" r="7" fill="#fff"/><path d="M32 16v9M32 39v9M16 32h9M39 32h9" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg><b>A abrir o vídeo</b>`;
    c.append(d);
    setTimeout(() => {
      if (d.isConnected) $('b', d).textContent = 'A internet está lenta. Só mais um momento.';
    }, 8000);
  }
  const aberto = c => {
    const d = c && $('.carrega', c);
    if (!d || d.dataset.fim) return;
    d.dataset.fim = 1;
    setTimeout(() => d.remove(), 220);
  };
  const novas = i => {
    var _Treinador$tempo, _Treinador;
    if (typeof i.t === 'number') T.t = i.t;
    if (i.dur) T.dur = i.dur;
    if ('on' in i) {
      T.on = i.on;
      const b = passo() && $('[data-act=pausa]', passo());
      if (b) b.textContent = T.on ? 'Pausa' : 'Continuar';
    }
    (_Treinador$tempo = (_Treinador = Treinador).tempo) === null || _Treinador$tempo === void 0 || _Treinador$tempo.call(_Treinador, T, cx);
  };
  function hidrata() {
    $$('.tela[data-loja]:not([data-loja=""])').forEach(async c => {
      const f = $('.foto', c);
      if (!f || $('video', f)) return;
      const u = await Loja.fonte(Loja.acha(c.dataset.loja) || {});
      if (!u || !f.isConnected || $('video', f)) return;
      const v = document.createElement('video');
      v.muted = v.playsInline = true;
      v.preload = 'metadata';
      v.src = u + '#t=0.1';
      f.prepend(v);
    });
  }
  async function tocar(c, ini = 0) {
    para();
    cx = c;
    const id = c.dataset.yt;
    T = {
      t: ini,
      dur: 0,
      on: false,
      vel: 1
    };
    const mostra = () => {
      const p = passo();
      if (p) {
        p.hidden = false;
        $('[data-act=vel]', p).textContent = '1×';
      }
    };
    if (c.dataset.loja) {
      carrega(c, '');
      const u = await Loja.fonte(Loja.acha(c.dataset.loja) || {}).catch(() => '');
      if (cx !== c) return;
      if (!u) return semVideo(c, '', 'Este vídeo já não está guardado.');
      const v = document.createElement('video');
      v.className = 'vivo';
      v.playsInline = true;
      v.controls = true;
      v.src = u;
      let pronto = false;
      v.onloadedmetadata = () => {
        if (isFinite(v.duration)) {
          v.currentTime = ini;
          pronto = true;
        } else v.currentTime = 1e7;
      };
      v.ondurationchange = () => {
        if (isFinite(v.duration)) {
          if (!pronto) {
            pronto = true;
            v.currentTime = ini;
          }
          novas({
            dur: v.duration
          });
        }
      };
      v.ontimeupdate = () => pronto && novas({
        t: v.currentTime
      });
      v.onplay = () => novas({
        on: true
      });
      v.onpause = () => novas({
        on: false
      });
      v.onerror = () => semVideo(c, '', 'Não foi possível abrir este vídeo.');
      v.onplaying = () => aberto(c);
      v.oncanplay = () => setTimeout(() => aberto(c), 600);
      c.replaceChildren(v);
      carrega(c, '');
      mostra();
      v.play().catch(() => aberto(c));
      return;
    }
    if (bloqueado) return semVideo(c, id, 'Dentro do Claude os vídeos do YouTube não podem tocar. Com a app no seu próprio endereço, tocam aqui mesmo.');
    if (!navigator.onLine) return semVideo(c, id, 'O telefone está sem internet.', 1);
    const f = document.createElement('iframe');
    f.title = 'Vídeo de ' + c.dataset.nome;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.src = `https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&start=${Math.floor(ini)}&origin=${encodeURIComponent(location.origin)}`;
    f.onload = () => f.contentWindow.postMessage(JSON.stringify({
      event: 'listening',
      id: 1,
      channel: 'widget'
    }), 'https://www.youtube.com');
    c.replaceChildren(f);
    carrega(c, id);
    mostra();
    setTimeout(() => {
      if (f.isConnected && !f.dataset.vivo) semVideo(c, id, 'O vídeo não abriu. Vê se tens internet e se esta app a pode usar.', 1);
    }, 30000);
  }
  addEventListener('message', e => {
    const v = vivo();
    if (e.origin !== 'https://www.youtube.com' || (v === null || v === void 0 ? void 0 : v.tagName) !== 'IFRAME' || e.source !== v.contentWindow) return;
    if (!v.dataset.vivo) {
      v.dataset.vivo = 1;
      const c = cx;
      setTimeout(() => aberto(c), 6000);
    }
    let d;
    try {
      d = JSON.parse(e.data);
    } catch {
      return;
    }
    if (d.event === 'onError') return semVideo(cx, cx.dataset.yt, 'Este vídeo não pode tocar aqui. Escolhe outro.');
    const i = d.info;
    if (!i || typeof i !== 'object') return;
    const n = {};
    if (typeof i.currentTime === 'number') n.t = i.currentTime;
    if (i.duration) n.dur = i.duration;
    if (typeof i.playerState === 'number') {
      n.on = i.playerState === 1;
      if (n.on || i.playerState === 2) aberto(cx);
    }
    novas(n);
  });
  const doVideo = id => id ? MN.find(m => m.v.some(v => v[1] === id)) : null;
  const guardado = (m, k) => U.clipes.some(c => c.u && idYT(c.u) === m.v[k][1] && c.m === m.id),
    bGuarda = (m, k, c) => `<button class="${c}" data-act="guardav" data-v="${m.id}|${k}" aria-pressed="${guardado(m, k)}">${ic('clipe')}${guardado(m, k) ? 'Vídeo guardado' : 'Guardar vídeo'}</button>`;
  const podeCheio = () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  function cinema(id, titulo, canal, loja = '', m = doVideo(id), expl = true) {
    var _$;
    fecha();
    para();
    if (!loja && Pro.fechada(m) && !NOSSOS.some(n => n[0] === id)) return vai('m-' + m.id);
    const k = m && !loja ? m.v.findIndex(v => v[1] === id) : -1;
    $('#cinema').innerHTML = `<div><div class="entre"><b>${esc(titulo)}</b><button class="ico" data-act="fecha" aria-label="Fechar">${ic('x')}</button></div>${k >= 0 && m.v.length > 1 ? `<div class="corre escolha" role="group" aria-label="Vídeos desta manobra">${m.v.map(([c, i], j) => `<button data-act="ctroca" data-v="${m.id}|${j}" aria-current="${j === k}">${foto(i, 0)}<small>${esc(nomeV(m, j))}</small></button>`).join('')}</div>` : ''}${tela(id, titulo, loja)}${comandos}<div class="pe-l">${k >= 0 ? bGuarda(m, k, '') : ''}${podeCheio() ? `<button data-act="cheio">${ic('cheio')}Ecrã inteiro</button>` : ''}</div>${m && expl ? `<div class="expl"><h2 class="gr">${esc(m.nome)}</h2><p style="margin-top:6px;font-size:18px">${esc(diz(m) || '')}</p>${explica(m)}<a class="btn cheio" data-act="fecha" href="#m-${m.id}">Abrir a página da manobra</a></div>` : ''}</div>`;
    $('#cinema').classList.toggle('com', !!m && expl);
    $('#cinema').showModal();
    $('#cinema').scrollTop = 0;
    Desenho.liga();
    (_$ = $('#cinema .escolha [aria-current=true]')) === null || _$ === void 0 || _$.scrollIntoView({
      block: 'nearest',
      inline: 'center'
    });
    tocar($('#cinema .tela'));
  }
  const htm = h => {
    const d = document.createElement('template');
    d.innerHTML = h;
    return [...d.content.childNodes];
  };
  $('#cinema').addEventListener('close', () => $('#cinema').innerHTML = '');
  const nomeV = (m, j) => m.nome + (j ? ', vídeo ' + (j + 1) : '');
  const rota = () => location.hash.slice(1) || 'inicio',
    vai = h => {
      location.hash = h;
    };
  const cartao = (m, selo) => `<a class="trq" href="#m-${m.id}">${foto(m.v[0][1], !Pro.fechada(m), Pro.fechada(m) ? `<span class="selo spro">${Clube.cadeado}Pro</span>` : U.ap[m.id] ? '<span class="selo">Já consigo</span>' : selo ? `<span class="selo">${selo}</span>` : '')}<span class="nome">${esc(m.nome)}</span>${diz(m) ? `<span class="diz">${esc(diz(m))}</span>` : ''}<span class="tags">${m.nv === null ? '' : `<span class="tag n${m.nv}">${NIVEIS[m.nv]}</span>`}${etiquetas(m).slice(0, 2).map(t => `<span class="tag">${t}</span>`).join('')}</span></a>`;
  const cab = (t, dir = '') => `<div class="cab"><button class="ico" data-act="voltar" aria-label="Voltar">${ic('volta')}</button><b>${esc(t)}</b>${dir || `<a class="ico" href="#procurar" aria-label="Procurar" style="color:inherit">${ic('lupa')}</a>`}</div>`;
  const prova = () => PROVAS.find(p => p.k === U.prova) || PROVAS[1],
    SL = PROVAS[1];
  const provaDe = m => PROVAS.find(p => p.f && p.cats.some(c => c[0] === m.fam)) || SL;
  const catsDe = (p = prova()) => p.cats || CATS,
    manobrasDe = (p = prova()) => MN.filter(m => catsDe(p).some(c => c[0] === m.fam)),
    chaveL = p => p.f ? 'lista-' + p.k : 'lista';
  const lista = (n, p = SL) => {
    var _Loja$plano$chaveL;
    const d = (_Loja$plano$chaveL = Loja.plano[chaveL(p)]) === null || _Loja$plano$chaveL === void 0 ? void 0 : _Loja$plano$chaveL['n' + n];
    return (Array.isArray(d) ? d.map(i => POR[i]) : (p.lista || LISTA_BASE)[n].map(pega)).filter(Boolean);
  };
  const obrig = (p = SL) => [0, 1, 2].flatMap(n => lista(n, p)),
    seguintes = (p = SL) => obrig(p).filter(m => !U.ap[m.id]);
  const meuNivel = (p = SL) => {
    var _find;
    return (_find = [0, 1, 2].find(n => lista(n, p).some(m => !U.ap[m.id]))) !== null && _find !== void 0 ? _find : 2;
  };
  const iniciais = n => n.trim().split(/\s+/).filter(Boolean).map(p => p[0]).filter((_, i, a) => !i || i === a.length - 1).join('').toUpperCase();
  const minhaFoto = () => {
      var _Loja$social$Loja$uid;
      return Social.foto(Loja.uid) || Loja.naNuvem && !((_Loja$social$Loja$uid = Loja.social[Loja.uid]) !== null && _Loja$social$Loja$uid !== void 0 && _Loja$social$Loja$uid.nome) && lê('turma-ass-ret-' + Loja.uid, '') || '';
    },
    avatar = (n, c = '', f = '') => `<span class="avatar ${c}" aria-hidden="true">${f ? `<img src="${f}" alt="">` : n ? esc(iniciais(n)) : ic('eu')}</span>`;
  const sabe = f => MN.filter(m => (f === undefined || m.fam === f) && U.ap[m.id]).length;
  const saud = () => {
    const h = new Date().getHours();
    return h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 19 ? 'Boa tarde' : 'Boa noite';
  };
  const segunda = (d = new Date()) => {
    const x = new Date(d);
    x.setHours(12, 0, 0, 0);
    x.setDate(x.getDate() - (x.getDay() + 6) % 7);
    return x;
  };
  const semanas = () => Array.from({
    length: 8
  }, (_, i) => {
    const a = segunda();
    a.setDate(a.getDate() - 7 * (7 - i));
    const b = new Date(a);
    b.setDate(b.getDate() + 7);
    const k = hoje(a),
      z = hoje(b);
    return U.dias.filter(d => d >= k && d < z).length;
  });
  const seguidas = () => {
    const s = semanas();
    let n = 0,
      i = 7;
    if (!s[7]) i = 6;
    for (; i >= 0 && s[i]; i--) n++;
    return n;
  };
  const idYT = u => (u.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})(?![\w-])/) || [])[1];
  const eLink = v => {
    try {
      return /^https?:$/.test(new URL(v).protocol);
    } catch {
      return false;
    }
  };
  const onde = u => {
    const h = new URL(u).hostname;
    return /youtu/.test(h) ? 'YouTube' : /tiktok/.test(h) ? 'TikTok' : /instagram/.test(h) ? 'Instagram' : h.replace('www.', '');
  };
  const clipes = l => l.map(c => {
    const y = c.u && idYT(c.u);
    return `<li class="item"><div><b>${esc(c.t)}</b><div class="sub">${c.fic ? 'Do teu telefone' : esc(onde(c.u))}${c.m && POR[c.m] && POR[c.m].nome !== c.t ? ', ' + esc(POR[c.m].nome) : ''}</div></div><span>${y || c.fic ? `<button class="btn" data-act="verclipe" data-v="${c.id}" aria-label="Ver ${esc(c.t)}">Ver</button>` : `<a class="btn" href="${esc(c.u)}" target="_blank" rel="noopener">Abrir</a>`} <button class="ico" style="display:inline-grid;vertical-align:middle" data-act="tiraclipe" data-v="${c.id}" aria-label="Apagar ${esc(c.t)}">${ic('x')}</button></span></li>`;
  }).join('');
  const REDES_ASS = [['YouTube', 'https://www.youtube.com/@angolaslalomseries'], ['Facebook', 'https://www.facebook.com/angolaslalomseries/'], ['Instagram', 'https://www.instagram.com/angolaslalomseries/']];
  const LOGO = {
      Instagram: '<g fill="none" stroke="currentColor" stroke-width="1.900"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="16.800" cy="7.200" r="1.200" fill="currentColor"/>',
      YouTube: '<path fill="currentColor" fill-rule="evenodd" d="M6 5h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4zm4 4v6l5.200-3z"/>',
      Facebook: '<path fill="currentColor" d="M13.500 21.500v-8h2.800l.5-3.300h-3.300V8.100c0-.95.4-1.700 1.750-1.700H17V3.600c-.45-.07-1.450-.17-2.500-.17-2.600 0-4.300 1.570-4.300 4.370v2.400H7.300v3.300h2.900v8z"/>'
    },
    redesASS = () => `<div class="rede-i"><h2>Segue a Angola Slalom Series</h2><ul>${REDES_ASS.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener" aria-label="${n === 'YouTube' ? 'Subscrever no' : 'Seguir no'} ${n}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${LOGO[n]}</svg></a></li>`).join('')}</ul></div>`;
  const limpo = t => t.replace(/[\u{1F000}-\u{1FAFF}\u2300-\u27BF\uFE0F]/gu, ' ').replace(/#\w+/g, '').replace(/^["\s]+|["\s.]+$/g, '').replace(/\s+/g, ' ');
  let reC;
  const semCanal = t => {
    reC !== null && reC !== void 0 ? reC : reC = new RegExp('(?:(?<![\\p{L}\\d])(?:(?:by|de|from|and|vs|with|com|et|e|y) |[&+@] ?)?|(?<=tuto))(?:' + [...new Set([...CANAIS.filter(c => !NOSSOS_CANAIS.some(n => n[0] === c)), ...Object.entries(CANAL).filter(([k]) => !/^[123]$/.test(k)).map(x => x[1]), 'World Slalom Skaters Association'])].filter(c => !/^(powerslide|skatie|rollerblade|slalom skating)$/i.test(c)).sort((a, b) => b.length - a.length).map(c => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}\\d])', 'giu');
    const a = limpo(t) || t,
      c = a.replace(reC, ' ');
    if (c === a) return a;
    const b = c.replace(/^\s*\d+_\s/, '').replace(/([([])\s+/g, '$1').replace(/([,，])\s*(?=[,，])/g, '').replace(/\(\s*\)|\[\s*\]/g, ' ').replace(/\s+/g, ' ').replace(/(\s[-|:,–—/]+)+(?=\s[-|:,–—/]|$)/g, '').replace(/^[\s\-|:,–—/]+|[\s\-|:,–—/]+$/g, '');
    return /\p{L}{2}|\d/u.test(b) ? b : 'Vídeo de patinagem';
  };
  const nosso = ([i, t, c]) => `<button class="trq" style="text-align:left" data-act="vernosso" data-v="${i}">${foto(i)}<span class="nome" style="font-size:19px">${esc(limpo(t))}</span><span class="diz">${NOSSOS_CANAIS[c][0]}</span></button>`;
  const vNossos = () => cab('Os nossos canais') + `<div style="padding-top:20px"><h1 tabindex="-1">Feito em Angola</h1><p class="sub">Vídeos do Victor Slalom, da Angola Slalom Series e do Inline Slalom.</p></div><section class="sec">${redesASS()}</section>${NOSSOS_CANAIS.map(([n, d, h], c) => `<section class="sec"><div class="entre"><div><h2>${n}</h2><p class="sub">${d}</p></div><a class="btn" href="https://www.youtube.com/${h}" target="_blank" rel="noopener">Subscrever</a></div><div class="g-cartao" style="margin-top:12px">${NOSSOS.filter(v => v[2] === c).map(nosso).join('')}</div></section>`).join('')}`;
  const cartaoCriador = () => `<a class="cri-c" href="#criador"><img src="${CRIADOR.foto}" alt="" width="124" height="132"><span><b>${CRIADOR.nome}</b><small>${CRIADOR.papel}</small><span class="vai">A minha história${ic('seta')}</span></span></a>`;
  const vCriador = () => {
    const c = CRIADOR;
    return cab('O criador') + `<header class="cri"><img src="${c.foto}" width="900" height="907" alt="${c.nome}, de boné vermelho e casaco da Federação Angolana de Patinagem, com o polegar para cima"><div><h1 tabindex="-1">${c.nome}</h1><p><b>${c.alcunha}</b></p><p>${c.papel}</p></div></header>
 <div class="cri-t">${c.abre.map(t => `<p>${t}</p>`).join('')}</div>
 <blockquote class="fala"><p>“${c.frase}”</p><footer>${c.fonte}</footer></blockquote>
 <section class="sec"><h2>O meu percurso</h2><ol class="tempo">${c.percurso.map(([a, t, d, v]) => `<li><b class="ano">${a}</b><div><h3>${t}</h3><p>${d}</p>${v ? `<button class="btn" data-act="vernosso" data-v="${v}" aria-label="Ver o vídeo de ${a}: ${t}">${ic('clipe')}Ver o vídeo</button>` : ''}</div></li>`).join('')}</ol></section>
 <section class="sec"><h2>Segue-me</h2><ul class="redes">${c.redes.map(([n, h, u]) => `<li><a href="${u}" target="_blank" rel="noopener"><span><b>${n}</b><small>${h}</small></span><span class="btn">${n === 'YouTube' ? 'Subscrever' : 'Seguir'}</span></a></li>`).join('')}</ul></section>`;
  };
  const locais = () => {
    const o = Loja.locais,
      b = LOCAIS_BASE.map(l => ({
        ...l,
        ...o[l.id]
      }));
    return [...b, ...Object.entries(o).filter(([k]) => !LOCAIS_BASE.some(l => l.id === k)).map(([id, l]) => ({
      ...l,
      id
    }))].filter(l => !l.fora && l.nome);
  };
  const TLOC = {
      slalom: 'Ponto de slalom',
      pista: 'Pista',
      parque: 'Parque de patins',
      loja: 'Loja'
    },
    tl = l => TLOC[l.tipo] ? l.tipo : 'slalom';
  const mapa = l => eLink(l.url || '') ? l.url : Mapa.certo(l) && !l.aprox ? `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}` : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l.nome + ', ' + (l.zona || 'Luanda') + ', Angola');
  const podeL = l => Loja.modo !== 'local' ? Loja.podeLocal(l.id) : Loja.dono || !!l.por && l.por === (CT.ativa || 'eu');
  let G = {
      v: null,
      eu: null,
      f: '',
      a: false
    },
    LF = null;
  const dist = l => G.eu && Mapa.certo(l) ? Mapa.longe(G.eu, l) : null;
  const pontoDe = l => ({
    lat: l.lat,
    lng: l.lng,
    tipo: tl(l),
    nome: l.nome,
    href: '#l-' + l.id
  });
  function vLocais() {
    var _Loja$podeLocal;
    const t = locais(),
      ts = Object.keys(TLOC).filter(k => t.some(l => tl(l) === k)),
      l = t.filter(x => !G.f || tl(x) === G.f);
    if (G.eu) l.sort((a, b) => {
      var _dist, _dist2;
      return ((_dist = dist(a)) !== null && _dist !== void 0 ? _dist : 1e9) - ((_dist2 = dist(b)) !== null && _dist2 !== void 0 ? _dist2 : 1e9);
    });
    return `<div class="entre" style="padding:20px 0 12px"><h1 tabindex="-1">Onde treinamos</h1>${((_Loja$podeLocal = Loja.podeLocal()) !== null && _Loja$podeLocal !== void 0 ? _Loja$podeLocal : true) ? `<button class="btn go" data-act="editalocal" data-v="">${ic('mais')}Juntar local</button>` : ''}</div>
 <div class="mapa-l" id="mapal"></div>
 <div class="fichas" style="margin-block:12px 4px"><button class="ficha" data-act="perto" ${G.a ? 'disabled' : ''}>${ic('local')}${G.a ? 'A procurar-te' : G.eu ? 'Atualizar a minha posição' : 'Perto de mim'}</button>${ts.length > 1 ? `<button class="ficha" data-act="tipol" data-v="" aria-pressed="${!G.f}">Todos</button>${ts.map(k => `<button class="ficha" data-act="tipol" data-v="${k}" aria-pressed="${G.f === k}"><i class="cor t-${k}"></i>${TLOC[k]}</button>`).join('')}` : ''}</div>
 <div class="lugares">${l.map(p => {
      const d = dist(p);
      return `<article class="lugar"><a href="#l-${esc(p.id)}"><span class="cor t-${tl(p)}">${ic('local')}</span><span><h2>${esc(p.nome)}</h2><span class="sub">${esc(p.zona || TLOC[tl(p)])}</span><span class="sub">${d === null ? '' : `<b>${p.aprox ? 'Cerca de ' : ''}${Mapa.km(d)}</b>. `}${p.quando ? esc(p.quando) : 'Horário por confirmar'}</span></span>${ic('seta')}</a>${podeL(p) ? `<button class="ico" data-act="editalocal" data-v="${esc(p.id)}" aria-label="Editar ${esc(p.nome)}">${ic('lapis')}</button>` : ''}</article>`;
    }).join('') || '<p class="sub">Nenhum local deste tipo.</p>'}</div>
 <p class="credito" style="margin-top:14px">${G.eu ? 'As distâncias são em linha reta. A tua posição fica só neste telefone e não é guardada. ' : ''}Confirma sempre a hora com o treinador antes de saíres de casa.</p>`;
  }
  function vLocal(p) {
    const v = (p.videos || []).map(i => NOSSOS.find(n => n[0] === i)).filter(Boolean),
      d = dist(p),
      f = [['Tipo', TLOC[tl(p)]], ['Dias e horas', p.quando || 'Por confirmar'], ['Piso', p.piso], ['Linhas de cones', p.linhas], ['Distância', d === null ? '' : (p.aprox ? 'Cerca de ' : '') + Mapa.km(d)]].filter(x => x[1]);
    return cab('Local') + (Mapa.certo(p) ? '<div class="mapa-l p" id="mapap"></div>' : '') + `<div style="padding-top:18px"><h1 tabindex="-1">${esc(p.nome)}</h1>${p.zona ? `<p class="sub">${esc(p.zona)}</p>` : ''}</div>
 <dl class="factos">${f.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>${p.nota ? `<p class="cx" style="margin-top:12px">${esc(p.nota)}</p>` : ''}
 ${p.aprox ? `<p class="credito">A posição no mapa é aproximada.${podeL(p) ? ' Toca em Editar para a acertares.' : ''}</p>` : Mapa.certo(p) ? '' : '<p class="credito">Este local ainda não está marcado no mapa.</p>'}
 <div class="acoes"><a class="btn go" style="flex:1 1 150px" href="${esc(mapa(p))}" target="_blank" rel="noopener">Como chegar</a><button class="btn" style="flex:1 1 150px" data-act="partilhal" data-v="${esc(p.id)}">${ic('link')}Partilhar</button>${podeL(p) ? `<button class="btn" style="flex:1 1 150px" data-act="editalocal" data-v="${esc(p.id)}">${ic('lapis')}Editar</button>` : ''}</div>
 ${v.length ? `<section class="sec"><h2 style="margin-bottom:12px">Filmado aqui</h2><div class="g-cartao">${v.map(nosso).join('')}</div></section>` : ''}`;
  }
  function abreMapas() {
    const a = $('#mapal'),
      b = $('#mapap');
    if (a) {
      var _G$v;
      const l = locais().filter(p => Mapa.certo(p) && (!G.f || tl(p) === G.f));
      (_G$v = G.v) !== null && _G$v !== void 0 ? _G$v : G.v = Mapa.cabe(l, a.clientWidth, a.clientHeight);
      Mapa.abre(a, G.v, {
        pinos: l.map(pontoDe),
        eu: G.eu
      });
    }
    if (b) {
      const p = locais().find(l => 'l-' + l.id === rota());
      Mapa.abre(b, {
        lat: p.lat,
        lng: p.lng,
        z: p.aprox ? 13 : 16
      }, {
        pinos: [{
          ...pontoDe(p),
          href: ''
        }],
        eu: G.eu
      });
    }
  }
  const mira = () => {
      const e = $('#mapaf');
      if (e) Mapa.abre(e, LF.v, {
        muda() {
          LF.tem = true;
          marca();
        }
      });
    },
    marca = () => {
      const e = $('#lpos');
      if (e) e.textContent = LF.tem ? 'Posição marcada.' : 'Ainda sem posição. Arrasta o mapa até o local ficar na mira.';
    };
  const cones = (l, m) => `<div class="cones" aria-hidden="true">${l.map(x => `<i class="${U.ap[x.id] ? 'ja' : x === m ? 'vez' : ''}"></i>`).join('')}</div>`;
  function proxima(m, l, n) {
    var _m$tx;
    const a = ((_m$tx = m.tx) === null || _m$tx === void 0 ? void 0 : _m$tx.antes) && pega(m.tx.antes),
      i = l.indexOf(m),
      d = l.slice(i + 1).filter(x => !U.ap[x.id]).slice(0, 2);
    return `<section class="sec"><h2>A tua próxima manobra</h2><article class="prox">${tela(m.v[0][1], m.nome)}${comandos}<div class="corpo"><div class="titulo"><span class="ordem">${i + 1}</span><div><h3>${esc(m.nome)}</h3><p class="sub">${NIVEIS[n]}, manobra ${i + 1} de ${l.length}</p></div></div><p class="texto">${esc(diz(m))}</p>${a ? `<p class="sub">${U.ap[a.id] ? 'Já tens a base' : 'Ajuda saber antes'}: <a href="#m-${a.id}">${esc(a.nome)}</a></p>` : ''}<div class="acoes"><a class="btn go" href="#m-${m.id}">Aprender</a><button class="btn" data-act="visto" data-v="${m.id}">${ic('certo')}Já consigo</button></div></div></article>
 ${d.length ? `<h3 style="margin:18px 0 2px">Depois desta</h3><ol class="passos" style="margin:0">${d.map(x => `<li><span class="num">${l.indexOf(x) + 1}</span><a href="#m-${x.id}">${foto(x.v[0][1], 0)}<span><b>${esc(x.nome)}</b><small>${esc(diz(x))}</small></span></a></li>`).join('')}</ol><a class="btn cheio" style="margin-top:12px" href="#lista">Ver a lista completa</a>` : ''}</section>`;
  }
  const escolheProva = () => `<nav class="provas" aria-label="Escolhe a prova">${PROVAS.map(p => `<a href="#prova-${p.k}" aria-label="${p.t}">${ic('p' + p.k)}<span>${p.n}</span></a>`).join('')}</nav>`;
  function vRegras(k) {
    const p = PROVAS.find(x => x.k === k) || prova();
    if (!p.f) return Treino.regras();
    return cab(p.k === 'base' ? 'Conselhos' : 'Regimento') + `<div style="padding-top:20px"><h1 tabindex="-1">${p.rg}</h1><p class="sub">${p.k === 'base' ? 'Lê antes da primeira aula.' : 'O que conta e o que tira pontos.'}</p></div><dl class="regras cx" style="margin-top:18px">${p.fa.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${p.k === 'base' ? '' : '<p class="credito" style="margin-top:18px">Resumo do livro de regras de Inline Freestyle da World Skate, edição de 2027. Antes de uma prova, confirma com a organização.</p>'}
 ${p.v.length ? `<section class="sec"><h2 style="margin-bottom:12px">Vê a prova</h2><div class="corre">${p.v.map(([i, t, c], k) => `<button class="trq" style="text-align:left" data-act="verprova" data-v="${p.k}|${k}">${foto(i)}<span class="nome" style="font-size:19px">${t}</span><span class="diz">${c}</span></button>`).join('')}</div></section>` : ''}`;
  }
  const CORES = [['claro', 'Claro', 'A principal'], ['escuro', 'Escuro', ''], ['noite', 'Noite', 'Com foto']],
    cor = () => document.documentElement.dataset.cor || 'claro';
  const vDefinicoes = () => cab('Definições') + `<div style="padding-top:20px"><h1 tabindex="-1">Definições</h1></div><section class="sec" style="margin-top:20px"><h2 id="tcor">Cor da app</h2><div class="cores" role="radiogroup" aria-labelledby="tcor">${CORES.map(([k, n, x]) => `<button role="radio" data-act="cor" data-v="${k}" aria-checked="${k === cor()}"><span class="am" data-cor="${k}" aria-hidden="true"><span class="a"></span><span class="m"><i></i><i></i></span><span class="f"></span></span><b>${n}</b><small>${x}</small></button>`).join('')}</div></section>${Extras.definicoes()}`;
  const projeto = () => {
    var _eueu, _conta3;
    return (Loja.naNuvem ? ((_eueu = eueu()) === null || _eueu === void 0 ? void 0 : _eueu.clube) || Nuvem.projeto : (_conta3 = conta()) === null || _conta3 === void 0 ? void 0 : _conta3.clube) || '';
  };
  const bProjeto = () => {
    const p = projeto();
    return p ? `<a class="btn vidro projeto" href="#meu-clube">${esc(p)}</a>` : Loja.naNuvem && Loja.dono && eueu() && 'clube' in eueu() ? '<button class="btn vidro projeto" data-act="eclube">Pôr o clube ou escola</button>' : '';
  };
  const atalhos = () => `<nav class="topicos" aria-label="Atalhos">${Loja.dono ? '' : bProjeto()}${[...(Clube.tem() && !Loja.dono ? [['mensalidades', Clube.nomeP()]] : []), Loja.dono ? ['t-turma', 'Área de treinador'] : ['aulas', 'Aulas e cursos'], ['treino', 'Treino'], ['lista', 'Lista obrigatória'], ['procurar', 'Todos os vídeos'], ['regimento', 'Regimento de Inline Freestyle'], ['sobre', 'Sobre a app']].map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}</nav>`;
  const diaDe = q => /^\d{4}-\d\d-\d\d$/.test(q) ? q : hoje(new Date(q)),
    quandoF = q => {
      const d = diaDe(q),
        o = new Date();
      if (d === hoje()) return 'Hoje';
      o.setDate(o.getDate() - 1);
      if (d === hoje(o)) return 'Ontem';
      const x = new Date(d + 'T12:00');
      return x.toLocaleDateString('pt-PT', {
        day: 'numeric',
        month: 'long',
        ...(x.getFullYear() === new Date().getFullYear() ? {} : {
          year: 'numeric'
        })
      });
    };
  const linhaI = e => `<a class="au" href="#${e.h}">${ic(e.i)}<span><b>${esc(e.t)}</b><small>${esc(e.x)}</small></span>${ic('seta')}</a>`;
  function trazNovo() {
    const eu = Loja.uid,
      l = [],
      c = Loja.cor || {},
      a = Object.values(Loja.aulas).filter(a => a.dia >= hoje()).sort((a, b) => (a.dia + a.h).localeCompare(b.dia + b.h))[0],
      mes = new Date(Date.now() - 30 * 864e5).toISOString();
    for (const e of Loja.meus) if (c[e.id]) l.push({
      q: c[e.id].em || e.q || '',
      i: 'meta',
      t: `O treinador corrigiu ${POR[e.m] ? 'o teu vídeo de ' + POR[e.m].nome : 'o teu vídeo'}`,
      x: 'Vê o que ele disse',
      h: 'enviar'
    });
    for (const p of Social.recentes()) if (p.u !== eu) l.push({
      q: p.q,
      i: 'social',
      t: `${Social.nomeDe(p.u)} ${p.t === 'duvida' ? 'tem uma dúvida' : 'partilhou um treino'}`,
      x: quandoF(p.q) + (p.x ? '. ' + (p.x.length > 70 ? p.x.slice(0, 67).trimEnd() + '...' : p.x) : ''),
      h: 'social'
    });
    {
      const a = Loja.naNuvem && Nuvem.aval,
        h = a && Array.isArray(a.hist) ? a.hist.at(-1) : null;
      if (h && POR[h.m]) l.push({
        q: h.q,
        i: 'certo',
        t: 'O treinador avaliou o teu treino',
        x: `${quandoF(h.q)}. ${POR[h.m].nome}`,
        h: 'avaliacoes'
      });
    }
    const o = l.filter(e => e.q >= mes).sort((x, y) => x.q < y.q ? 1 : -1);
    if (a) o.unshift({
      i: 'agenda',
      t: 'Próxima aula: ' + a.t,
      x: `${new Date(a.dia + 'T12:00').toLocaleDateString('pt-PT', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
      })}, ${a.h}`,
      h: Loja.dono ? 't-aulas' : 'aulas'
    });
    return o.slice(0, 4);
  }
  function historico() {
    const l = [],
      por = {},
      cheios = new Set(),
      data = q => typeof q === 'string' && !isNaN(new Date(q));
    for (const t of U.treinos || []) if (data(t.q)) {
      const n = t.l.reduce((a, e) => a + e.n, 0),
        k = [...new Set(t.l.map(e => {
          var _POR$e$m;
          return (_POR$e$m = POR[e.m]) === null || _POR$e$m === void 0 ? void 0 : _POR$e$m.nome;
        }).filter(Boolean))];
      cheios.add(diaDe(t.q));
      l.push({
        q: t.q,
        i: 'rel',
        t: `Treino de ${n} passage${n === 1 ? 'm' : 'ns'}`,
        x: k.slice(0, 3).join(', ') + (k.length > 3 ? ` e mais ${k.length - 3}` : ''),
        h: 'treino'
      });
    }
    for (const [i, q] of Object.entries(U.ap)) {
      var _diaDe, _por$_diaDe;
      if (POR[i] && data(q)) ((_por$_diaDe = por[_diaDe = diaDe(q)]) !== null && _por$_diaDe !== void 0 ? _por$_diaDe : por[_diaDe] = []).push([q, POR[i]]);
    }
    for (const d in por) {
      const m = por[d].sort((a, b) => a[0] < b[0] ? 1 : -1);
      cheios.add(d);
      l.push({
        q: m[0][0],
        i: 'certo',
        t: m.length > 1 ? `Aprendeste ${m.length} manobras` : `Aprendeste ${m[0][1].nome}`,
        x: m.length > 1 ? m.slice(0, 3).map(x => x[1].nome).join(', ') + (m.length > 3 ? ` e mais ${m.length - 3}` : '') : provaDe(m[0][1]).t,
        h: m.length > 1 ? 'progresso' : 'm-' + m[0][1].id
      });
    }
    for (const d of U.dias) if (!cheios.has(d) && data(d)) l.push({
      q: d,
      i: 'estrela',
      t: 'Foste patinar',
      x: '',
      h: 'progresso'
    });
    for (const e of Loja.meus) {
      var _Loja$cor;
      if (data(e.q)) l.push({
        q: e.q,
        i: 'clipe',
        t: `Enviaste um vídeo${POR[e.m] ? ' de ' + POR[e.m].nome : ''}`,
        x: (_Loja$cor = Loja.cor) !== null && _Loja$cor !== void 0 && _Loja$cor[e.id] ? 'Já tem correção' : '',
        h: 'enviar'
      });
    }
    if (Loja.dono) for (const e of Loja.todos()) {
      var _POR$e$m2;
      const c = Loja.corDe(e);
      if (data(c === null || c === void 0 ? void 0 : c.em)) l.push({
        q: c.em,
        i: 'meta',
        t: `Corrigiste ${((_POR$e$m2 = POR[e.m]) === null || _POR$e$m2 === void 0 ? void 0 : _POR$e$m2.nome) || 'um vídeo'}`,
        x: e.nome || '',
        h: 't-corrigir'
      });
    }
    return l.sort((a, b) => a.q < b.q ? 1 : -1).map(e => ({
      ...e,
      x: quandoF(e.q) + (e.x ? '. ' + e.x : '')
    }));
  }
  function treinadas() {
    const g = new Map();
    const junta = (i, q) => {
      const m = POR[i];
      if (!m) return;
      const p = provaDe(m),
        e = g.get(p) || {
          p,
          q: ''
        };
      if (q > e.q) e.q = q;
      g.set(p, e);
    };
    for (const i in U.ap) junta(i, U.ap[i] || '');
    for (const i in U.et || {}) if (U.et[i] > 0) junta(i, '');
    for (const t of U.treinos || []) for (const e of t.l) if (e.n) junta(e.m, t.q);
    return [...g.values()].sort((a, b) => a.q < b.q ? 1 : -1).map(e => {
      const o = obrig(e.p);
      return {
        ...e,
        n: o.length,
        f: o.filter(m => U.ap[m.id]).length
      };
    });
  }
  const blocoI = (t, l, vazio, mais = '') => `<section class="aut ini"><div class="entre"><h2>${t}</h2>${mais}</div>${l || `<p class="sub">${vazio}</p>`}</section>`;
  function vInicio() {
    var _eueu2;
    const tr = Loja.dono,
      at = Object.keys(Loja.atletas).length,
      pc = tr ? Loja.porCorrigir().length : 0,
      hi = historico(),
      pt = treinadas();
    return `<header class="topo"><a href="#inicio" class="marca"><img src="img/icone.png" width="40" height="40" alt=""><b>Turma Skating ASS</b></a>${Avisos.sino()}${Pro.botao()}<a class="ico" href="#procurar" aria-label="Procurar">${ic('lupa')}</a><a class="ico" href="#perfil" aria-label="${U.nome ? 'Perfil de ' + esc(U.nome) : 'Entrar ou criar conta'}">${avatar(U.nome, '', minhaFoto())}</a></header>
 <div class="painel"><h1 tabindex="-1">${saud()}${U.nome ? ', ' + esc(U.nome.split(' ')[0]) : ''}</h1>${tr ? `<p>${at ? `${at} atleta${lig(at)} na turma. ${pc ? `${pc} vídeo${lig(pc)} à espera de correção.` : 'Nenhum vídeo por corrigir.'}` : 'Começa por registar os teus atletas.'}</p><div class="menus"><div class="par">${at ? '' : '<a class="btn claro" href="#turma">Registar atletas</a>'}<a class="btn vidro" href="#t-turma">Aulas</a>${bProjeto()}${Clube.tem() ? `<a class="btn vidro" href="#mensalidades">${Clube.nomeP()}</a>` : ''}${pc ? '<a class="btn vidro" href="#t-corrigir">Corrigir vídeos</a>' : ''}</div>` : conta() || Loja.modo !== 'local' ? '' : '<div class="acoes"><a class="btn claro" href="#conta">Criar conta</a></div>'}${atalhos()}</div>${tr ? '</div>' : ''}${Extras.faixa()}${Loja.espera ? Loja.naNuvem && ((_eueu2 = eueu()) === null || _eueu2 === void 0 ? void 0 : _eueu2.pede) === 'treinador' ? ESPERAT : ESPERA : ''}${faltaC() ? '<button class="nota-l espera" data-act="meusdados">Faltam dados na tua conta. Toca para completar.</button>' : ''}${Loja.naNuvem && Loja.admin && esperam() ? `<a class="nota-l espera" href="#membros">${esperam() === 1 ? 'Uma pessoa está' : esperam() + ' pessoas estão'} à espera de entrar na turma</a>` : ''}${Regras.novas() ? `<a class="nota-l espera" href="#denuncias">${Regras.novas() === 1 ? 'Tens uma denúncia' : `Tens ${Regras.novas()} denúncias`} por ver</a>` : ''}${Clube.faixa()}
 ${escolheProva()}
 ${Clube.patros()}
 ${Social.faixa()}
 ${cartaoCriador()}
 ${blocoI('Novidades', trazNovo().map(linhaI).join(''), Loja.espera ? 'Quando fores aceite na turma, as novidades aparecem aqui.' : 'Nada de novo na turma. As aulas, as correções e as publicações aparecem aqui.')}
 ${blocoI('O teu histórico', hi.slice(0, 4).map(linhaI).join(''), 'O que treinares e aprenderes fica aqui registado.', hi.length > 4 ? '<a class="link" href="#historico">Ver tudo</a>' : '')}
 ${blocoI('Provas treinadas', pt.map(e => `<a class="au" href="#prova-${e.p.k}">${ic('p' + e.p.k)}<span><b>${e.p.t}</b><small>${e.q ? quandoF(e.q) + '. ' : ''}${e.f} de ${e.n} obrigatórias</small><span class="barrap"><i style="width:${e.n ? e.f / e.n * 100 : 0}%"></i></span></span>${ic('seta')}</a>`).join(''), 'Ainda não treinaste nenhuma. Escolhe uma prova em cima.')}
 <section class="sec"><div class="entre" style="margin-bottom:12px"><h2>Feito em Angola</h2><a class="btn" href="#nossos">Ver todos</a></div><div class="corre">${['GPcjmIswf1k', 'DBaR2veQiTs', 'BMLs5rF32nE', '_IACs3iAX_s', 'Jz2E466WaUM', 'nwqv6RJElLs'].map(i => nosso(NOSSOS.find(v => v[0] === i))).join('')}</div></section>
 <section class="sec">${redesASS()}</section>
 ${tr ? '' : `<section class="sec cx"><div class="entre"><div><h2>Patinaste hoje?</h2><p class="sub">${seguidas() > 1 ? `Já vais em ${seguidas()} semanas seguidas.` : 'Fica no teu registo.'}</p></div>${U.dias.includes(hoje()) ? '<span class="tag feito" style="font-weight:700">Registado</span>' : '<button class="btn go" data-act="patinei">Sim</button>'}</div></section>`}`;
  }
  const vHistorico = () => {
    const l = historico();
    return cab('Histórico') + `<div style="padding-top:20px"><h1 tabindex="-1">O teu histórico</h1></div>${l.length ? `<section class="aut ini">${l.slice(0, 100).map(linhaI).join('')}</section>` : '<p class="sub" style="margin-top:8px">O que treinares e aprenderes fica aqui registado.</p>'}`;
  };
  function vProva() {
    const P = prova(),
      C = catsDe(P),
      B = manobrasDe(P),
      n = meuNivel(P),
      l = lista(n, P),
      f = l.filter(m => U.ap[m.id]).length,
      m = seguintes(P)[0];
    return cab('Prova') + `<div class="painel dp"><h1 tabindex="-1">${P.t}</h1><div class="entre" style="margin-top:8px"><b>${NIVEIS[n]}</b><span>${f} de ${l.length} obrigatórias</span></div>${cones(l, m)}<nav class="topicos" aria-label="Desta prova">${[['lista', 'Lista obrigatória'], ['treino', 'Treino'], ['regras', P.rg || 'Regimento de slalom clássico']].map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}</nav></div>
 ${m ? proxima(m, l, n) : ''}
 ${Pro.sugere(P)}
 <section class="sec"><h2>Todas as manobras</h2><p class="sub">${B.length}, todas com vídeo.</p><div class="grupos">${C.map(([f, t,, p]) => `<a href="#c-${f}">${foto((pega(p) || MN.find(m => m.fam === f)).v[0][1], 0)}<b>${t}</b><small>${MN.filter(m => m.fam === f).length} manobras</small></a>`).join('')}${P.mais ? [P.pre, P.mais].filter(Boolean).map(x => `<a href="#procurar" data-act="maisprova" data-v="${x === P.pre ? 'pre' : 'mais'}">${foto(x[4], 0)}<b>${x[0]}</b><small>${x[1]}</small></a>`).join('') : `<a href="#procurar" data-act="combos">${foto(COMBO, 0)}<b>Combos</b><small>Sequências em vídeo</small></a>`}</div></section>`;
  }
  let LV = {
    n: null,
    ed: false,
    q: ''
  };
  function vLista() {
    var _LV$n;
    const P = prova(),
      n = (_LV$n = LV.n) !== null && _LV$n !== void 0 ? _LV$n : meuNivel(P),
      l = lista(n, P),
      f = l.filter(m => U.ap[m.id]).length,
      tr = Loja.dono,
      ed = tr && LV.ed,
      prox = l.find(m => !U.ap[m.id]);
    return cab('Lista obrigatória') + `<div style="padding-top:20px"><h1 tabindex="-1">Lista obrigatória</h1><p class="sub">${P.f ? `<b>${P.t}.</b> ` : ''}Aprende por esta ordem, da mais fácil para a mais difícil.</p></div>
 <div class="segm" role="group" aria-label="Nível">${NIVEIS.map((t, i) => {
      const a = lista(i, P);
      return `<button data-act="nivel" data-v="${i}" aria-pressed="${i === n}">${t}<small>${tr ? `${a.length} manobra${lig(a.length)}` : `${a.filter(m => U.ap[m.id]).length} de ${a.length}`}</small></button>`;
    }).join('')}</div>
 ${tr ? `<div class="acoes" style="margin-bottom:8px"><button class="btn go" data-act="junta" data-v="${n}">${ic('mais')}Juntar manobras</button><button class="btn" data-act="editalista">${ed ? 'Concluir' : 'Editar lista'}</button></div><p class="sub">${ed ? 'Muda a ordem com as setas ou tira com o X. Fica guardado logo.' : `Junta manobras a ${NIVEIS[n]}, muda a ordem ou tira as que não queres.`}</p>` : l.length && f === l.length ? `<div class="cx" style="margin-top:14px"><h3>${NIVEIS[n]} completo</h3><p>${n < 2 ? `Passa para ${NIVEIS[n + 1]}.` : 'Fizeste a lista toda.'}</p></div>` : ''}
 <ol class="passos">${l.map((m, i) => `<li class="${!tr && m === prox ? 'agora' : ''}"><span class="num">${i + 1}</span>${ed ? `<b>${esc(m.nome)}</b><span class="mexe"><button class="ico" data-act="move" data-v="${i}|-1" aria-label="Subir ${esc(m.nome)}"${i ? '' : ' disabled'}>${ic('cima')}</button><button class="ico" data-act="move" data-v="${i}|1" aria-label="Descer ${esc(m.nome)}"${i < l.length - 1 ? '' : ' disabled'}>${ic('baixo')}</button><button class="ico" data-act="tiralista" data-v="${i}" aria-label="Tirar ${esc(m.nome)}">${ic('x')}</button></span>` : `<a href="#m-${m.id}">${foto(m.v[0][1], 0)}<span><b>${esc(m.nome)}</b><small>${esc(diz(m))}</small></span></a>${tr ? '' : `<button class="ico visto" data-act="visto" data-v="${m.id}" aria-pressed="${!!U.ap[m.id]}" aria-label="Já consigo ${esc(m.nome)}">${ic('certo')}</button>`}`}</li>`).join('')}</ol>
 ${l.length ? `<p class="credito">${P.cr || 'Níveis segundo a tabela de dificuldade da World Skate de 2022: E é Iniciação, D é Intermédio, C, B e A são Avançado.'}</p>` : '<p class="sub">Este nível ainda não tem manobras.</p>'}
 ${ed && Loja.plano[chaveL(P)] ? '<button class="link" data-act="repoelista" style="margin-top:12px">Voltar à lista de partida</button>' : ''}`;
  }
  let J = {
    n: 0,
    q: '',
    v: 's',
    s: new Set()
  };
  const ondeEsta = m => [0, 1, 2].find(i => lista(i, prova()).includes(m)),
    sugeridas = n => manobrasDe().filter(m => m.nv === n && ondeEsta(m) === undefined);
  function jLista() {
    const q = norm(J.q.trim());
    return q ? manobrasDe().filter(m => norm(m.nome).includes(q)) : J.v === 's' ? sugeridas(J.n) : J.v === 't' ? manobrasDe() : MN.filter(m => m.fam === +J.v);
  }
  function jLinhas() {
    const l = jLista(),
      livres = l.filter(m => ondeEsta(m) !== J.n),
      t = livres.length && livres.every(m => J.s.has(m.id));
    return `<div class="entre" style="min-height:48px"><span class="sub">${l.length} manobra${lig(l.length)}</span>${livres.length > 1 && (J.v === 's' || J.q) ? `<button class="link" data-act="jtodas">${t ? 'Desmarcar estas' : 'Marcar estas ' + livres.length}</button>` : ''}</div>` + (l.map(m => {
      const o = ondeEsta(m);
      return `<label class="jl"><input type="checkbox" data-jm="${m.id}"${o === J.n ? ' checked disabled' : J.s.has(m.id) ? ' checked' : ''}><span><b>${esc(m.nome)}</b>${o === J.n ? '<small>Já está neste nível</small>' : o !== undefined ? `<small>Está em ${NIVEIS[o]} e passa para aqui</small>` : ''}</span></label>`;
    }).join('') || `<p class="sub" style="padding:10px 0 18px">${J.q ? 'Não há nenhuma manobra com esse nome.' : 'As sugeridas já estão todas na lista. Escolhe outro grupo em cima.'}</p>`);
  }
  const jConta = () => {
    const c = J.s.size,
      b = $('#jb');
    b.disabled = !c;
    b.textContent = c ? `Juntar ${c} a ${NIVEIS[J.n]}` : 'Marca as que queres juntar';
  };
  function jFolha() {
    folha(topoF('Juntar manobras') + `<div class="segm" role="group" aria-label="Juntar a que nível">${NIVEIS.map((t, i) => `<button data-act="jnivel" data-v="${i}" aria-pressed="${i === J.n}">${t}</button>`).join('')}</div><div class="form" style="margin-top:12px"><input id="jq" type="search" aria-label="Procurar manobra" placeholder="Procurar pelo nome" autocomplete="off" value="${esc(J.q)}"><select id="jv" aria-label="Que manobras mostrar">${[['s', `Sugeridas para ${NIVEIS[J.n]} (${sugeridas(J.n).length})`], ['t', `Todas (${manobrasDe().length})`], ...catsDe().map(([f, t]) => [f, t])].map(([k, t]) => `<option value="${k}"${String(k) === J.v ? ' selected' : ''}>${t}</option>`).join('')}</select></div><div id="jl">${jLinhas()}</div><div class="jp"><button class="btn go cheio" id="jb" data-act="jgrava"></button></div>`);
    jConta();
  }
  document.addEventListener('input', e => {
    if (e.target.id === 'jq') {
      J.q = e.target.value;
      $('#jl').innerHTML = jLinhas();
    }
  });
  document.addEventListener('change', e => {
    var _t$dataset;
    const t = e.target;
    if (t.id === 'jv') {
      J.v = t.value;
      J.q = $('#jq').value = '';
      $('#jl').innerHTML = jLinhas();
    } else if ((_t$dataset = t.dataset) !== null && _t$dataset !== void 0 && _t$dataset.jm) {
      J.s[t.checked ? 'add' : 'delete'](t.dataset.jm);
      jConta();
    }
  });
  async function gravaLista(f, x) {
    const P = prova(),
      p = {
        n0: lista(0, P).map(m => m.id),
        n1: lista(1, P).map(m => m.id),
        n2: lista(2, P).map(m => m.id)
      };
    f(p);
    try {
      await Loja.poe('plano', chaveL(P), p);
      manter();
      if (x) aviso(x);
      return true;
    } catch {
      aviso('Não ficou guardado. Tenta de novo.');
    }
  }
  let NC = {
    novo: false,
    tipo: 'atleta'
  };
  function vConta() {
    if (Loja.fora) return vEntrada();
    const nuvem = Loja.modo !== 'local';
    if (!NC.novo && CT.l.length && !nuvem) return `<div class="entrada"><img src="img/icone.png" width="84" height="84" alt=""><h1 tabindex="-1">Quem está a usar?</h1><ul class="contas">${CT.l.map(c => `<li><button data-act="entra" data-v="${c.id}">${avatar(c.nome, '', Social.foto(c.id))}<span><b>${esc(c.nome)}</b><small>${c.tipo === 'treinador' ? 'Treinador' : 'Atleta'}${c.clube ? ', ' + esc(c.clube) : ''}</small></span>${ic('seta')}</button></li>`).join('')}</ul><button class="btn cheio" data-act="novaconta">${ic('mais')}Criar outra conta</button></div>`;
    return `<div class="entrada"><img src="img/icone.png" width="84" height="84" alt=""><h1 tabindex="-1">Criar conta</h1><p class="sub">Para a app saber em que manobra vais.</p>
 <form class="form" data-form="conta" style="width:100%;text-align:left;margin-top:8px"><div><label for="kn">Nome e apelido</label><input id="kn" maxlength="50" autocomplete="name" value="${esc(CT.l.length ? '' : U.nome)}"></div>
 ${nuvem ? '' : `<fieldset><legend>Sou</legend><div class="segm"><button type="button" data-act="tipo" data-v="atleta" aria-pressed="${NC.tipo === 'atleta'}">Atleta</button><button type="button" data-act="tipo" data-v="treinador" aria-pressed="${NC.tipo === 'treinador'}">Treinador</button></div></fieldset><div><label for="kc">Clube ou escola (opcional)</label><input id="kc" maxlength="50" autocomplete="organization"></div>`}
 <p class="err" id="kerr" role="alert"></p><button class="btn go">Criar conta</button>${CT.l.length ? '<button type="button" class="btn" data-act="cancelaconta">Voltar às contas</button>' : '<a class="btn" href="#inicio">Ver a app sem conta</a>'}</form>
 <p class="credito">${nuvem ? 'O teu nome aparece ao treinador quando envias um vídeo.' : 'A conta fica guardada só neste telefone e não tem palavra-passe. Podes criar várias, uma por pessoa.'}</p></div>`;
  }
  const ESPERAT = '<p class="nota-l espera">A tua conta está à espera que o administrador confirme que és treinador. Já podes ver as manobras e marcar o teu progresso.</p>',
    ESPERA = '<p class="nota-l espera">A tua conta está fora da turma. Fala com o administrador. Podes continuar a ver as manobras e a marcar o teu progresso.</p>';
  const PASSE = (id, t, auto) => `<div><label for="${id}">${t}</label><div class="passe"><input id="${id}" type="password" maxlength="72" autocomplete="${auto}" autocapitalize="none" spellcheck="false"><button type="button" class="btn" data-act="vepasse" data-v="${id}" aria-pressed="false">Ver</button></div></div>`;
  const pais = c => PAISES.find(p => p[0] === c),
    PAISo = c => `<div><label for="kpais">País</label><select id="kpais" autocomplete="country">${PAISES.map((p, i) => `${i === 8 ? '<option disabled>──────────</option>' : ''}<option value="${p[0]}"${p[0] === c ? ' selected' : ''}>${esc(p[1])}</option>`).join('')}</select></div>`,
    exemplo = p => p[4] ? `Por exemplo, ${p[4]}` : '';
  const TELEFONE = (c = 'AO', t = '') => {
    const p = pais(c) || PAISES[0],
      n = t.startsWith('+' + p[2]) ? t.slice(p[2].length + 1) : '';
    return `${PAISo(p[0])}<div><label for="ktel">Telefone</label><div class="tel"><span id="kind">+${p[2]}</span><input id="ktel" type="tel" inputmode="tel" maxlength="24" autocomplete="tel-national" aria-describedby="kind ktx" value="${n}"></div><p class="sub" id="ktx">${esc(exemplo(p))}</p></div>`;
  };
  const MAIL = (e = '') => `<div><label for="kmail">Email</label><input id="kmail" type="email" inputmode="email" maxlength="254" autocomplete="email" autocapitalize="none" spellcheck="false" value="${esc(e)}"></div>`;
  const CONTACTOS = (c, t, e = '') => TELEFONE(c, t) + MAIL(e);
  document.addEventListener('change', e => {
    if (e.target.id !== 'kpais') return;
    const p = pais(e.target.value);
    $('#kind').textContent = '+' + p[2];
    $('#ktx').textContent = exemplo(p);
  });
  function lêTel(p, x) {
    let n = x.replace(/[^\d+]/g, '');
    const ok = p[3].split(',').map(Number);
    if (n.startsWith('00')) n = '+' + n.slice(2);
    if (n.startsWith('+')) {
      if (!n.startsWith('+' + p[2])) return {
        erro: `Esse indicativo não é de ${p[1]}. Muda o país ou o número.`
      };
      n = n.slice(p[2].length + 1);
    }
    n = n.replace(/\+/g, '');
    if (!ok.includes(n.length) && n.startsWith(p[2]) && ok.includes(n.length - p[2].length)) n = n.slice(p[2].length);
    if (!ok.includes(n.length) && /^0/.test(n) && ok.includes(n.length - 1)) n = n.slice(1);
    if (!n) return {
      erro: 'Falta o teu número de telefone.'
    };
    if (!ok.includes(n.length)) return {
      erro: `Um número de ${p[1]} tem ${ok.length > 1 ? `entre ${Math.min(...ok)} e ${Math.max(...ok)}` : ok[0]} algarismos. O teu tem ${n.length}.`
    };
    return {
      tel: '+' + p[2] + n
    };
  }
  const temMail = x => /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(x),
    telV = t => {
      const p = PAISES.find(p => t.startsWith('+' + p[2])),
        n = p ? t.slice(p[2].length + 1) : '';
      return p ? `+${p[2]} ${n.replace(/(\d{3})(?=\d{3})/g, '$1 ')}` : t;
    };
  const LISTAo = (i, t, l, v) => `<label for="${i}">${t}</label><select id="${i}"><option value="">Escolhe</option>${[...l, ...(v && !l.includes(v) ? [v] : [])].map(x => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`;
  const PROV = (c, v = '') => c === 'AO' ? LISTAo('kprov', 'Província', PROVINCIAS, v) : `<label for="kprov">Província ou região (opcional)</label><input id="kprov" maxlength="60" autocomplete="address-level1" value="${esc(v)}">`;
  const DATURMA = (c, m = {}, at = true) => `<div id="kprovb">${PROV(c, m.provincia)}</div><div><label for="kclube">Clube ou escola (opcional)</label><input id="kclube" maxlength="60" autocomplete="organization" value="${esc(m.clube || '')}"><p class="sub">Aparece no Início. O do treinador também aparece aos seus atletas.</p></div><div id="kescb"${at ? '' : ' hidden'}>${LISTAo('kesc', 'Escalão', ESCALOES, m.escalao)}</div>`;
  function lêTurma(at) {
    const p = $('#kprov').value.trim(),
      e = at ? $('#kesc').value : '';
    return $('#kpais').value === 'AO' && !p ? {
      erro: 'Escolhe a tua província.',
      i: '#kprov'
    } : at && !e ? {
      erro: 'Escolhe o teu escalão.',
      i: '#kesc'
    } : {
      provincia: p,
      clube: $('#kclube').value.trim().replace(/\s+/g, ' '),
      escalao: e
    };
  }
  document.addEventListener('change', e => {
    if (e.target.id === 'kpais' && $('#kprovb')) $('#kprovb').innerHTML = PROV(e.target.value);
  });
  function lêContactos() {
    const p = pais($('#kpais').value),
      t = lêTel(p, $('#ktel').value),
      email = $('#kmail').value.trim().toLowerCase();
    return t.erro ? {
      erro: t.erro,
      i: '#ktel'
    } : !email ? {
      erro: 'Falta o teu email.',
      i: '#kmail'
    } : !temMail(email) ? {
      erro: 'O email não está completo. É parecido com nome@gmail.com.',
      i: '#kmail'
    } : {
      pais: p[0],
      telefone: t.tel,
      email
    };
  }
  const fontes = () => {
    var _conta5, _u$treinos, _u$fav, _u$clipes;
    const l = CT.l.filter(c => {
        var _conta4;
        return !c.nuvem && !(((_conta4 = conta()) === null || _conta4 === void 0 ? void 0 : _conta4.trouxe) || []).includes(c.id);
      }),
      u = lê(CH, {});
    if (!CT.l.some(c => c.id === 'eu') && !(((_conta5 = conta()) === null || _conta5 === void 0 ? void 0 : _conta5.trouxe) || []).includes('eu') && (Object.keys(u.ap || {}).length || (_u$treinos = u.treinos) !== null && _u$treinos !== void 0 && _u$treinos.length || (_u$fav = u.fav) !== null && _u$fav !== void 0 && _u$fav.length || (_u$clipes = u.clipes) !== null && _u$clipes !== void 0 && _u$clipes.length)) l.push({
      id: 'eu',
      nome: u.nome || 'Sem conta',
      tipo: 'atleta'
    });
    return l;
  };
  const TOPOE = (t, x) => `<header class="topoe"><div class="mk"><img src="img/icone.png" width="44" height="44" alt=""><b>Turma Skating ASS</b></div><h1 tabindex="-1">${t}</h1><p>${x}</p></header>`;
  const CARTAO = (sou, nome, resto) => `<section class="cx bl"><div>${sou}</div><div class="idf"><div class="ffo"><span class="rot">Foto de meio corpo</span>${Treinador.fotoConta()}<p class="err" id="aterr" role="alert"></p></div><div class="fno"><label for="kn">Nome completo</label><input id="kn" maxlength="50" autocomplete="name" value="${esc(nome)}"></div></div>${resto}</section>`;
  const SOU = {
      atleta: ['Atleta', 'Aprendo e treino'],
      treinador: ['Treinador', 'Dou aulas']
    },
    SOUX = {
      atleta: 'Entras logo na turma.',
      treinador: 'O administrador confirma primeiro que és treinador.'
    };
  const escolheSou = () => `<div class="segm sou" role="group" aria-label="És atleta ou treinador?">${Object.entries(SOU).map(([k, [t, x]]) => `<button type="button" data-act="sou" data-v="${k}" aria-pressed="${NC.pede === k}">${ic(k === 'atleta' ? 'p' + PROVAS[0].k : 'apito')}<span>${t}<small>${x}</small></span></button>`).join('')}</div><p class="sub" id="soux" aria-live="polite">${SOUX[NC.pede] || ''}</p>`;
  const GOOGLE = () => Nuvem.google.tem || Nuvem.google.apple ? `<div class="comgoogle">${Nuvem.google.tem ? `<button type="button" class="btn" data-act="google"><svg class="goo" viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>Continuar com o Google</button>` : ''}${Nuvem.google.apple ? `<button type="button" class="btn maca" data-act="google" data-v="apple"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M16.37 12.78c-.03-2.6 2.12-3.85 2.22-3.91-1.21-1.77-3.09-2.01-3.76-2.04-1.6-.16-3.12.94-3.93.94-.81 0-2.06-.92-3.39-.89-1.74.03-3.35 1.01-4.25 2.57-1.81 3.14-.46 7.8 1.3 10.35.86 1.25 1.89 2.65 3.24 2.6 1.3-.05 1.79-.84 3.36-.84s2.01.84 3.39.81c1.4-.02 2.28-1.27 3.14-2.53.99-1.45 1.4-2.85 1.42-2.92-.03-.01-2.72-1.04-2.74-4.14zM13.79 5.14c.71-.87 1.2-2.07 1.06-3.27-1.03.04-2.27.68-3.01 1.55-.66.76-1.24 1.99-1.08 3.16 1.14.09 2.31-.58 3.03-1.44z"/></svg>Continuar com a Apple</button>` : ''}<p class="err" id="gerr" role="alert"></p><p class="ou"><span>ou com o teu email</span></p></div>` : '';
  const incompleta = () => {
    const m = Loja.naNuvem && eueu();
    return !!m && 'regras' in m && !m.regras && !m.telefone && !m.aceite;
  };
  function vCompleta() {
    const m = eueu(),
      g = CT.l.find(c => c.id === CT.ativa);
    return `<div class="entrada nova cria">${TOPOE('Falta pouco', `Entraste com ${esc(m.email || (g === null || g === void 0 ? void 0 : g.email) || '')}`)}
 <form class="form" data-form="completa" novalidate>${CARTAO(escolheSou(), m.nome || '', TELEFONE(m.pais || 'AO', '') + DATURMA(m.pais || 'AO', m, NC.pede !== 'treinador'))}
 <div class="bl acb">${Regras.caixa()}</div><p class="err" id="kerr" role="alert"></p><button class="btn go">Acabar a conta</button><button type="button" class="btn" data-act="trocaconta">Sair</button></form>
 <p class="credito">O nome e a foto aparecem a quem está na turma. O resto só o administrador vê. Se tens menos de 18 anos, pede primeiro a quem é responsável por ti.</p></div>`;
  }
  async function completar(f) {
    const n = $('#kn').value.trim().replace(/\s+/g, ' '),
      er = $('#kerr'),
      b = $('.go', f),
      falta = (x, i) => {
        var _c$closest;
        const c = $(i);
        c === null || c === void 0 || (_c$closest = c.closest('.bl>div,.bl')) === null || _c$closest === void 0 || _c$closest.append(er);
        er.textContent = x;
        c === null || c === void 0 || c.focus();
      };
    b.before(er);
    er.textContent = '';
    if (!NC.pede) return falta('Escolhe se és atleta ou treinador.', '.sou button');
    if (n.split(' ').length < 2) return falta('Escreve o nome completo, com o apelido.', '#kn');
    if (!Treinador.temFoto()) return falta('Falta a tua foto de meio corpo.', '#afoto');
    const p = pais($('#kpais').value),
      t = lêTel(p, $('#ktel').value);
    if (t.erro) return falta(t.erro, '#ktel');
    const kt = lêTurma(NC.pede === 'atleta');
    if (kt.erro) return falta(kt.erro, kt.i);
    if (!$('#kregras').checked) return falta('Para acabares a conta, aceita as regras e a privacidade.', '#kregras');
    b.disabled = true;
    b.textContent = 'A guardar';
    const id = CT.ativa;
    try {
      const foto = await Treinador.retrato(),
        mini = Treinador.miniatura();
      await Nuvem.completa({
        nome: n,
        pede: NC.pede,
        pais: p[0],
        telefone: t.tel,
        ...kt
      });
      if (CT.ativa !== id) return;
      if (foto) {
        await Loja.guardaK('ret-' + id, foto).catch(() => {});
        try {
          localStorage.setItem('turma-ass-ret-' + id, JSON.stringify(mini));
        } catch {}
      }
      U.nome = n;
      grava();
      conta().nome = n;
      guardaCT();
      NC = {
        novo: false,
        tipo: 'atleta'
      };
      mandaRetrato();
      if (rota() === 'inicio') render(true);else vai('inicio');
      Clube.comeca();
      if (fontes().length) A.trazer();else aviso(`Conta criada, ${n.split(' ')[0]}.`);
    } catch {
      b.disabled = false;
      b.textContent = 'Acabar a conta';
      er.textContent = 'Não ficou guardado. Vê a ligação à internet e tenta de novo.';
    }
  }
  async function instala(c, em, n) {
    const j = CT.l.find(x => x.id === c.id);
    if (j) Object.assign(j, {
      nome: c.nome || j.nome,
      email: em
    });else CT.l.push({
      id: c.id,
      nome: c.nome || n,
      email: em,
      tipo: 'atleta',
      nuvem: 1,
      q: hoje()
    });
    CT.ativa = c.id;
    guardaCT();
    abreConta();
    if (!U.nome) {
      U.nome = c.nome || n;
      grava();
    }
    NC = {
      novo: false,
      tipo: 'atleta'
    };
    LV = {
      n: null,
      ed: false,
      q: ''
    };
    await Nuvem.vê().catch(() => {});
    return CT.ativa === c.id;
  }
  async function voltaGoogle() {
    const p = new URLSearchParams(location.search),
      code = p.get('code'),
      er = p.get('error');
    if (!Loja.fora || !code && !er) return;
    history.replaceState(null, '', location.pathname + location.hash);
    const qm = Nuvem.google.nome;
    const mal = x => {
      if (!conta() && rota() !== 'conta') vai('conta');
      aviso(x);
    };
    if (er) return mal(er === 'access_denied' ? `Não entraste com ${qm}.` : `Não foi possível entrar com ${qm}. Tenta de novo.`);
    aviso(`A entrar com ${qm}`);
    try {
      const c = await Nuvem.google.volta(code);
      if (!(await instala(c, c.email, c.email.split('@')[0]))) return;
      const m = eueu();
      if (!c.nome && m !== null && m !== void 0 && m.nome) {
        U.nome = conta().nome = m.nome;
        grava();
        guardaCT();
      }
      if (rota() === 'inicio') render(true);else vai('inicio');
      if (incompleta()) return;
      aviso(`Olá, ${U.nome.split(' ')[0]}.`);
    } catch (x) {
      if (!(x !== null && x !== void 0 && x.velho)) mal(x !== null && x !== void 0 && x.rede ? 'Não há ligação à internet. Tenta de novo.' : `Não foi possível entrar com ${qm}. Tenta de novo.`);
    }
  }
  function vEntrada() {
    var _l$find;
    if (Nuvem.ligada && incompleta()) return vCompleta();
    const m = NC.m || (CT.l.some(c => c.nuvem) ? 'entra' : 'cria'),
      cria = m === 'cria',
      l = CT.l;
    const aba = (k, t) => m === k ? `<span aria-current="true">${t}</span>` : `<button type="button" data-act="modoconta" data-v="${k}">${t}</button>`;
    return `<div class="entrada nova${cria ? ' cria' : ''}">${TOPOE(cria ? 'Criar conta' : 'Entrar', cria ? 'Treina, regista o teu progresso e acompanha a turma.' : 'Bem-vindo de volta à turma.')}<div id="novav">${Extras.novidade()}</div>
 <div class="abas2">${aba('entra', 'Entrar')}${aba('cria', 'Criar conta')}</div>
 <form class="form" data-form="entrada" data-m="${m}" novalidate>${GOOGLE()}${cria ? CARTAO(escolheSou(), ((_l$find = l.find(c => !c.nuvem)) === null || _l$find === void 0 ? void 0 : _l$find.nome) || NC.nome || '', TELEFONE('AO', '') + DATURMA('AO', {}, NC.pede !== 'treinador') + MAIL(NC.email || '') + `<div>${PASSE('kp', 'Palavra-passe', 'new-password')}<p class="sub">Pelo menos oito letras ou números.</p></div>`) : `<section class="cx bl"><div><label for="ke">Email</label><input id="ke" type="email" inputmode="email" maxlength="254" autocomplete="username" autocapitalize="none" spellcheck="false" value="${esc(NC.email || '')}"></div>${PASSE('kp', 'Palavra-passe', 'current-password')}</section>`}
 ${cria ? `<div class="bl acb">${Regras.caixa()}</div>` : ''}<p class="err" id="kerr" role="alert"></p><button class="btn go">${cria ? 'Criar conta' : 'Entrar'}</button></form>
 <p class="credito">${cria ? 'O nome e a foto aparecem a quem está na turma. O resto só o administrador vê. Se tens menos de 18 anos, pede primeiro a quem é responsável por ti.' : 'Esqueceste a palavra-passe? Escreve para angolawordslalom@gmail.com com o email da tua conta.'}</p>${Extras.versao()}
 ${l.length ? `<section class="sec" style="width:100%;text-align:left"><h2>Neste telefone</h2><ul class="contas">${l.map(c => `<li><button data-act="entra" data-v="${c.id}">${avatar(c.nome, '', c.nuvem ? lê('turma-ass-ret-' + c.id, '') : Social.foto(c.id))}<span><b>${esc(c.nome)}</b><small>${c.nuvem ? 'Conta da turma' : 'Só neste telefone'}</small></span>${ic('seta')}</button></li>`).join('')}</ul></section>` : ''}</div>`;
  }
  async function entrar(f) {
    const cria = f.dataset.m === 'cria',
      n = cria ? $('#kn').value.trim().replace(/\s+/g, ' ') : $('#ke').value.trim(),
      p = $('#kp').value,
      er = $('#kerr'),
      b = $('.go', f),
      falta = (x, i) => {
        var _c$closest2;
        const c = $(i);
        c === null || c === void 0 || (_c$closest2 = c.closest('.bl>div,.bl')) === null || _c$closest2 === void 0 || _c$closest2.append(er);
        er.textContent = x;
        c === null || c === void 0 || c.focus();
      };
    b.before(er);
    er.textContent = '';
    if (cria && !NC.pede) return falta('Escolhe se és atleta ou treinador.', '.sou button');
    if (!n) return cria ? falta('Falta o teu nome completo.', '#kn') : falta('Falta o teu email.', '#ke');
    if (cria && n.split(' ').length < 2) return falta('Escreve o nome completo, com o apelido.', '#kn');
    if (cria && !Treinador.temFoto()) return falta('Falta a tua foto de meio corpo.', '#afoto');
    const k = cria ? lêContactos() : {},
      kt = cria ? lêTurma(NC.pede === 'atleta') : {};
    if (k.erro && k.i === '#ktel') return falta(k.erro, k.i);
    if (kt.erro) return falta(kt.erro, kt.i);
    if (k.erro) return falta(k.erro, k.i);
    Object.assign(k, kt);
    if (!p) return falta('Falta a palavra-passe.', '#kp');
    if (cria && p.length < 8) return falta('A palavra-passe precisa de oito letras ou números, ou mais.', '#kp');
    if (cria && !$('#kregras').checked) return falta('Para criares a conta, aceita as regras e a privacidade.', '#kregras');
    b.disabled = true;
    b.textContent = cria ? 'A criar a conta' : 'A entrar';
    if (cria) Object.assign(NC, {
      nome: n,
      email: k.email
    });else NC.email = n;
    try {
      const foto = cria ? await Treinador.retrato() : null,
        mini = cria ? Treinador.miniatura() : '',
        c = await (cria ? Nuvem.regista({
          nome: n,
          pede: NC.pede,
          regras: true,
          ...k
        }, p) : Nuvem.entra(n, p));
      if (foto) {
        await Loja.guardaK('ret-' + c.id, foto).catch(() => {});
        try {
          localStorage.setItem('turma-ass-ret-' + c.id, JSON.stringify(mini));
        } catch {}
      }
      if (!(await instala(c, cria ? k.email : n, n))) return;
      mandaRetrato();
      if (rota() === 'inicio') render(true);else vai('inicio');
      if (cria) Clube.comeca();
      if (cria && fontes().length) A.trazer();else aviso(cria ? `Conta criada, ${U.nome.split(' ')[0]}.` : `Olá, ${U.nome.split(' ')[0]}.`);
    } catch (x) {
      b.disabled = false;
      b.textContent = cria ? 'Criar conta' : 'Entrar';
      er.textContent = Nuvem.erroE(x);
    }
  }
  let aMandar = false;
  async function mandaRetrato() {
    const id = CT.ativa;
    if (aMandar || !Loja.naNuvem) return;
    aMandar = true;
    try {
      const b = await Loja.leK('ret-' + id);
      if (b) {
        await Nuvem.retrato(b);
        if (CT.ativa === id) {
          conta().ret = 1;
          guardaCT();
          await Loja.apagaK('ret-' + id);
        }
      }
    } catch {} finally {
      aMandar = false;
    }
  }
  let aApresentar = false;
  async function apresenta() {
    const c = conta();
    if (!(c !== null && c !== void 0 && c.nuvem) || aApresentar) return;
    aApresentar = true;
    try {
      await mandaRetrato();
      if (Loja.modo !== 'nuvem' || !U.nome || !Nuvem.ligada) return;
      const d = Loja.social[Loja.uid] || {},
        t = Loja.dono ? 'treinador' : 'atleta',
        falta = c.ret && !d.foto;
      if (d.nome === U.nome && d.tipo === t && !falta) return;
      await Loja.mexe('social', Loja.uid, d => {
        d.nome = U.nome;
        d.tipo = t;
        if (c.ret && !d.foto) d.foto = 'sb/' + Nuvem.lugarR(Loja.uid);
      });
      if (c.ret) {
        delete c.ret;
        guardaCT();
      }
      if (['inicio', 'perfil'].includes(rota()) && !$('dialog[open]')) manter();
    } catch {} finally {
      aApresentar = false;
    }
  }
  const esperam = () => Nuvem.membros.filter(m => !m.aceite).length;
  let MB = {
    f: '',
    q: '',
    e: ''
  };
  const mOutros = () => Nuvem.membros.filter(m => m.id !== Loja.uid),
    mTipo = {
      '': () => true,
      atleta: m => m.aceite && m.tipo !== 'treinador',
      treinador: m => m.aceite && m.tipo === 'treinador',
      espera: m => !m.aceite
    };
  const mCartao = m => {
    var _pais;
    const em = m.email && !/\.invalid$/.test(m.email) && m.email,
      on = [m.provincia, (_pais = pais(m.pais)) === null || _pais === void 0 ? void 0 : _pais[1]].filter(Boolean).join(', ');
    return `<li class="cx membro"><span class="retrato" data-ret="${m.id}"></span><div><div class="entre"><h3>${esc(m.nome || 'Sem nome')}</h3><span class="tag ${m.aceite ? m.tipo === 'treinador' ? 'e1' : '' : 'e2'}">${m.aceite ? m.tipo === 'treinador' ? 'Treinador' : 'Atleta' : 'À espera'}</span></div><p class="sub">${[m.escalao, m.clube].filter(Boolean).map(esc).join(', ')}${m.aceite ? '' : `${m.escalao || m.clube ? '. ' : ''}${m.pede === 'treinador' ? 'Quer entrar como treinador' : 'Quer entrar como atleta'}, pediu a ${new Date(m.criado).toLocaleDateString('pt-PT', {
      day: 'numeric',
      month: 'long'
    })}`}</p></div>
 ${m.telefone || em || on ? `<dl class="mct">${on ? `<div><dt>Onde</dt><dd>${esc(on)}</dd></div>` : ''}${m.telefone ? `<div><dt>Telefone</dt><dd><a href="tel:${esc(m.telefone)}">${esc(telV(m.telefone))}</a></dd></div>` : ''}${em ? `<div><dt>Email</dt><dd><a href="mailto:${esc(em)}">${esc(em)}</a></dd></div>` : ''}</dl>` : ''}
 <div class="acoes">${m.aceite ? `<button class="btn" data-act="mtipo" data-v="${m.id}">${m.tipo === 'treinador' ? 'Passar a atleta' : 'Passar a treinador'}</button><button class="btn" data-act="mfora" data-v="${m.id}">Tirar da turma</button>` : m.pede === 'treinador' ? `<button class="btn go" data-act="maceitat" data-v="${m.id}">Aceitar como treinador</button><button class="btn" data-act="maceita" data-v="${m.id}">Só como atleta</button>` : `<button class="btn go" data-act="maceita" data-v="${m.id}">Aceitar</button>`}</div></li>`;
  };
  function mLista() {
    const q = norm(MB.q.trim()),
      l = mOutros().filter(m => mTipo[MB.f](m) && (!MB.e || m.escalao === MB.e) && (!q || norm([m.nome, m.clube, m.provincia, m.email, m.telefone].join(' ')).includes(q))).sort((a, b) => a.aceite - b.aceite || a.nome.localeCompare(b.nome));
    setTimeout(retratos);
    return l.length ? `<ul class="membros">${l.map(mCartao).join('')}</ul>` : `<p class="cx" style="margin-top:12px">${!mOutros().length ? 'Ainda só estás tu. Convida a turma para criar conta.' : MB.f === 'espera' && !q && !MB.e ? 'Ninguém à espera.' : 'Ninguém com este filtro.'}</p>`;
  }
  function vMembros() {
    const l = mOutros(),
      es = [...new Set(l.map(m => m.escalao).filter(Boolean))];
    if (MB.e && !es.includes(MB.e)) MB.e = '';
    return cab('Contas da turma') + `<div style="padding-top:20px"><h1 tabindex="-1">Contas da turma</h1><p class="sub">Os atletas entram logo. Os treinadores esperam que os aceites.</p></div><div class="mft" role="group" aria-label="Mostrar">${[['', 'Todos'], ['atleta', 'Atletas'], ['treinador', 'Treinadores'], ['espera', 'À espera']].map(([k, t]) => `<button data-act="mfil" data-v="${k}" aria-pressed="${MB.f === k}"><b>${l.filter(mTipo[k]).length}</b>${t}</button>`).join('')}</div><div class="mpq"><input id="mq" type="search" aria-label="Procurar conta" placeholder="Nome, clube ou contacto" value="${esc(MB.q)}">${es.length > 1 ? `<select id="me" aria-label="Escalão"><option value="">Escalão</option>${es.map(x => `<option${x === MB.e ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>` : ''}</div><div id="mlis">${mLista()}</div>`;
  }
  document.addEventListener('input', e => {
    if (e.target.id === 'mq') {
      MB.q = e.target.value;
      $('#mlis').innerHTML = mLista();
    }
    if (e.target.id === 'me') {
      MB.e = e.target.value;
      $('#mlis').innerHTML = mLista();
    }
  });
  async function retratos() {
    for (const s of $$('[data-ret]:not([data-ok])')) {
      s.dataset.ok = 1;
      const u = await Nuvem.url(Nuvem.lugarR(s.dataset.ret)).catch(() => '');
      if (!u || !s.isConnected) continue;
      const i = new Image();
      i.alt = '';
      i.onload = () => s.replaceChildren(i);
      i.src = u;
    }
  }
  const eueu = () => Nuvem.membros.find(m => m.id === Loja.uid),
    faltaC = () => {
      const m = Loja.naNuvem && eueu();
      return m && (!m.telefone || /\.invalid$/.test(m.email) || !m.admin && 'provincia' in m && (m.pais === 'AO' && !m.provincia || m.tipo !== 'treinador' && !m.escalao));
    };
  async function guardaDados(f) {
    var _eueu3, _eueu4;
    const k = lêContactos(),
      kt = k.erro ? {} : lêTurma(((_eueu3 = eueu()) === null || _eueu3 === void 0 ? void 0 : _eueu3.tipo) !== 'treinador');
    Object.assign(k, kt);
    const b = $('.go', f),
      er = $('#kderr');
    if (k.erro) {
      er.textContent = k.erro;
      return $(k.i).focus();
    }
    b.disabled = true;
    er.textContent = '';
    const novo = k.email !== ((_eueu4 = eueu()) === null || _eueu4 === void 0 ? void 0 : _eueu4.email),
      p = $('#kdp').value;
    if (novo && !p) {
      $('#kdpc').hidden = false;
      b.disabled = false;
      er.textContent = 'Para mudar o email, escreve a tua palavra-passe.';
      return $('#kdp').focus();
    }
    try {
      await Nuvem.meusDados(k, p);
      conta().email = k.email;
      guardaCT();
      fecha();
      manter();
      aviso('Dados guardados.');
    } catch (x) {
      b.disabled = false;
      er.textContent = (x === null || x === void 0 ? void 0 : x.e) === 'email' ? 'Este email já é de outra conta.' : (x === null || x === void 0 ? void 0 : x.e) === 'passe' ? 'A palavra-passe não está certa. Se entras com o Google, não precisas de mudar o email aqui.' : 'Não ficou guardado. Vê a ligação à internet e tenta de novo.';
    }
  }
  const membro = v => Nuvem.membros.find(m => m.id === v),
    mudaM = async (v, m, t, volta) => {
      try {
        await Nuvem.muda(v, m);
        manter();
        aviso(t, volta ? 'Anular' : '', () => mudaM(v, volta, 'Anulado.'));
      } catch {
        aviso('Não ficou guardado. Vê a ligação à internet.');
      }
    };
  async function mudarPasse(f) {
    const a = $('#pa').value,
      p = $('#pn').value,
      b = $('.go', f),
      er = $('#nperr');
    er.textContent = !a ? 'Escreve a palavra-passe que tens agora.' : p.length < 8 ? 'A nova precisa de oito letras ou números, ou mais.' : p === a ? 'Escolhe uma diferente da que tens.' : '';
    if (er.textContent) return;
    b.disabled = true;
    try {
      await Nuvem.mudaPasse(a, p);
      fecha();
      aviso('Palavra-passe mudada.');
    } catch (x) {
      b.disabled = false;
      er.textContent = (x === null || x === void 0 ? void 0 : x.e) === 'passe' ? 'A palavra-passe de agora não está certa.' : 'Não ficou guardada. Vê a ligação à internet e tenta de novo.';
    }
  }
  const COMBO = '03-LT12xK64';
  let F = {};
  function vCat(f) {
    const c = TODAS.find(x => x[0] === f);
    if (!c) return vInicio();
    if (F.f !== f) F = {
      f,
      nv: '',
      tag: '',
      est: '',
      n: 60
    };
    const l = MN.filter(m => m.fam === f && (F.nv === '' || (F.nv === 'x' ? m.nv === null : m.nv == F.nv)) && (!F.tag || etiquetas(m).includes(F.tag)) && (!F.est || F.est === 'sim' === !!U.ap[m.id])).sort((a, b) => {
        var _a$nv, _b$nv;
        return ((_a$nv = a.nv) !== null && _a$nv !== void 0 ? _a$nv : 9) - ((_b$nv = b.nv) !== null && _b$nv !== void 0 ? _b$nv : 9) || (f > 9 ? 0 : a.nome.localeCompare(b.nome));
      }),
      v = l.slice(0, F.n);
    const at = [F.nv, F.tag, F.est].filter(x => x !== '').length;
    return cab(c[1]) + `<div style="padding-top:20px"><h1 tabindex="-1">${c[1]}</h1><p class="sub">${c[2]}. ${l.length} manobra${lig(l.length)}.</p></div><div class="fichas"><button class="ficha" data-act="filtros">${ic('filtro')}Filtros${at ? ` (${at})` : ''}</button><button class="ficha" data-act="progresso">${ic('meta')}Progresso</button><button class="ficha" data-act="vista">${ic('vista')}Vista</button><button class="ficha" data-act="cats">${ic('lista')}Mudar de grupo</button></div>
 ${l.length ? [0, 1, 2, null].map(n => {
      const g = v.filter(m => m.nv === n);
      return g.length ? `<section class="sec" style="margin-top:20px"><h2 style="margin-bottom:12px">${n === null ? SEMNIVEL : NIVEIS[n]}</h2><div class="g-${U.vista}">${g.map(m => cartao(m)).join('')}</div></section>` : '';
    }).join('') : `<div class="cx"><h3>Nada com estes filtros</h3><p>Tira um dos filtros.</p><button class="btn" style="margin-top:12px" data-act="limpa">Limpar filtros</button></div>`}${l.length > F.n ? `<button class="btn cheio" style="margin-top:18px" data-act="maism">Mostrar mais ${Math.min(60, l.length - F.n)}</button>` : ''}`;
  }
  const antesDe = a => `<div class="cx antes"><p>${U.ap[a.id] ? `Já tens${provaDe(a).f ? ':' : ' o'} <a href="#m-${a.id}">${esc(a.nome)}</a>. Estás no ponto certo para esta.` : `Aprende primeiro${provaDe(a).f ? ':' : ' o'} <a href="#m-${a.id}">${esc(a.nome)}</a>. Vai ajudar-te aqui.`}</p>${tela(a.v[0][1], a.nome)}${comandos}<p class="credito">${esc(a.nome)}</p></div>`;
  const dica = m => {
    const t = DICAS[m.nome.toLowerCase()] || DICA_GRUPO[m.fam];
    return t ? `<section class="sec dica">${ic('dica')}<div><h2>Dica</h2><p>${t}</p></div></section>` : '';
  };
  function explica(m, ant) {
    const x = m.tx,
      d = Desenho.tem(m);
    return `${d ? `<section class="sec" id="movimento"><h2 style="margin-bottom:12px">Os pés vistos de cima</h2>${Desenho.html(m)}<div class="cx"><h3 style="margin-bottom:6px">O que fazem os pés</h3>${Desenho.pes(m)}</div></section>` : ''}
 ${dica(m)}<section class="sec"><h2 style="margin-bottom:12px">Como se faz</h2>${ant ? antesDe(ant) : ''}${x !== null && x !== void 0 && x.como ? `<div class="cx"><ol class="nums" style="margin:0">${x.como.map(p => `<li>${p}</li>`).join('')}</ol></div><div class="cx erros"><h3>${ic('aviso')}Erros comuns</h3><ul class="pontos" style="margin-top:6px">${x.erros.map(p => `<li>${p}</li>`).join('')}</ul></div><p class="credito">${d ? 'Desenho e texto' : 'Texto'} à espera da revisão do treinador.</p>` : `<div class="cx"><p>Os passos ainda não estão escritos. Vê o vídeo em câmara lenta e aponta ${ant === undefined ? 'nas tuas notas' : 'em baixo'} o que reparaste.</p></div>`}</section>`;
  }
  function vManobra(m, k = 0) {
    if (Pro.fechada(m)) return Pro.ficha(m, diz(m), foto(m.v[0][1], 0));
    const x = m.tx,
      ok = U.ap[m.id],
      [c, id] = m.v[k],
      cl = U.clipes.filter(c => c.m === m.id),
      ant = (x === null || x === void 0 ? void 0 : x.antes) && pega(x.antes),
      pr = provaDe(m),
      ob = obrig(pr),
      dep = ob.includes(m) ? ob[ob.indexOf(m) + 1] : null;
    const base = m.nome.toLowerCase().replace(/back(ward)?s?|forward|reverse|toe|heel|one cone|1 cone/g, '').trim(),
      rel = manobrasDe(pr).filter(o => o !== m && base.length > 1 && (' ' + o.nome.toLowerCase() + ' ').includes(' ' + base + ' ')).slice(0, 8);
    const n = ob.indexOf(m);
    for (const o of [...(n < 0 ? [] : [ob[n - 1], ob[n + 1], ob[n + 2]]), ...manobrasDe(pr).filter(o => o.fam === m.fam && o.nv === m.nv)]) if (rel.length < 6 && o && o !== m && !rel.includes(o)) rel.push(o);
    const grupo = TODAS.find(c => c[0] === m.fam);
    return `<div class="ficha-m">${cab(m.nome, `<button class="ico" data-act="favorito" data-v="${m.id}" aria-label="${U.fav.includes(m.id) ? 'Tirar da lista' : 'Guardar na lista'}">${ic('estrela').replace('class="i"', `class="i" style="${U.fav.includes(m.id) ? 'fill:currentColor' : ''}"`)}</button>`)}
 ${tela(id, m.nome)}
 <div class="entre" style="margin-top:14px;align-items:start"><h1 tabindex="-1">${esc(m.nome)}</h1>${ok ? '<span class="tag feito" style="font-weight:700">Já consigo</span>' : ''}</div>
 <p style="margin-top:6px;font-size:18px">${esc(diz(m) || 'Ainda sem descrição. Vê o vídeo.')}</p>${Loja.dono ? `<button class="link" data-act="descreve" data-v="${m.id}">Editar a descrição</button>` : ''}<div class="fichas" style="margin-block:12px 4px;flex-wrap:wrap">${m.nv === null ? '' : `<span class="ficha n${m.nv}">${NIVEIS[m.nv]}</span>`}${bGuarda(m, k, 'ficha')}<button class="ficha" data-act="novoclipe" data-v="${m.id}">${ic('mais')}Vídeo do telefone</button><button class="ficha" data-act="partilha">${ic('link')}Copiar link</button></div>
 ${Treino.daManobra(m)}
 ${m.v.length > 1 ? `<section class="sec"><h2 style="margin-bottom:10px">A mesma manobra, outros vídeos</h2><div class="corre" id="outros">${m.v.map(([c, i], j) => `<button class="outro" data-act="troca" data-v="${j}" aria-current="${j === k}">${foto(i, 0)}<small>${esc(nomeV(m, j))}</small></button>`).join('')}</div></section>` : ''}
 ${explica(m, ant)}
 <section class="sec"><h2><label for="nota">As tuas notas</label></h2><p class="sub">Ficam só neste telefone.</p><textarea id="nota" data-m="${m.id}" rows="3" placeholder="O que correu bem? O que falta?">${esc(U.notas[m.id] || '')}</textarea></section>
 ${dep ? `<section class="sec"><h2 style="margin-bottom:12px">A seguir na lista</h2><a class="seguinte" href="#m-${dep.id}">${foto(dep.v[0][1])}<span><b class="nome">${esc(dep.nome)}</b><span class="sub">${esc(diz(dep))}</span></span></a></section>` : ''}
 ${cl.length ? `<section class="sec"><h2>Os teus vídeos guardados</h2><ul>${clipes(cl)}</ul></section>` : ''}
 <section class="sec"><h2 style="margin-bottom:10px">Etiquetas</h2><div class="etiq">${grupo ? `<button data-act="etiqueta" data-v="${m.id}|">${grupo[1]}</button>` : ''}${m.nv === null ? '' : `<button data-act="etiqueta" data-v="${m.id}|nv|${m.nv}">${NIVEIS[m.nv]}</button>`}${etiquetas(m).map(t => `<button data-act="etiqueta" data-v="${m.id}|tag|${t}">${t}</button>`).join('')}</div></section>
 ${rel.length ? `<section class="sec"><h2 style="margin-bottom:12px">Relacionadas</h2><div class="corre">${rel.map(o => cartao(o)).join('')}</div></section>` : ''}</div>
 <div class="fundo"><div><button class="btn" data-act="mostra" data-v="${m.id}">Mostrar vídeo</button><button class="btn ${ok || Treino.trava(m.id) ? '' : 'go'}" data-act="consigo" data-v="${m.id}">${Treino.trava(m.id) ? Clube.cadeado + 'Avaliado: ' + ETP(m.id) : ic(ok ? 'x' : 'certo') + (ok ? 'Ainda não consigo' : 'Já consigo')}</button></div></div>`;
  }
  function vProgresso() {
    const P = prova(),
      B = manobrasDe(P),
      cam = obrig(P),
      c = cam.filter(m => U.ap[m.id]).length,
      fav = U.fav.map(i => POR[i]).filter(Boolean),
      ap = B.filter(m => U.ap[m.id]).sort((a, b) => U.ap[b.id].localeCompare(U.ap[a.id])),
      k = ap.length;
    const pc = cam.length ? Math.round(c / cam.length * 100) : 0,
      sg = seguintes(P)[0];
    return `<div style="padding-top:20px"><h1 tabindex="-1">O teu progresso</h1></div><div class="fil pgp" role="group" aria-label="Prova">${PROVAS.map(p => `<button data-act="pprova" data-v="${p.k}" aria-label="${p.t}" aria-pressed="${p.k === P.k}">${p.t.split(' ')[0]}</button>`).join('')}</div>
 <section class="cx pgt"><svg viewBox="0 0 100 100" role="img" aria-label="${pc} por cento da lista obrigatória"><circle cx="50" cy="50" r="42"/>${pc ? `<circle class="f" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${pc} 100"/>` : ''}<text x="50" y="59">${pc}%</text></svg><div><h2>Lista obrigatória</h2><p><b>${c}</b> de ${cam.length} manobras</p><p class="sub">${k > c ? `Ao todo já consegues ${k}.` : k ? 'Continua, uma de cada vez.' : 'Marca a primeira quando te sair.'}</p></div>${sg ? `<a class="pgs" href="#m-${sg.id}">${foto(sg.v[0][1], 0)}<span><small>A seguir</small><b>${esc(sg.nome)}</b></span>${ic('seta')}</a>` : ''}</section>
 ${Treino.progresso()}
 <section class="cx pgc"><h2>Por grupo</h2><div class="pgg">${catsDe(P).map(([f, t]) => {
      const a = sabe(f),
        b = MN.filter(m => m.fam === f).length;
      return `<a href="#c-${f}"><span class="entre"><b>${t}</b><span class="sub">${a} de ${b}</span></span><span class="barrap"><i style="width:${b ? a / b * 100 : 0}%"></i></span></a>`;
    }).join('')}</div></section>
 <section class="sec">${Conquistas.faixa()}</section>
 ${fav.length ? `<section class="sec"><h2 style="margin-bottom:12px">Na tua lista</h2><div class="corre">${fav.map(m => cartao(m)).join('')}</div></section>` : ''}
 ${ap.length ? `<section class="sec"><h2 style="margin-bottom:12px">Já consegues</h2><div class="g-lista">${ap.map(m => cartao(m)).join('')}</div></section>` : ''}`;
  }
  function vPerfil() {
    var _eueu5;
    const c = conta(),
      loc = Loja.modo === 'local',
      op = (a, i, t) => `<button class="op" data-act="${a}">${ic(i)}<span>${t}</span>${ic('seta')}</button>`,
      lk = (h, i, t) => `<a class="op" href="#${h}">${ic(i)}<span>${t}</span>${ic('seta')}</a>`;
    return `<div class="quem">${avatar(U.nome, 'gg', minhaFoto())}<div><h1 tabindex="-1">${U.nome ? esc(U.nome) : 'Sem conta'}</h1><p class="sub">${Loja.naNuvem && Loja.admin ? 'Administrador e desenvolvedor' : Loja.dono ? 'Treinador' : U.nome ? 'Atleta' : 'Cria uma conta para teres o teu nome aqui.'}</p>${U.nome && projeto() ? `<a class="qcl" href="#meu-clube">${esc(projeto())}</a>` : ''}</div></div>
 ${U.nome ? '' : '<a class="btn go cheio" href="#conta" style="margin-bottom:12px">Criar conta</a>'}
 ${Social.bio() ? `<p class="ptxt" style="margin-bottom:14px">${esc(Social.bio())}</p>` : ''}${U.nome ? `<div class="acoes" style="margin:0 0 6px"><button class="btn go" data-act="nome">Editar perfil</button><a class="btn" href="#s-${esc(Loja.uid)}">As minhas partilhas</a></div>` : ''}
 ${Loja.espera ? Loja.naNuvem && ((_eueu5 = eueu()) === null || _eueu5 === void 0 ? void 0 : _eueu5.pede) === 'treinador' ? ESPERAT : ESPERA : ''}${Escola.cartao()}${cartaoCriador()}
 ${Treino.avaliado()}
 ${Conquistas.faixa()}
 <div class="menu cx" style="margin-top:14px">${lk('avisos', 'sino', 'Avisos e lembretes')}${lk('definicoes', 'cor', 'Definições')}${Loja.dono ? op('treinar', 'apito', 'Área do treinador') : ''}${lk('clipes', 'clipe', `Vídeos guardados (${U.clipes.length})`)}${Loja.dono ? op('convida', 'link', 'Convidar para a turma') : ''}${lk('nossos', 'estrela', 'Os nossos canais')}${Pro.menu(lk)}${Clube.menu(lk)}${lk('copia', 'link', 'Cópia de segurança')}${Loja.naNuvem && Loja.admin ? lk('videos-turma', 'clipe', `Vídeos da turma (${Social.recebe().length})`) + lk('membros', 'turma', `Contas da turma${esperam() ? ` (${esperam()} à espera)` : ''}`) + lk('denuncias', 'aviso', `Denúncias${Regras.novas() ? ` (${Regras.novas()} por ver)` : ''}`) : ''}${Loja.naNuvem && Object.keys(Nuvem.bloqueados).length ? lk('bloqueados', 'x', 'Pessoas bloqueadas') : ''}${Loja.naNuvem && eueu() ? op('meusdados', 'eu', 'Os teus dados') + op('mudapasse', 'certo', 'Mudar palavra-passe') : ''}${Loja.naNuvem && fontes().length ? op('trazer', 'baixo', 'Trazer o que está neste telefone') : ''}${lk('regras-uso', 'certo', 'Regras e privacidade')}${lk('sobre', 'casa', 'Sobre a app')}${c ? op('trocaconta', 'sair', 'Trocar de conta') + op('apagaconta', 'lixo', 'Apagar esta conta') : ''}</div>
 <section class="sec" style="margin-top:20px"><div class="entre"><h2>O teu calendário</h2><b>${seguidas()} semana${lig(seguidas())} seguida${lig(seguidas())}</b></div>${Treinador.calendario()}${U.dias.includes(hoje()) ? '<button class="link" data-act="patinei">Afinal hoje não patinei</button>' : '<button class="btn go cheio" style="margin-top:12px" data-act="patinei">Patinei hoje</button>'}</section>
 <p class="credito" style="margin-top:20px">${Loja.naNuvem ? 'O teu progresso e as notas ficam neste telefone e na tua conta. Os vídeos guardados ficam só no telefone.' : 'O teu progresso, as notas e os vídeos guardados ficam só neste telefone.'} Os vídeos pertencem a quem os fez.</p>${self.TURMA_VERSAO ? `<p class="credito">App do telefone, versão ${esc(self.TURMA_VERSAO)}</p>` : ''}`;
  }
  const vClipes = () => cab('Vídeos guardados') + `<div style="padding-top:20px"><h1 tabindex="-1">Vídeos guardados</h1><p class="sub">Só tu os vês.</p></div>${U.clipes.length ? `<ul style="margin-top:12px">${clipes(U.clipes)}</ul>` : '<p class="sub" style="margin-top:8px">Ainda não guardaste nenhum. Escolhe um do telefone, ou toca em “Guardar vídeo” na página de uma manobra.</p>'}<button class="btn go" style="margin-top:18px" data-act="novoclipe">${ic('mais')}Guardar vídeo do telefone</button>`;
  let V = {
      q: '',
      t: '',
      c: '',
      n: 40
    },
    pedido;
  const colecao = () => pedido !== null && pedido !== void 0 ? pedido : pedido = new Promise((ok, er) => {
    const s = document.createElement('script');
    s.src = 'videos.js?v=e6be34170c';
    s.onload = () => {
      const n = CANAIS.push(...NOSSOS_CANAIS.map(c => c[0])) - 3;
      VIDEOS.unshift(...NOSSOS.map(([i, t, c, k]) => [i, t, n + c, k]));
      const pre = new Set(MN.filter(m => m.fam === 11 || m.fam > 15 && m.fam < 20).flatMap(m => m.v.map(x => x[1])));
      VIDEOS.forEach(v => {
        v.b = junto(v[1]) + (pre.has(v[0]) ? junto('pré-slalom') : '');
      });
      ok();
    };
    s.onerror = () => {
      pedido = null;
      er();
    };
    document.body.append(s);
  });
  const temCol = () => typeof VIDEOS !== 'undefined';
  function resultados() {
    const q = norm(V.q).split(/\s+/).map(junto).filter(Boolean),
      ms = V.q.trim() ? MN.filter(m => norm(m.nome).includes(norm(V.q.trim()))).slice(0, 12) : [];
    let h = ms.length ? `<section class="sec" style="margin-top:18px"><h2 style="margin-bottom:12px">Manobras</h2><div class="corre">${ms.map(m => cartao(m)).join('')}</div></section>` : '';
    if (!temCol()) return h + '<p class="sub" style="margin-top:20px" id="carr">A abrir a coleção de vídeos.</p>';
    const l = VIDEOS.filter(v => (V.t === '' || v[3] == V.t) && (V.c === '' || v[2] == V.c) && q.every(x => v.b.includes(x)));
    return h + `<section class="sec" style="margin-top:22px"><h2>Vídeos</h2><p class="sub" role="status">${num(l.length)} vídeo${lig(l.length)}</p>${l.length ? `<ul class="vl">${l.slice(0, V.n).map(([i, t, c]) => `<li><button data-act="vervideo" data-v="${i}">${foto(i, 0)}<span><b>${esc(semCanal(t))}</b></span></button></li>`).join('')}</ul>${l.length > V.n ? `<button class="btn cheio" style="margin-top:16px" data-act="maisv">Mostrar mais</button>` : ''}` : '<p>Não encontrámos nada com esse nome. Experimenta em inglês, como “back snake”.</p>'}</section>`;
  }
  function vProcurar() {
    return cab('Procurar', ' ') + `<div style="padding-top:16px"><input id="vq" type="search" aria-label="Procurar" placeholder="Manobra, atleta ou prova" value="${esc(V.q)}" autocomplete="off"></div><div class="fichas"><button class="ficha" data-act="vt" data-v="" aria-pressed="${V.t === ''}">Tudo</button>${TIPOS.map((t, i) => `<button class="ficha" data-act="vt" data-v="${i}" aria-pressed="${V.t === String(i)}">${t}</button>`).join('')}</div><div id="res">${resultados()}</div>`;
  }
  const refaz = () => {
    const r = $('#res');
    if (r) r.innerHTML = resultados();
  };
  const TABS = [['inicio', 'casa', 'Início'], ['progresso', 'meta', 'Progresso'], ['turma', 'turma', 'Turma'], ['enviar', 'clipe', 'Vídeo'], ['locais', 'local', 'Locais'], ['social', 'social', 'Social'], ['perfil', 'eu', 'Perfil']];
  function render(foco) {
    var _$2;
    const r = rota(),
      tr = r.startsWith('t-');
    let h,
      aba = 'inicio',
      barra = true;
    if (r === 'conta' || porta() || incompleta()) {
      h = vConta();
      barra = false;
    } else if (r === 'progresso') {
      h = vProgresso();
      aba = r;
    } else if (r === 'perfil') {
      h = vPerfil();
      aba = r;
    } else if (r === 'clipes') {
      h = vClipes();
      aba = 'perfil';
    } else if (r === 'procurar') h = vProcurar();else if (r === 'membros' && Loja.admin && Loja.naNuvem) {
      h = vMembros();
      aba = 'perfil';
    } else if (r === 'denuncias' && Loja.admin && Loja.naNuvem) {
      h = Regras.vDenuncias();
      aba = 'perfil';
    } else if (r === 'bloqueados' && Loja.naNuvem) {
      h = Regras.vBloqueados();
      aba = 'perfil';
    } else if (r === 'regras-uso' || r === 'privacidade') {
      h = Regras.vista(r === 'regras-uso' ? 'uso' : 'priv');
      aba = 'perfil';
    } else if (r === 'pro') {
      h = Pro.vista();
      aba = 'perfil';
    } else if (r === 'meu-clube' || r.startsWith('k-')) {
      h = Escola.vista(r === 'meu-clube' ? '' : r.slice(2));
      aba = 'perfil';
    } else if (r === 'avisos') {
      h = Avisos.vista();
      aba = 'perfil';
    } else if (r === 'definicoes') {
      h = vDefinicoes();
      aba = 'perfil';
    } else if (r === 'mensalidades' && Loja.naNuvem) {
      h = Clube.vMens();
      aba = 'perfil';
    } else if (r === 'registo' && Loja.naNuvem) {
      h = Clube.vReg();
      aba = 'perfil';
    } else if (r.startsWith('marca-')) {
      h = Clube.vMarca(r.slice(6));
      aba = 'inicio';
    } else if (r === 'patrocinios' && Loja.admin && Loja.naNuvem) {
      h = Clube.vPatr();
      aba = 'perfil';
    } else if (r === 'conquistas') {
      h = Conquistas.vista();
      aba = 'perfil';
    } else if (r === 'nossos') h = vNossos();else if (r === 'criador') {
      h = vCriador();
      aba = 'perfil';
    } else if (r === 'lista') h = vLista();else if (r === 'treino') h = Treino.vista();else if (r.startsWith('rel-')) h = Treino.vRelatorio(r.slice(4));else if (r === 'regras') h = vRegras();else if (r === 'videos-turma' && Loja.naNuvem && Loja.admin) {
      h = Social.vRecebe();
      aba = 'perfil';
    } else if (r === 'aulas') {
      h = Treinador.agendaV();
      aba = 'turma';
    } else if (r === 'treinador') {
      h = Social.vTreinador();
      aba = 'turma';
    } else if (r.startsWith('av-')) {
      h = Aval.vMeu(r.slice(3));
      aba = 'perfil';
    } else if (r === 'avaliacoes') {
      h = Treino.vAval();
      aba = 'perfil';
    } else if (r === 'regimento') h = Treino.regimento();else if (r.startsWith('regimento-')) h = vRegras(r.slice(10));else if (r === 'copia') {
      h = Treino.vCopia();
      aba = 'perfil';
    } else if (r === 'locais') {
      h = vLocais();
      aba = r;
    } else if (r.startsWith('l-') && locais().some(l => 'l-' + l.id === r)) {
      h = vLocal(locais().find(l => 'l-' + l.id === r));
      aba = 'locais';
    } else if (r === 'turma') {
      h = Loja.dono ? Treinador.turma() : Social.minhaTurma(Treinador.proximas());
      aba = r;
    } else if (r === 'enviar') {
      h = Treinador.mostraV();
      aba = r;
    } else if (r === 'social') {
      h = Social.vista();
      aba = r;
    } else if (r.startsWith('s-')) {
      h = Social.pessoa(r.slice(2).replace(/[^\w-]/g, ''));
      aba = 'social';
    } else if (r === 'sobre') h = Social.sobre(num(MN.length));else if (tr) h = Loja.dono ? Treinador.vista(r.slice(2)) : cab('Treinador', ' ') + `<div class="cx" style="margin-top:20px"><h1 tabindex="-1">Só para treinadores</h1><p style="margin:8px 0 14px">${Loja.modo === 'liga' ? 'A ligar à turma.' : 'Entra com uma conta de treinador para veres esta área.'}</p>${Loja.modo === 'local' ? '<a class="btn go" href="#conta">Contas</a>' : ''}</div>`;else if (r.startsWith('c-')) h = vCat(+r.slice(2));else if (r.startsWith('m-') && POR[r.slice(2)]) {
      h = vManobra(POR[r.slice(2)]);
      barra = false;
    } else if (r === 'historico') h = vHistorico();else if (r === 'prova' || r.startsWith('prova-')) {
      const k = r.slice(6);
      if (PROVAS.some(p => p.k === k) && k !== prova().k) {
        U.prova = k;
        LV = {
          n: null,
          ed: false,
          q: ''
        };
        guarda();
      }
      h = vProva();
    } else h = vInicio();
    cx = null;
    $('#app').innerHTML = h + Treino.aviso2(r);
    if (r === 'conta' || porta() || incompleta()) (_$2 = $('.decorre')) === null || _$2 === void 0 || _$2.remove();
    Treino.relogio();
    abreMapas();
    hidrata();
    Desenho.liga();
    Treinador.fotos();
    Social.aoEntrar(r);
    if (r === 'denuncias') Social.mostra();
    const b = $('#barra');
    b.hidden = !barra;
    b.innerHTML = tr && Loja.dono ? Treinador.barra(r.slice(2), ic) : TABS.map(([k, i, t]) => `<a href="#${k}"${k === aba ? ' aria-current="page"' : ''}>${ic(i)}${t}${k === 'social' && k !== aba && Social.novidades() ? '<i class="ponto"></i><span class="so-leitor">, há novidades</span>' : ''}</a>`).join('');
    if (r === 'procurar' && !temCol()) colecao().then(refaz, () => {
      const c = $('#carr');
      if (c) c.textContent = 'Não foi possível abrir a coleção. Vê a ligação à internet e volta a entrar.';
    });
    if (foco) {
      var _$3;
      (_$3 = $('#app h1')) === null || _$3 === void 0 || _$3.focus({
        preventScroll: true
      });
    }
  }
  const alt = {};
  let ant = rota(),
    navs = 0,
    recua = false;
  history.scrollRestoration = 'manual';
  addEventListener('scroll', () => {
    document.documentElement.toggleAttribute('data-desceu', scrollY > 70);
    alt[ant] = scrollY;
  }, {
    passive: true
  });
  addEventListener('popstate', () => {});
  addEventListener('hashchange', () => {
    fecha();
    const n = rota();
    if (n !== 'treino') Treino.limpa();
    render(true);
    scrollTo(0, recua ? alt[n] || 0 : 0);
    ant = n;
    recua = false;
  });
  function folha(h) {
    const f = $('#folha');
    f.innerHTML = h;
    if (!f.open) f.showModal();
  }
  function fecha() {
    $$('dialog[open]').forEach(d => d.close());
    $('#cinema').innerHTML = '';
  }
  $('#folha').addEventListener('click', e => {
    if (e.target === e.currentTarget) fecha();
  });
  let tt, acao;
  function aviso(x, b, fn) {
    clearTimeout(tt);
    const t = $('#toast');
    acao = fn;
    t.innerHTML = `<span>${esc(x)}</span>${b ? `<button data-act="toast">${esc(b)}</button>` : ''}`;
    t.hidden = false;
    tt = setTimeout(() => t.hidden = true, 7000);
  }
  const topoF = t => `<div class="entre"><h2 id="ftit">${t}</h2><button class="ico" data-act="fecha" aria-label="Fechar">${ic('x')}</button></div>`;
  const manter = () => {
    const y = scrollY;
    render();
    scrollTo(0, y);
  };
  const ETP = v => ['Não iniciado', 'A aprender', 'Com apoio', 'Consistente', 'Dominado'][Treino.etapa(v)];
  const botao = v => {
    const b = $('.fundo [data-act=consigo]'),
      t = U.ap[v];
    if (b && Treino.trava(v)) {
      b.className = 'btn';
      b.innerHTML = Clube.cadeado + 'Avaliado: ' + ETP(v);
    } else if (b) {
      b.className = 'btn ' + (t ? '' : 'go');
      b.innerHTML = ic(t ? 'x' : 'certo') + (t ? 'Ainda não consigo' : 'Já consigo');
    }
  };
  let CL = null;
  const marcaG = () => $$('[data-act=guardav]').forEach(b => {
    const [i, k] = b.dataset.v.split('|'),
      on = guardado(POR[i], k);
    b.setAttribute('aria-pressed', on);
    b.lastChild.textContent = on ? 'Vídeo guardado' : 'Guardar vídeo';
  });
  const escolheV = (m, k) => {
    const q = $('#app .ficha-m>.tela');
    if (!q || rota() !== 'm-' + m.id) return;
    q.dataset.yt = m.v[k][1];
    q.innerHTML = capa(q.dataset.yt, m.nome, '');
    $$('#outros button').forEach((b, i) => b.setAttribute('aria-current', i === k));
    $('#app [data-act=guardav]').dataset.v = m.id + '|' + k;
    marcaG();
  };
  const leitor = (m, k) => {
    escolheV(m, k);
    cinema(m.v[k][1], m.nome, CANAL[m.v[k][0]], '', m, false);
  };
  function anunciaM() {
    const n = medNovas.splice(0);
    if (!n.length || !$('#toast').hidden) return;
    Extras.vibra([20, 70, 40]);
    aviso(n.length > 1 ? `${n.length} conquistas novas!` : `Conquista: ${n[0].n}!`);
  }
  const A = {
    voltar() {
      recua = true;
      if (navs > 0) {
        navs--;
        history.back();
      } else vai(rota().startsWith('t-') ? 'perfil' : 'inicio');
    },
    fecha,
    toast() {
      $('#toast').hidden = true;
      acao === null || acao === void 0 || acao();
    },
    tocar(_, b) {
      const t = b.closest('.tela');
      if (t.parentElement.matches('.ficha-m')) {
        const m = POR[rota().slice(2)];
        return leitor(m, Math.max(0, m.v.findIndex(v => v[1] === t.dataset.yt)));
      }
      tocar(t);
    },
    ctroca(v) {
      const [i, j] = v.split('|'),
        m = POR[i],
        k = +j,
        q = $('#cinema .tela');
      q.dataset.yt = m.v[k][1];
      $$('#cinema .escolha button').forEach((b, n) => b.setAttribute('aria-current', n === k));
      const g = $('#cinema [data-act=guardav]');
      g.dataset.v = i + '|' + k;
      escolheV(m, k);
      marcaG();
      tocar(q);
    },
    async cheio() {
      const q = $('#cinema .tela');
      if (document.fullscreenElement) return document.exitFullscreen();
      try {
        var _screen$orientation, _screen$orientation$l;
        await (q.requestFullscreen ? q.requestFullscreen() : q.webkitRequestFullscreen());
        await ((_screen$orientation = screen.orientation) === null || _screen$orientation === void 0 || (_screen$orientation$l = _screen$orientation.lock) === null || _screen$orientation$l === void 0 ? void 0 : _screen$orientation$l.call(_screen$orientation, 'landscape'));
      } catch {}
    },
    etiqueta(v) {
      const [i, k, x] = v.split('|'),
        m = POR[i];
      F = {
        f: m.fam,
        nv: '',
        tag: '',
        est: '',
        n: 60
      };
      if (k) F[k] = x;
      navs++;
      vai('c-' + m.fam);
    },
    salta(v, b) {
      const c = b.closest('.cx').querySelector('.tela');
      if (cx === c && vivo()) {
        manda('seekTo', +v, true);
        manda('playVideo');
      } else tocar(c, +v);
      c.scrollIntoView({
        block: 'center',
        behavior: 'smooth'
      });
    },
    verprova(v) {
      const [k, i] = v.split('|'),
        x = PROVAS.find(p => p.k === k).v[i];
      cinema(x[0], x[1], x[2]);
    },
    vernosso(v) {
      const x = NOSSOS.find(n => n[0] === v);
      cinema(v, limpo(x[1]), NOSSOS_CANAIS[x[2]][0]);
    },
    mostra(v) {
      Treinador.escolhe(POR[v].nome);
      navs++;
      vai('enviar');
    },
    pausa() {
      manda(T.on ? 'pauseVideo' : 'playVideo');
    },
    quadro(v) {
      manda('pauseVideo');
      T.t = Math.max(0, T.t + v * .04);
      manda('seekTo', T.t, true);
    },
    vel(_, b) {
      T.vel = T.vel === 1 ? .5 : T.vel === .5 ? .25 : 1;
      manda('setPlaybackRate', T.vel);
      b.textContent = String(T.vel).replace('.', ',') + '×';
    },
    troca(v) {
      leitor(POR[rota().slice(2)], +v);
    },
    vervideo(v) {
      const x = VIDEOS.find(x => x[0] === v);
      cinema(v, semCanal(x[1]), '');
    },
    verclipe(v) {
      const c = U.clipes.find(c => c.id == v);
      cinema(c.fic ? '' : idYT(c.u), c.t, '', c.fic ? 'k' + c.id : '', POR[c.m] || doVideo(c.u && idYT(c.u)));
    },
    consigo(v) {
      const m = POR[v],
        tinha = U.ap[v];
      medNovas = [];
      if (!Treino.poe(v, tinha ? 2 : 3)) return;
      const n = medNovas.splice(0)[0];
      if (vivo()) {
        botao(v);
        $('#nivel').outerHTML = Treino.daManobra(m).match(/<section[^]*<\/section>/)[0];
      } else manter();
      if (!tinha) {
        const s = seguintes(provaDe(m))[0];
        aviso(n ? `Conquista: ${n.n}!` : `Boa! ${m.nome} já é tua.`, s ? `A seguir: ${s.nome}` : '', () => vai('m-' + s.id));
      }
    },
    favorito(v, b) {
      const t = U.fav.includes(v);
      if (!t && !Pro.cabe('fav', U.fav.length)) return;
      U.fav = t ? U.fav.filter(x => x !== v) : [...U.fav, v];
      guarda();
      $('svg', b).style.fill = t ? 'none' : 'currentColor';
      b.setAttribute('aria-label', t ? 'Guardar na lista' : 'Tirar da lista');
      aviso(t ? 'Saiu da tua lista.' : 'Está na tua lista, em Progresso.');
    },
    async partilha() {
      const m = POR[rota().slice(2)],
        u = bloqueado ? `https://www.youtube.com/watch?v=${m.v[0][1]}` : location.href;
      try {
        await navigator.clipboard.writeText(u);
        aviso('Link copiado. Envia-o a quem patina contigo.');
      } catch {
        aviso('O navegador não deixou copiar.');
      }
    },
    pprova(v) {
      var _$4;
      if (PROVAS.some(p => p.k === v) && v !== prova().k) {
        U.prova = v;
        LV = {
          n: null,
          ed: false,
          q: ''
        };
        guarda();
        manter();
      }
      (_$4 = $(`[data-act=pprova][data-v="${v}"]`)) === null || _$4 === void 0 || _$4.focus({
        preventScroll: true
      });
    },
    patinei() {
      const h = hoje(),
        t = U.dias.includes(h);
      U.dias = t ? U.dias.filter(d => d !== h) : [...U.dias, h];
      guarda();
      manter();
      aviso(t ? 'Registo de hoje retirado.' : 'Dia de patins registado.');
    },
    guardav(v) {
      const [i, k] = v.split('|'),
        m = POR[i],
        id = m.v[k][1],
        j = U.clipes.findIndex(c => c.m === i && c.u && idYT(c.u) === id);
      if (j >= 0) return A.tiraclipe(U.clipes[j].id);
      if (!Pro.cabe('clipe', U.clipes.length)) return;
      U.clipes.unshift({
        id: Date.now(),
        u: 'https://youtu.be/' + id,
        t: m.nome,
        m: i
      });
      guarda();
      marcaG();
      aviso('Vídeo guardado.', 'Ver guardados', () => vai('clipes'));
    },
    novoclipe(v) {
      if (!Pro.cabe('clipe', U.clipes.length)) return;
      const m = POR[v];
      CL = null;
      folha(topoF('Guardar vídeo do telefone') + `<form class="form" data-form="clipe" data-m="${v || ''}" style="margin-top:12px"><label for="cfv" class="largar" id="cfl">${ic('clipe')}<b>Escolher ou filmar vídeo</b></label><input type="file" id="cfv" accept="video/*" class="so-leitor"><div><label for="ct">Que nome lhe dás?</label><input id="ct" value="${m ? esc(m.nome) : ''}" maxlength="80" placeholder="Opcional"></div><p class="err" id="cerr" role="alert"></p><p class="sub">Fica só neste telefone e só tu o vês.</p><button class="btn go">Guardar vídeo</button></form>`);
    },
    async tiraclipe(v) {
      const c = U.clipes.find(c => c.id == v),
        k = 'k' + v;
      if (!c) return;
      const b = c.fic ? await Loja.leK(k).catch(() => null) : null,
        i = U.clipes.indexOf(c);
      if (i < 0) return;
      U.clipes.splice(i, 1);
      guarda();
      if (c.fic) Loja.apagaK(k).catch(() => {});
      marcaG();
      if (!vivo()) manter();
      aviso('Vídeo retirado.', 'Anular', async () => {
        if (b) await Loja.guardaK(k, b).catch(() => {});
        U.clipes.splice(i, 0, c);
        guarda();
        marcaG();
        if (!vivo()) manter();
      });
    },
    filtros() {
      const l = MN.filter(m => m.fam === F.f),
        b = (k, v, t) => `<button class="ficha" data-act="fil" data-v="${k}|${v}" aria-pressed="${F[k] === v}">${t}</button>`;
      const y = $('#folha').scrollTop;
      folha(topoF('Filtros') + `<h3 style="margin-top:12px">Nível</h3><div class="fichas quebra">${NIVEIS.map((n, i) => l.some(m => m.nv === i) ? b('nv', String(i), n) : '').join('')}${l.some(m => m.nv === null) ? b('nv', 'x', SEMNIVEL) : ''}</div><h3>Já consegues?</h3><div class="fichas quebra">${b('est', 'sim', 'Já consigo')}${b('est', 'nao', 'Ainda não')}</div>${TAGS.some(t => l.some(m => etiquetas(m).includes(t))) ? `<h3>Como é</h3><div class="fichas quebra">${TAGS.filter(t => l.some(m => etiquetas(m).includes(t))).map(t => b('tag', t, t)).join('')}</div>` : ''}<div style="display:flex;gap:10px"><button class="btn" data-act="limpa">Limpar</button><button class="btn go" style="flex:1" data-act="fecha">Ver manobras</button></div>`);
      $('#folha').scrollTop = y;
    },
    fil(v) {
      var _$5;
      const [k, x] = v.split('|');
      F[k] = F[k] === x ? '' : x;
      F.n = 60;
      render();
      A.filtros();
      (_$5 = $(`[data-act=fil][data-v="${v}"]`)) === null || _$5 === void 0 || _$5.focus();
    },
    limpa() {
      F = {
        f: F.f,
        nv: '',
        tag: '',
        est: '',
        n: 60
      };
      fecha();
      render();
    },
    maism() {
      F.n += 60;
      manter();
    },
    progresso() {
      const f = F.f,
        a = sabe(f),
        l = MN.filter(m => m.fam === f);
      folha(topoF('O teu progresso') + `<div style="display:flex;gap:18px;align-items:center;margin:14px 0"><span class="grande">${Math.round(a / l.length * 100)}%</span><p>${a ? `${a} de ${l.length} manobras deste grupo.` : 'Ainda nenhuma deste grupo.'}</p></div>${[0, 1, 2, null].map(n => {
        const g = l.filter(m => m.nv === n),
          k = g.filter(m => U.ap[m.id]).length;
        return g.length ? `<div style="padding:8px 0"><div class="entre"><b>${n === null ? SEMNIVEL : NIVEIS[n]}</b><span class="sub">${k} de ${g.length}</span></div><div class="barrap"><i style="width:${k / g.length * 100}%"></i></div></div>` : '';
      }).join('')}`);
    },
    vista() {
      folha(topoF('Como queres ver?') + [['cartao', 'Cartões'], ['grelha', 'Grelha'], ['lista', 'Lista']].map(([k, t]) => `<button class="op ${U.vista === k ? 'sim' : ''}" data-act="pvista" data-v="${k}">${t}${U.vista === k ? ic('certo') : ''}</button>`).join(''));
    },
    pvista(v) {
      U.vista = v;
      guarda();
      fecha();
      render();
    },
    editalocal(v) {
      const p = locais().find(l => l.id === v) || {};
      const c = (id, t, x, ph = '') => `<div><label for="${id}">${t}</label><input id="${id}" value="${esc(x || '')}" placeholder="${ph}" maxlength="${id === 'lu' ? 600 : 160}" autocomplete="off"></div>`,
        o = (id, t, l, x) => `<div><label for="${id}">${t}</label><select id="${id}">${l.map(([k, n]) => `<option value="${k}"${k === (x || l[0][0]) ? ' selected' : ''}>${n}</option>`).join('')}</select></div>`;
      LF = {
        tem: Mapa.certo(p) && !p.aprox,
        v: Mapa.certo(p) ? {
          lat: p.lat,
          lng: p.lng,
          z: p.aprox ? 14 : 16
        } : G.eu ? {
          lat: G.eu.lat,
          lng: G.eu.lng,
          z: 15
        } : {
          lat: -8.88,
          lng: 13.26,
          z: 11
        }
      };
      folha(topoF(v ? 'Editar local' : 'Juntar local') + `<form class="form" data-form="local" data-id="${esc(v)}" style="margin-top:12px">${c('ln', 'Nome do local', p.nome)}${o('lt', 'Tipo', Object.entries(TLOC), p.tipo)}<div><b>Posição no mapa</b><div class="mapa-l f"><div id="mapaf" style="position:absolute;inset:0"></div><span class="mira" aria-hidden="true"></span></div><div class="entre" style="margin-top:8px"><span class="sub" id="lpos" role="status"></span><button type="button" class="btn" data-act="aquiestou">Estou aqui</button></div></div>${c('lz', 'Bairro ou zona', p.zona)}${c('lq', 'Dias e horas', p.quando, 'Sábados, das 9h às 11h')}${c('lp', 'Como é o piso?', p.piso, 'Liso, com pouca inclinação')}${o('ll', 'Linhas de cones', [['', 'Não sei'], ['1', '1'], ['2 a 3', '2 a 3'], ['Muitas', 'Muitas']], p.linhas)}${c('lo', 'O que convém saber?', p.nota, 'Ponto de encontro, água, sombra')}${c('lu', 'Link do Google Maps (opcional)', p.url, 'https://')}<p class="err" id="lerr" role="alert"></p><button class="btn go">Guardar local</button>${v ? `<button type="button" class="btn" data-act="tiralocal" data-v="${esc(v)}">Retirar da lista</button>` : ''}</form>`);
      marca();
      mira();
    },
    async perto() {
      G.a = true;
      manter();
      try {
        G.eu = await Mapa.onde();
        const w = $('#mapal'),
          l = locais().filter(p => Mapa.certo(p) && Mapa.longe(G.eu, p) < 150);
        if (w) G.v = Mapa.cabe([...l, G.eu], w.clientWidth, w.clientHeight);
      } catch (e) {
        aviso(e.message);
      }
      G.a = false;
      if (rota() === 'locais') manter();
    },
    async aquiestou(_, b) {
      b.disabled = true;
      b.textContent = 'A procurar';
      try {
        const p = await Mapa.onde();
        if ($('#mapaf')) {
          LF.v = {
            lat: p.lat,
            lng: p.lng,
            z: 17
          };
          LF.tem = true;
          mira();
          marca();
        }
      } catch (e) {
        $('#lpos').textContent = e.message;
      }
      b.disabled = false;
      b.textContent = 'Estou aqui';
    },
    tipol(v) {
      G.f = v;
      G.v = null;
      manter();
    },
    async partilhal(v) {
      const p = locais().find(l => l.id === v),
        u = Mapa.certo(p) && !p.aprox ? `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}` : mapa(p),
        t = `${p.nome}${p.quando ? ', ' + p.quando : ''}`;
      if (navigator.share) try {
        return await navigator.share({
          title: p.nome,
          text: t,
          url: u
        });
      } catch (e) {
        if (e.name === 'AbortError') return;
      }
      try {
        await navigator.clipboard.writeText(t + '\n' + u);
        aviso('Copiado. Cola na conversa com a turma.');
      } catch {
        aviso('O telefone não deixou copiar.');
      }
    },
    async tiralocal(v) {
      const p = locais().find(l => l.id === v),
        g = async f => {
          const {
            id,
            ...d
          } = p;
          await Loja.local(v, {
            ...d,
            fora: f
          });
        };
      try {
        await g(true);
        fecha();
        if (rota() === 'locais') manter();else vai('locais');
        aviso('Local retirado.', 'Anular', async () => {
          await g(false);
          manter();
        });
      } catch (x) {
        $('#lerr').textContent = 'Não ficou guardado. Tenta de novo.';
      }
    },
    cats() {
      folha(topoF('Escolhe um grupo') + catsDe(provaDe({
        fam: F.f
      })).map(([f, t]) => `<button class="op ${F.f === f ? 'sim' : ''}" data-act="ir" data-v="c-${f}">${t}<span class="sub">${MN.filter(m => m.fam === f).length}</span></button>`).join(''));
    },
    ir(v) {
      fecha();
      vai(v);
    },
    vt(v) {
      V.t = v;
      V.n = 40;
      $$('[data-act=vt]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
      refaz();
    },
    maisv() {
      var _$$$n;
      const n = V.n;
      V.n += 40;
      refaz();
      (_$$$n = $$('.vl button')[n]) === null || _$$$n === void 0 || _$$$n.focus({
        preventScroll: true
      });
    },
    treinar() {
      vai('t-turma');
    },
    maisprova(v) {
      const [,, q, t] = prova()[v] || prova().mais;
      V = {
        q,
        t,
        c: '',
        n: 40
      };
    },
    combos() {
      V = {
        q: '',
        t: '2',
        c: '',
        n: 40
      };
    },
    descreve(v) {
      const m = POR[v];
      folha(topoF('Descrição') + `<form class="form" data-form="descreve" data-id="${v}" style="margin-top:12px"><label for="dz">${esc(m.nome)}</label><textarea id="dz" rows="4" maxlength="300">${esc(diz(m))}</textarea><p class="err" id="derr" role="alert"></p><button class="btn go">Guardar descrição</button></form>`);
    },
    nivel(v) {
      var _$6;
      LV.n = +v;
      LV.q = '';
      manter();
      (_$6 = $(`[data-act=nivel][data-v="${v}"]`)) === null || _$6 === void 0 || _$6.focus({
        preventScroll: true
      });
    },
    editalista() {
      var _LV, _LV$n2;
      LV.ed = !LV.ed;
      (_LV$n2 = (_LV = LV).n) !== null && _LV$n2 !== void 0 ? _LV$n2 : _LV.n = meuNivel(prova());
      LV.q = '';
      manter();
    },
    visto(v, b) {
      var _$7;
      const t = U.ap[v];
      if (!Treino.poe(v, t ? 2 : 3)) return;
      manter();
      (_$7 = $(`[data-act=visto][data-v="${v}"]`)) === null || _$7 === void 0 || _$7.focus({
        preventScroll: true
      });
      if (!t) {
        const s = seguintes(provaDe(POR[v]))[0];
        aviso(`Boa! ${POR[v].nome} já é tua.`, s ? `A seguir: ${s.nome}` : '', () => vai('m-' + s.id));
      }
    },
    move(v) {
      const [i, d] = v.split('|').map(Number);
      gravaLista(p => {
        const l = p['n' + LV.n];
        [l[i], l[i + d]] = [l[i + d], l[i]];
      }).then(() => {
        var _$8;
        return (_$8 = $(`[data-act=move][data-v="${i + d}|${d}"]`)) === null || _$8 === void 0 ? void 0 : _$8.focus({
          preventScroll: true
        });
      });
    },
    tiralista(v) {
      const n = LV.n,
        m = lista(n, prova())[v];
      gravaLista(p => p['n' + n].splice(v, 1)).then(() => aviso(`${m.nome} saiu da lista.`, 'Anular', () => gravaLista(p => p['n' + n].splice(v, 0, m.id))));
    },
    junta(v) {
      J = {
        n: +v,
        q: '',
        v: 's',
        s: new Set()
      };
      jFolha();
    },
    jnivel(v) {
      J.n = +v;
      for (const i of [...J.s]) if (ondeEsta(POR[i]) === J.n) J.s.delete(i);
      jFolha();
      $(`[data-act=jnivel][data-v="${v}"]`).focus();
    },
    jtodas() {
      const l = jLista().filter(m => ondeEsta(m) !== J.n),
        t = l.every(m => J.s.has(m.id));
      for (const m of l) J.s[t ? 'delete' : 'add'](m.id);
      $('#jl').innerHTML = jLinhas();
      jConta();
    },
    async jgrava(_, b) {
      const ids = [...J.s],
        n = J.n,
        k = chaveL(prova()),
        a = Loja.plano[k];
      if (!ids.length) return;
      b.disabled = true;
      const ok = await gravaLista(p => {
        for (const k in p) p[k] = p[k].filter(x => !J.s.has(x));
        p['n' + n].push(...ids);
      });
      if (!ok) return jConta();
      fecha();
      LV.n = n;
      manter();
      aviso(`${ids.length === 1 ? POR[ids[0]].nome + ' está' : ids.length + ' manobras estão'} no fim de ${NIVEIS[n]}.`, 'Anular', () => Loja.poe('plano', k, a || null).then(manter, () => aviso('Não foi possível anular.')));
    },
    repoelista() {
      const k = chaveL(prova()),
        a = Loja.plano[k];
      Loja.poe('plano', k, null).then(() => {
        manter();
        aviso('Lista de partida reposta.', 'Anular', () => Loja.poe('plano', k, a).then(manter));
      }, () => aviso('Não ficou guardado. Tenta de novo.'));
    },
    cor(v) {
      pintaCor(v);
      $$('[data-act=cor]').forEach(b => b.setAttribute('aria-checked', b.dataset.v === v));
      try {
        localStorage.setItem('turma-cor', v);
      } catch {
        aviso('O telefone não deixou guardar a cor.');
      }
    },
    async google(v, b) {
      b.disabled = true;
      try {
        await Nuvem.google.vai(v || 'google');
        setTimeout(() => b.disabled = false, 4000);
      } catch {
        b.disabled = false;
        $('#gerr').textContent = `Não foi possível abrir ${v === 'apple' ? 'a Apple' : 'o Google'}. Tenta de novo.`;
      }
    },
    sou(v) {
      NC.pede = v;
      $$('[data-act=sou]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
      if ($('#kescb')) $('#kescb').hidden = v === 'treinador';
      $('#soux').textContent = SOUX[v];
      if (/atleta ou treinador/.test($('#kerr').textContent)) $('#kerr').textContent = '';
    },
    tipo(v) {
      NC.tipo = v;
      $$('[data-act=tipo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
    },
    modoconta(v) {
      var _$9, _ref;
      NC = {
        ...NC,
        m: v,
        nome: ((_$9 = $('#kn')) === null || _$9 === void 0 ? void 0 : _$9.value.trim()) || NC.nome || '',
        email: ((_ref = $('#ke') || $('#kmail')) === null || _ref === void 0 ? void 0 : _ref.value.trim()) || ''
      };
      render(true);
    },
    meusdados() {
      const m = eueu();
      folha(topoF('Os teus dados') + `<form class="form" data-form="meusdados" novalidate style="margin-top:12px">${CONTACTOS(m.pais || 'AO', m.telefone, /\.invalid$/.test(m.email) ? '' : m.email)}${DATURMA(m.pais || 'AO', m, m.tipo !== 'treinador')}<p class="sub">O resto só tu e o administrador da turma veem. O email é o que usas para entrar.</p><div id="kdpc" hidden>${PASSE('kdp', 'Palavra-passe', 'current-password')}</div><p class="err" id="kderr" role="alert"></p><button class="btn go">Guardar</button></form>`);
    },
    vepasse(v, b) {
      const i = $('#' + v),
        m = i.type === 'password';
      i.type = m ? 'text' : 'password';
      b.textContent = m ? 'Esconder' : 'Ver';
      b.setAttribute('aria-pressed', m);
    },
    maceitat(v) {
      mudaM(v, {
        aceite: true,
        tipo: 'treinador'
      }, `${membro(v).nome} já é treinador da turma.`, {
        aceite: false,
        tipo: 'atleta'
      });
    },
    maceita(v) {
      mudaM(v, {
        aceite: true
      }, `${membro(v).nome} já está na turma.`, {
        aceite: false
      });
    },
    mfora(v) {
      mudaM(v, {
        aceite: false
      }, `${membro(v).nome} saiu da turma.`, {
        aceite: true
      });
    },
    mtipo(v) {
      const m = membro(v),
        t = m.tipo;
      mudaM(v, {
        tipo: t === 'treinador' ? 'atleta' : 'treinador'
      }, `${m.nome} passou a ${t === 'treinador' ? 'atleta' : 'treinador'}.`, {
        tipo: t
      });
    },
    mfil(v) {
      var _$0;
      MB.f = v;
      manter();
      (_$0 = $(`[data-act=mfil][data-v="${v}"]`)) === null || _$0 === void 0 || _$0.focus({
        preventScroll: true
      });
    },
    mudapasse() {
      folha(topoF('Mudar palavra-passe') + `<form class="form" data-form="npasse" style="margin-top:12px">${PASSE('pa', 'A que tens agora', 'current-password')}${PASSE('pn', 'A nova', 'new-password')}<p class="err" id="nperr" role="alert"></p><button class="btn go">Mudar</button></form>`);
    },
    trazer() {
      folha(topoF('Trazer o que já tens?') + `<p style="margin:10px 0 14px">Junta à tua conta o progresso, as notas e os treinos deste telefone${Loja.dono ? ', e também os atletas, as aulas e a lista' : ''}. Nada se apaga daqui.</p>${fontes().map(c => `<button class="btn cheio" style="margin-bottom:8px" data-act="trazsim" data-v="${c.id}">Trazer de ${esc(c.nome)}</button>`).join('')}<p class="err" id="trerr" role="alert"></p><button class="btn cheio" data-act="fecha">Agora não</button>`);
    },
    async trazsim(v) {
      const id = CT.ativa,
        bs = $$('#folha button'),
        er = $('#trerr');
      bs.forEach(b => b.disabled = true);
      er.textContent = 'A trazer. Não feches a app.';
      const nome = U.nome,
        j = Nuvem.junta(U, lê(v === 'eu' ? CH : CH + '-' + v, {}));
      delete j.treino;
      delete j.plano;
      Object.assign(U, j, {
        nome
      });
      guarda();
      let n = {
          mal: 0
        },
        falta = false;
      if (Loja.modo === 'nuvem') n = await Loja.traz(v, k => {
        er.textContent = `A trazer. ${k.ok} já passaram.`;
      });else falta = Loja.temLocal(v);
      if (CT.ativa !== id) return;
      if (!n.mal && !falta) {
        var _conta6, _conta6$trouxe;
        ((_conta6$trouxe = (_conta6 = conta()).trouxe) !== null && _conta6$trouxe !== void 0 ? _conta6$trouxe : _conta6.trouxe = []).push(v);
        guardaCT();
      }
      fecha();
      manter();
      aviso(n.mal ? `Veio quase tudo. Faltam ${n.mal}: tenta outra vez no Perfil.` : falta ? 'O progresso já está na tua conta. O resto podes trazer quando fores aceite.' : 'Já está tudo na tua conta.');
    },
    novaconta() {
      NC = {
        novo: true,
        tipo: 'atleta'
      };
      render(true);
    },
    cancelaconta() {
      NC.novo = false;
      render(true);
    },
    entra(v) {
      const k = CT.l.find(c => c.id === v);
      if (k !== null && k !== void 0 && k.nuvem && !Nuvem.temSessao(v)) {
        NC = {
          ...NC,
          m: 'entra',
          email: k.email || k.nome
        };
        return render(true);
      }
      CT.ativa = v;
      guardaCT();
      abreConta();
      LV = {
        n: null,
        ed: false,
        q: ''
      };
      if (rota() === 'inicio') render(true);else vai('inicio');
      aviso(`Olá, ${U.nome}.`);
    },
    async trocaconta() {
      var _conta7;
      NC.nome = '';
      NC.email = '';
      if ((_conta7 = conta()) !== null && _conta7 !== void 0 && _conta7.nuvem) {
        NC.email = conta().email || conta().nome;
        await Nuvem.sai(CT.ativa);
      }
      NC.m = '';
      CT.ativa = '';
      guardaCT();
      abreConta();
      NC.novo = false;
      if (rota() === 'conta') render(true);else vai('conta');
    },
    apagaconta() {
      var _conta8;
      folha(topoF('Apagar esta conta?') + `<p style="margin:10px 0 16px">${Loja.naNuvem ? `Apaga da turma e deste telefone a conta de ${esc(U.nome)}, com o progresso, as fotos, os vídeos e as publicações.` : `Apaga deste telefone o progresso, as notas e os vídeos de ${esc(U.nome)}.`} Não dá para recuperar.${((_conta8 = conta()) === null || _conta8 === void 0 ? void 0 : _conta8.tipo) === 'treinador' ? Loja.naNuvem ? ' Os atletas que registaste também saem.' : ' Os atletas registados ficam.' : ''}</p><p class="err" id="aerr" role="alert"></p><div style="display:flex;gap:10px"><button class="btn" style="flex:1" data-act="fecha">Ficar</button><button class="btn go" style="flex:1" data-act="apagacontasim">Apagar</button></div>`);
    },
    async apagacontasim(_, b) {
      b.disabled = true;
      const id = CT.ativa,
        outros = new Set(CT.l.filter(c => c.id !== id).flatMap(c => (lê(c.id === 'eu' ? CH : CH + '-' + c.id, {}).clipes || []).map(x => x.id))),
        cl = [...U.clipes];
      try {
        await Loja.apagaConta(id);
        localStorage.removeItem('turma-ass-ret-' + id);
        for (const c of cl) if (c.fic && !outros.has(c.id)) await Loja.apagaK('k' + c.id).catch(() => {});
        localStorage.removeItem(chave());
        CT.l = CT.l.filter(c => c.id !== id);
        CT.ativa = '';
        guardaCT();
        abreConta();
        NC = {
          novo: false,
          tipo: 'atleta'
        };
        fecha();
        if (rota() === 'conta') render(true);else vai('conta');
        aviso('Conta apagada.');
      } catch {
        b.disabled = false;
        $('#aerr').textContent = 'Não foi possível apagar. Vê a ligação à internet e tenta de novo.';
      }
    }
  };
  document.addEventListener('click', e => {
    var _ref2;
    const a = e.target.closest('a[href^="#"]');
    if (a) navs++;
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'treinar' || b.dataset.act === 'ir') navs++;
    (_ref2 = A[b.dataset.act] || Treino.A[b.dataset.act] || Avisos.A[b.dataset.act] || Aval.A[b.dataset.act] || Social.A[b.dataset.act] || Treinador.A[b.dataset.act] || Desenho.A[b.dataset.act] || Regras.A[b.dataset.act] || Clube.A[b.dataset.act] || Pro.A[b.dataset.act] || Escola.A[b.dataset.act] || Extras.A[b.dataset.act] || Conquistas.A[b.dataset.act]) === null || _ref2 === void 0 || _ref2(b.dataset.v, b);
  });
  const DIN = t => t.inputMode === 'numeric' && t.id !== 'pdia' && (t.id === 'ppv' || t.closest('[data-form=pdados],[data-form=ppro]'));
  document.addEventListener('input', e => {
    const t = e.target;
    if (DIN(t) && /^[\d\s.]+$/.test(t.value)) {
      const d = t.value.slice(0, t.selectionStart).replace(/\D/g, '').length,
        v = num(t.value.replace(/\D/g, ''));
      if (v !== t.value) {
        t.value = v;
        let i = 0,
          n = 0;
        while (n < d && i < v.length) if (/\d/.test(v[i++])) n++;
        t.setSelectionRange(i, i);
      }
    }
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'vq') {
      V.q = t.value;
      V.n = 40;
      refaz();
    } else if (t.id === 'nota') {
      U.notas[t.dataset.m] = t.value;
      guarda();
    } else {
      var _Treinador$input, _Treinador2;
      Treino.input(t);
      Social.input(t);
      (_Treinador$input = (_Treinador2 = Treinador).input) === null || _Treinador$input === void 0 || _Treinador$input.call(_Treinador2, t);
    }
  });
  document.addEventListener('change', e => {
    var _Treinador$muda, _Treinador3;
    if (e.target.id === 'cfv') {
      const f = e.target.files[0];
      if (f) {
        const mau = f.type && !f.type.startsWith('video/');
        CL = mau ? null : f;
        $('#cerr').textContent = mau ? 'Isso não é um vídeo.' : '';
        $('#cfl b').textContent = mau ? 'Escolher ou filmar vídeo' : f.name;
      }
      return;
    }
    Extras.muda(e.target);
    Clube.muda(e.target);
    Treino.muda(e.target);
    Social.muda(e.target);
    (_Treinador$muda = (_Treinador3 = Treinador).muda) === null || _Treinador$muda === void 0 || _Treinador$muda.call(_Treinador3, e.target);
  });
  document.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target.dataset.form;
    if (f === 'ppro') return Pro.guarda(e.target);
    if (Aval.envia(f, e.target) || Clube.envia(f, e.target) || Escola.envia(f, e.target)) return;
    if (f === 'entrada') return entrar(e.target);
    if (f === 'completa') return completar(e.target);
    if (f === 'npasse') return mudarPasse(e.target);
    if (f === 'rdenuncia') return Regras.envia(e.target);
    if (f === 'meusdados') return guardaDados(e.target);
    if (f === 'conta') {
      const n = $('#kn').value.trim().replace(/\s+/g, ' ');
      if (!n) {
        $('#kerr').textContent = 'Falta o teu nome.';
        $('#kn').focus();
        return;
      }
      if (Loja.modo === 'local') {
        const id = CT.l.some(c => c.id === 'eu') ? 'c' + Date.now().toString(36) : 'eu';
        CT.l.push({
          id,
          nome: n,
          tipo: NC.tipo,
          clube: $('#kc').value.trim(),
          q: hoje()
        });
        CT.ativa = id;
        try {
          guardaCT();
        } catch {
          CT.l.pop();
          CT.ativa = '';
          $('#kerr').textContent = 'Este telefone não deixou guardar a conta. Vê se tens espaço.';
          return;
        }
        abreConta();
      }
      U.nome = n;
      guarda();
      if (Loja.modo !== 'sem' && Loja.modo !== 'liga') Loja.mexe('social', Loja.uid, d => {
        d.nome = n;
        d.tipo = Loja.dono ? 'treinador' : 'atleta';
      }).catch(() => {});
      NC.novo = false;
      LV.n = null;
      vai('inicio');
      aviso(`Conta criada, ${n.split(' ')[0]}.`);
    } else if (f === 'descreve') {
      var _POR$v$tx;
      const v = e.target.dataset.id,
        x = $('#dz').value.trim(),
        t = {
          ...Loja.plano.textos
        };
      if (x && x !== ((_POR$v$tx = POR[v].tx) === null || _POR$v$tx === void 0 ? void 0 : _POR$v$tx.diz)) t[v] = x;else delete t[v];
      Loja.poe('plano', 'textos', t).then(() => {
        fecha();
        manter();
        aviso('Descrição guardada.');
      }, () => {
        $('#derr').textContent = 'Não ficou guardada. Tenta de novo.';
      });
    } else if (f === 'clipe') {
      if (!CL) {
        $('#cerr').textContent = 'Escolhe primeiro o vídeo.';
        return;
      }
      const id = Date.now(),
        t = $('#ct').value.trim(),
        m = e.target.dataset.m || '',
        b = $('.go', e.target);
      b.disabled = true;
      b.textContent = 'A guardar';
      Loja.guardaK('k' + id, CL).then(() => {
        CL = null;
        U.clipes.unshift({
          id,
          fic: 1,
          t: t || 'Vídeo de ' + new Date().toLocaleDateString('pt-PT', {
            day: 'numeric',
            month: 'long'
          }),
          m
        });
        guarda();
        if ($('#folha').open) fecha();
        manter();
        aviso('Vídeo guardado.');
      }, () => {
        b.disabled = false;
        b.textContent = 'Guardar vídeo';
        $('#cerr').textContent = 'O telefone não deixou guardar. Vê se tens espaço livre.';
      });
    } else if (f === 'local') {
      const g = i => $('#' + i).value.trim(),
        n = g('ln'),
        u = g('lu'),
        id = e.target.dataset.id;
      if (!n) {
        $('#lerr').textContent = 'Falta o nome do local.';
        $('#ln').focus();
        return;
      }
      if (u && !eLink(u)) {
        $('#lerr').textContent = 'O link do mapa tem de começar por https://';
        $('#lu').focus();
        return;
      }
      const b = $('#folha .go');
      b.disabled = true;
      (() => {
        const a = locais().find(l => l.id === id),
          c = u && !LF.tem ? Mapa.lê(u) : null,
          pos = LF.tem ? LF.v : c || (a && Mapa.certo(a) ? a : null),
          d = {
            nome: n,
            tipo: g('lt'),
            zona: g('lz'),
            quando: g('lq'),
            piso: g('lp'),
            linhas: g('ll'),
            nota: g('lo'),
            url: u,
            videos: (a === null || a === void 0 ? void 0 : a.videos) || []
          };
        if (pos) {
          d.lat = +pos.lat.toFixed(6);
          d.lng = +pos.lng.toFixed(6);
          d.aprox = !LF.tem && !c && !!(a !== null && a !== void 0 && a.aprox);
        }
        const por = a ? a.por : Loja.modo === 'local' && !Loja.dono ? CT.ativa || 'eu' : '';
        if (por) d.por = por;
        G.v = null;
        return Loja.local(id || 'l' + Date.now().toString(36), d);
      })().then(() => {
        fecha();
        manter();
        aviso('Local guardado.');
      }, () => {
        b.disabled = false;
        $('#lerr').textContent = 'Não ficou guardado. Vê a ligação e tenta de novo.';
      });
    } else if (f === 'cola' || f === 'rnota') Treino.envia(f, e.target);else if (['spost', 'sresp', 'saval', 'perfil'].includes(f)) Social.envia(f, e.target);else Treinador.envia(f, e.target);
  });
  Conquistas.liga({
    U,
    MN,
    PROVAS,
    provaDe,
    obrig,
    etiquetas,
    seguidas,
    hoje,
    num,
    ic,
    cab,
    folha,
    topoF,
    fecha,
    vai,
    grava,
    cor
  });
  medProntas = true;
  if (Conquistas.ve().mudou) grava();
  Treino.liga({
    U,
    $,
    $$,
    esc,
    norm,
    num,
    ic,
    foto,
    cab,
    render,
    manter,
    vai,
    aviso,
    folha,
    topoF,
    fecha,
    cinema,
    botao,
    guarda,
    hoje,
    eLink,
    MN,
    POR,
    NIVEIS,
    CATS: TODAS,
    prova,
    obrig: () => obrig(prova()),
    lista: n => lista(n, prova())
  });
  Pro.liga({
    $,
    esc,
    ic,
    num,
    cab,
    folha,
    topoF,
    fecha,
    aviso,
    manter,
    rota,
    vai,
    MN,
    PROVAS,
    obrig,
    U,
    pega,
    seguintes,
    manobrasDe,
    etiquetas,
    foto
  });
  Escola.liga({
    $,
    esc,
    ic,
    norm,
    cab,
    folha,
    topoF,
    fecha,
    aviso,
    manter,
    U,
    guarda,
    guardaCT,
    conta,
    eueu
  });
  Clube.liga({
    U,
    $,
    esc,
    ic,
    num,
    cab,
    folha,
    topoF,
    fecha,
    aviso,
    manter,
    rota,
    eLink,
    vai,
    novoAtleta: () => Treinador.A.atleta(''),
    fotos: retratos
  });
  Aval.liga({
    $,
    esc,
    ic,
    cab,
    folha,
    topoF,
    fecha,
    aviso,
    manter,
    rota,
    vai,
    U,
    NIVEIS
  });
  Avisos.liga({
    $,
    esc,
    ic,
    cab,
    aviso,
    manter,
    rota,
    vai,
    U,
    guarda,
    hoje,
    POR,
    obrig,
    seguintes,
    conta
  });
  Extras.liga({
    $,
    aviso,
    manter,
    vai,
    rota,
    fecha
  });
  Regras.liga({
    $,
    esc,
    ic,
    cab,
    folha,
    topoF,
    fecha,
    aviso,
    manter,
    vai,
    rota,
    tela,
    comandos
  });
  Social.liga({
    lista,
    meuNivel,
    CATS: TODAS,
    U,
    $,
    $$,
    esc,
    norm,
    lig,
    ic,
    avatar,
    cab,
    render,
    manter,
    vai,
    aviso,
    folha,
    topoF,
    fecha,
    rota,
    tela,
    comandos,
    hidrata,
    vivo,
    guarda,
    redesASS,
    eLink,
    idYT,
    MN,
    POR,
    seguintes,
    cartaoCriador,
    conta,
    contas: () => CT.l,
    etapa: i => Treino.etapa(i),
    miniatura: i => foto(i, 0),
    mudaNome(n) {
      U.nome = n;
      if (conta()) {
        conta().nome = n;
        try {
          guardaCT();
        } catch {}
      }
      guarda();
    }
  });
  Treinador.liga({
    diz,
    cinema,
    dizNome(n) {
      U.nome = n;
      guarda();
    },
    $,
    $$,
    esc,
    norm,
    lig,
    ic,
    render,
    manter,
    vai,
    aviso,
    tela,
    comandos,
    manda,
    tocar,
    hidrata,
    MN,
    obrig,
    lista,
    seguintes,
    prova,
    CATS: TODAS,
    NIVEIS,
    POR,
    avatar,
    contas: () => CT.l,
    folha,
    topoF,
    fecha,
    rota,
    idYT,
    eLink,
    pega,
    cab,
    U,
    T: () => T,
    CANAL
  });
  (_window$claude = window.claude) === null || _window$claude === void 0 || (_window$claude = _window$claude.hot) === null || _window$claude === void 0 || (_window$claude$snapsh = _window$claude.snapshot) === null || _window$claude$snapsh === void 0 || _window$claude$snapsh.call(_window$claude, () => ({
    V,
    F,
    T: Treinador.estado()
  }));
  if (Loja.fora) {
    Nuvem.quandoAval(() => {
      var _document$activeEleme, _document$activeEleme2;
      Treino.aplica();
      if (!$('dialog[open]') && !((_document$activeEleme = document.activeElement) !== null && _document$activeEleme !== void 0 && (_document$activeEleme2 = _document$activeEleme.matches) !== null && _document$activeEleme2 !== void 0 && _document$activeEleme2.call(_document$activeEleme, 'input,textarea,select')) && !vivo()) manter();
    });
    Nuvem.quandoProgresso(() => U, m => {
      var _document$activeEleme3, _document$activeEleme4;
      const t = U.treino;
      for (const k in U) delete U[k];
      Object.assign(U, {
        nome: '',
        ap: {},
        fav: [],
        clipes: [],
        notas: {},
        dias: [],
        vista: 'cartao'
      }, m, t ? {
        treino: t
      } : {});
      try {
        localStorage.setItem(chave(), JSON.stringify(U));
      } catch {}
      Treino.aplica();
      if (!$('dialog[open]') && !((_document$activeEleme3 = document.activeElement) !== null && _document$activeEleme3 !== void 0 && (_document$activeEleme4 = _document$activeEleme3.matches) !== null && _document$activeEleme4 !== void 0 && _document$activeEleme4.call(_document$activeEleme3, 'input,textarea,select')) && !$('[data-form=completa]') && !vivo()) manter();
    });
    Nuvem.quandoSai(() => {
      var _conta9, _conta0;
      NC = {
        ...NC,
        m: 'entra',
        email: ((_conta9 = conta()) === null || _conta9 === void 0 ? void 0 : _conta9.email) || ((_conta0 = conta()) === null || _conta0 === void 0 ? void 0 : _conta0.nome) || ''
      };
      CT.ativa = '';
      guardaCT();
      abreConta();
      vai('conta');
      render(true);
      aviso('Entra outra vez na tua conta.');
    });
    if (Loja.naNuvem) Nuvem.sincroniza().catch(() => {});
  }
  const start = d => {
    if (d !== null && d !== void 0 && d.V) {
      V = d.V;
      F = d.F;
      Treinador.repoe(d.T);
    }
    render();
  };
  if ((_window$claude2 = window.claude) !== null && _window$claude2 !== void 0 && (_window$claude2 = _window$claude2.hot) !== null && _window$claude2 !== void 0 && _window$claude2.ready) window.claude.hot.ready(start);else start((_window$claude3 = window.claude) === null || _window$claude3 === void 0 || (_window$claude3 = _window$claude3.hot) === null || _window$claude3 === void 0 ? void 0 : _window$claude3.data);
  voltaGoogle();
  if (Loja.fora) Nuvem.google.ve().then(m => {
    var _document$activeEleme5, _document$activeEleme6, _$1;
    if (m && $('[data-form=entrada]') && !((_document$activeEleme5 = document.activeElement) !== null && _document$activeEleme5 !== void 0 && (_document$activeEleme6 = _document$activeEleme5.matches) !== null && _document$activeEleme6 !== void 0 && _document$activeEleme6.call(_document$activeEleme5, 'input,select')) && !((_$1 = $('#kn')) !== null && _$1 !== void 0 && _$1.value)) render();
  }).catch(() => {});
  let registado = 0;
  Loja.ouvir(q => {
    var _$10, _document$activeEleme7, _document$activeEleme8, _Loja$social$Loja$uid2;
    const r = rota();
    Avisos.manda();
    const livre = r !== 't-avalia' && !(r === 't-aulas' && (_$10 = $('#st')) !== null && _$10 !== void 0 && _$10.value) && !$('dialog[open]') && !((_document$activeEleme7 = document.activeElement) !== null && _document$activeEleme7 !== void 0 && (_document$activeEleme8 = _document$activeEleme7.matches) !== null && _document$activeEleme8 !== void 0 && _document$activeEleme8.call(_document$activeEleme7, 'input,textarea,select')) && !$('[data-form=completa]') && !vivo();
    if (livre && (q === 'tudo' ? r.startsWith('k-') || ['meu-clube', 'locais', 'perfil', 'inicio', 'historico', 'lista', 'turma', 'membros', 'mensalidades', 'registo', 'denuncias', 'bloqueados', 'enviar', 'social', ...(Loja.fora ? [] : ['conta'])].includes(r) || r.startsWith('t-') : q === 'locais' ? r === 'locais' || r.startsWith('l-') : q === 'plano' ? ['lista', 'inicio'].includes(r) || /^([mc]-|prova)/.test(r) : ['atletas', 'aulas'].includes(q) ? r === 'inicio' || r === 'treino' || r.startsWith('rel-') || r.startsWith('t-') && r !== 't-corrigir' : q === 'avisos' ? ['inicio', 'avisos'].includes(r) : q === 'agenda' ? ['meu-clube', 'aulas', 'turma', 't-aulas', 'inicio', 'perfil'].includes(r) : ['convites', 'partilha'].includes(q) ? ['t-ligacoes', 't-resultados', 'treinador'].includes(r) : ['fila', 'meus', 'social'].includes(q) && r === 'videos-turma' || ['fila', 'meus'].includes(q) && r === 'inicio')) manter();
    if (!['locais', 'plano', 'atletas', 'aulas'].includes(q)) Treinador.novidade(q);
    if (['social', 'convites', 'partilha'].includes(q)) Social.novidade();
    if (Loja.naNuvem) {
      if (conta() && conta().tipo !== (Loja.dono ? 'treinador' : 'atleta')) {
        conta().tipo = Loja.dono ? 'treinador' : 'atleta';
        try {
          guardaCT();
        } catch {}
      }
      if (q === 'tudo' || q === 'social') apresenta();
    } else if (q === 'social' && Loja.modo === 'nuvem' && U.nome && !registado && ((_Loja$social$Loja$uid2 = Loja.social[Loja.uid]) === null || _Loja$social$Loja$uid2 === void 0 ? void 0 : _Loja$social$Loja$uid2.nome) !== U.nome) {
      registado = 1;
      Loja.mexe('social', Loja.uid, d => {
        d.nome = U.nome;
        d.tipo = Loja.dono ? 'treinador' : 'atleta';
      }).catch(() => {});
    }
  });
  Loja.liga();
}