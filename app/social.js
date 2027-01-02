const Social = (() => {
  let X,
    S = {
      tipo: 'treino',
      txt: '',
      f: null,
      url: '',
      video: false,
      fil: '',
      abre: {},
      est: '',
      erro: ''
    },
    P = {
      f: null,
      url: '',
      tira: false
    },
    Q = {
      txt: {},
      ver: 12
    };
  const ET = ['Não iniciado', 'A aprender', 'Com apoio', 'Consistente', 'Dominado'],
    ID = /^[\w-]{1,60}$/;
  const txt = (x, n) => typeof x === 'string' ? x.slice(0, n) : '',
    lista = x => Array.isArray(x) ? x.filter(e => e && typeof e === 'object') : [],
    quando = q => typeof q === 'string' && !isNaN(new Date(q)) ? q : '2020-01-01T00:00:00Z';
  const novo = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    agora = () => new Date().toISOString();
  const ha = q => {
    const m = Math.max(0, (Date.now() - new Date(q)) / 6e4);
    return m < 1 ? 'agora mesmo' : m < 60 ? `há ${Math.floor(m)} min` : m < 1440 ? `há ${Math.floor(m / 60)} h` : m < 2880 ? 'ontem' : m < 43200 ? `há ${Math.floor(m / 1440)} dias` : new Date(q).toLocaleDateString('pt-PT', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };
  const segura = f => typeof f === 'string' && (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(f) || /^\/_blob\/[\w.-]+$/.test(f)) ? f : typeof f === 'string' && Loja.naNuvem && f.startsWith('sb/') ? Nuvem.foto(f) : '';
  const doc = u => Loja.social[u] || {},
    foto = u => segura(doc(u).foto);
  const nomeDe = u => {
    var _X$contas$find;
    return txt(doc(u).nome, 60) || ((_X$contas$find = X.contas().find(c => c.id === u)) === null || _X$contas$find === void 0 ? void 0 : _X$contas$find.nome) || 'Alguém da turma';
  };
  const eu = () => Loja.uid,
    tenho = () => !!X.U.nome && (Loja.modo === 'nuvem' || Loja.modo === 'local' && !!X.conta());
  const contas = () => {
    const g = {};
    if (!Loja.naNuvem) X.contas().filter(c => c.tipo === 'atleta' && !c.nuvem).forEach(c => g[c.id] = c.nome);
    if (Loja.modo === 'nuvem') for (const u in Loja.social) if (u !== eu() && ID.test(u) && !Regras.bloq(u) && doc(u).nome) g[u] = txt(doc(u).nome, 60);
    return g;
  };
  const CARGO = 'Administrador e desenvolvedor',
    cargo = u => Loja.naNuvem && Nuvem.manda(u) ? CARGO : doc(u).tipo === 'treinador' ? 'Treinador' : 'Atleta';
  const av = (u, c = '') => X.avatar(nomeDe(u), c, foto(u)),
    quem = u => `<a class="autor" href="#s-${u}">${av(u)}<span><b>${X.esc(nomeDe(u))}</b>`;
  const semConta = t => `<div class="cx"><h2>${t}</h2><p style="margin:6px 0 14px">Precisas de uma conta, para os outros saberem quem és.</p><a class="btn go" href="#conta">Criar conta</a></div>`;
  const soAqui = () => Loja.modo === 'local' ? '<p class="nota-l">Por agora, nesta app só aparecem as contas criadas neste telefone.</p>' : '';
  const docs = () => Object.keys(Loja.social).filter(u => ID.test(u) && !Regras.bloq(u));
  const posts = () => docs().flatMap(u => lista(doc(u).posts).filter(p => ID.test(p.id)).map(p => ({
    ...p,
    u,
    x: txt(p.x, 1000),
    q: quando(p.q)
  }))).sort((a, b) => a.q < b.q ? 1 : -1);
  const respostas = () => {
    const g = {};
    for (const u of docs()) for (const r of lista(doc(u).resp)) {
      var _r$p, _g$_r$p;
      if (ID.test(r.id) && ID.test(r.p)) ((_g$_r$p = g[_r$p = r.p]) !== null && _g$_r$p !== void 0 ? _g$_r$p : g[_r$p] = []).push({
        ...r,
        u,
        x: txt(r.x, 600),
        q: quando(r.q)
      });
    }
    for (const k in g) g[k].sort((a, b) => a.q < b.q ? -1 : 1);
    return g;
  };
  const media = p => p.k === 'foto' && (p.asset || p.fic) ? `<img class="pfoto" data-foto="${p.id}" alt="Fotografia de ${X.esc(nomeDe(p.u))}">` : p.k === 'video' && (p.asset || p.fic) ? X.tela('', `${nomeDe(p.u)}`, p.id) + X.comandos : '';
  const apP = p => p.u === eu() ? `<button class="apg" data-act="sapaga" data-v="${p.u}|${p.id}">${X.ic('lixo')}Apagar</button>` : `<button class="ico" data-act="sapaga" data-v="${p.u}|${p.id}" aria-label="Apagar publicação de ${X.esc(nomeDe(p.u))}">${X.ic('lixo')}</button>`;
  function cartao(p, R) {
    const r = R[p.id] || [],
      tudo = S.abre[p.id],
      v = tudo ? r : r.slice(-2),
      posso = p.u === eu() || Loja.admin;
    return `<article class="cx post" id="p-${p.id}"><div class="entre">${quem(p.u)}<small>${cargo(p.u) === 'Atleta' ? '' : cargo(p.u) + ', '}${ha(p.q)}</small></span></a>${p.t === 'duvida' ? '<span class="tag duv">Dúvida</span>' : ''}${posso && p.u !== eu() ? apP(p) : ''}${Regras.mais(p.u, 'publicacao', p.id)}</div>
 ${p.x ? `<p class="ptxt">${X.esc(p.x)}</p>` : ''}${media(p)}${p.u === eu() ? apP(p) : ''}
 <div class="resps">${r.length > v.length ? `<button class="link" data-act="stodas" data-v="${p.id}">Ver as ${r.length} respostas</button>` : ''}${v.map(x => `<div class="resp">${av(x.u)}<div><b>${X.esc(nomeDe(x.u))}</b> <small>${ha(x.q)}</small><p>${X.esc(x.x)}</p></div>${x.u === eu() || Loja.admin ? `<button class="ico" data-act="sapagar" data-v="${x.u}|${x.id}" aria-label="Apagar resposta de ${X.esc(nomeDe(x.u))}">${X.ic('lixo')}</button>` : Regras.mais(x.u, 'resposta', x.id)}</div>`).join('')}</div>
 ${tenho() ? `<form class="responde" data-form="sresp" data-p="${p.id}"><input aria-label="Responder a ${X.esc(nomeDe(p.u))}" placeholder="${p.t === 'duvida' ? 'Ajuda com uma resposta' : 'Escreve uma resposta'}" maxlength="600" autocomplete="off" data-resp="${p.id}" value="${X.esc(Q.txt[p.id] || '')}"><button class="btn">Responder</button></form>` : ''}</article>`;
  }
  function feed() {
    const R = respostas(),
      l = posts().filter(p => !S.fil || p.t === S.fil);
    if (!l.length) return `<div class="cx"><h2>${S.fil === 'duvida' ? 'Ainda não há dúvidas' : 'Ainda não há partilhas'}</h2><p class="sub">Mostra o teu treino ou pergunta o que te está a custar.</p></div>`;
    return l.slice(0, Q.ver).map(p => cartao(p, R)).join('') + (l.length > Q.ver ? '<button class="btn cheio" style="margin-top:14px" data-act="smais">Mostrar mais</button>' : '');
  }
  function compor() {
    if (Loja.modo === 'liga') return '<p class="sub">A ligar à turma.</p>';
    if (Loja.modo === 'sem') return `<div class="cx"><p>${Loja.espera ? 'A tua conta ainda não está na turma. Quando o administrador a aceitar, vês e escreves aqui.' : 'A tua conta pode ver, mas ainda não pode publicar. Pede acesso ao treinador.'}</p></div>`;
    if (!tenho()) return semConta('Entra na conversa');
    if (S.est) return `<div class="cx" role="status"><h2>${S.est}</h2><p class="sub">Não feches a app.</p><div class="barrap"><i id="sbar" style="width:15%"></i></div></div>`;
    return `<form class="cx form comp" data-form="spost"><div class="tipos" role="group" aria-label="O que queres partilhar">${[['treino', 'O meu treino'], ['duvida', 'Uma dúvida']].map(([k, t]) => `<button type="button" data-act="stipo" data-v="${k}" aria-pressed="${S.tipo === k}">${t}</button>`).join('')}</div>
 <div class="cxt">${av(eu())}<textarea id="stx" rows="2" maxlength="1000" aria-label="Texto" placeholder="${S.tipo === 'duvida' ? 'O que te está a custar? Quem souber responde.' : 'Como correu o treino?'}">${X.esc(S.txt)}</textarea></div>
 ${S.f ? `<div class="previa">${S.video ? `<video src="${S.url}" controls playsinline muted></video>` : `<img src="${S.url}" alt="A fotografia escolhida">`}<button type="button" class="btn" data-act="stiraf">Tirar</button></div>` : ''}
 <div class="cfim">${S.f ? '' : `<label class="btn" for="sfoto">${X.ic('imagem')}Foto</label><label class="btn" for="svideo">${X.ic('clipe')}Vídeo</label>`}<button class="btn go">${S.tipo === 'duvida' ? 'Perguntar' : 'Partilhar'}</button></div><input type="file" id="sfoto" accept="image/*" class="so-leitor"><input type="file" id="svideo" accept="video/*" class="so-leitor"><p class="err" id="serr2" role="alert">${X.esc(S.erro)}</p></form>`;
  }
  const vista = () => `<div style="padding:20px 0 12px"><h1 tabindex="-1">Social</h1><p class="sub">Treinos, fotos e dúvidas da turma.</p></div>${Regras.falta() ? Regras.pede() : corpoS()}`;
  const corpoS = () => `${soAqui()}<div id="scomp">${compor()}</div>
 <div class="fichas" style="margin-block:16px 4px" role="group" aria-label="Filtrar">${[['', 'Tudo'], ['duvida', 'Dúvidas'], ['treino', 'Treinos']].map(([k, t]) => `<button class="ficha" data-act="sfil" data-v="${k}" aria-pressed="${S.fil === k}">${t}</button>`).join('')}</div><div id="feed">${feed()}</div><p class="credito" style="margin-top:16px">Respeita os outros. Podes apagar o que publicaste. O administrador pode apagar o que não devia estar aqui. Se aparecer alguém com menos de 18 anos, pede primeiro autorização a quem é responsável. ${Loja.naNuvem ? '<a href="#regras-uso">Regras de uso</a>' : ''}</p>`;
  const pintaC = () => {
      const c = X.$('#scomp');
      if (c) c.innerHTML = compor();
    },
    pintaF = () => {
      const f = X.$('#feed');
      if (f) {
        f.innerHTML = feed();
        mostra();
      }
    };
  async function mostra() {
    for (const i of X.$$('img[data-foto]:not([src])')) {
      const e = Loja.acha(i.dataset.foto),
        u = e && (await Loja.fonte(e).catch(() => ''));
      if (u && i.isConnected) i.src = u;else if (i.isConnected) i.replaceWith(Object.assign(document.createElement('p'), {
        className: 'sub',
        textContent: 'Esta fotografia já não está guardada.'
      }));
    }
    X.hidrata();
  }
  const imagem = (f, lado, quadrada) => new Promise((ok, er) => {
    const u = URL.createObjectURL(f),
      i = new Image();
    i.onerror = () => {
      URL.revokeObjectURL(u);
      er({
        code: 'imagem'
      });
    };
    i.onload = () => {
      let w = i.naturalWidth,
        h = i.naturalHeight,
        x = 0,
        y = 0;
      if (quadrada) {
        const l = Math.min(w, h);
        x = (w - l) / 2;
        y = (h - l) / 3;
        w = h = l;
      }
      const k = Math.min(1, lado / Math.max(w, h)),
        c = document.createElement('canvas');
      c.width = Math.round(w * k);
      c.height = Math.round(h * k);
      c.getContext('2d').drawImage(i, x, y, w, h, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      c.toBlob(b => b ? ok(b) : er({
        code: 'imagem'
      }), 'image/jpeg', .84);
    };
    i.src = u;
  });
  const larga = () => {
    if (S.url) URL.revokeObjectURL(S.url);
    S.f = null;
    S.url = '';
  };
  const erro = x => (x === null || x === void 0 ? void 0 : x.code) === 'imagem' ? 'Não consegui abrir esta fotografia. Escolhe outra, em JPG ou PNG.' : Loja.erro(x);
  async function publica() {
    S.txt = X.$('#stx').value.trim();
    if (!S.txt && !S.f) {
      S.erro = 'Escreve alguma coisa ou junta uma foto ou um vídeo.';
      return pintaC();
    }
    if (S.tipo === 'duvida' && !S.txt) {
      S.erro = 'Escreve a tua dúvida, para os outros te poderem ajudar.';
      return pintaC();
    }
    S.erro = '';
    let g = null;
    try {
      const p = {
        id: novo(),
        t: S.tipo,
        x: S.txt,
        q: agora()
      };
      if (S.f) {
        S.est = S.video ? 'A preparar o vídeo' : 'A preparar a fotografia';
        pintaC();
        let b;
        if (S.video) {
          const v = await Loja.abre(S.f),
            d = v.duration;
          URL.revokeObjectURL(v.src);
          b = (await Loja.prepara(S.f, 0, Math.min(60, d), d, k => {
            const i = X.$('#sbar');
            if (i) i.style.width = 15 + k * 70 + '%';
          })).f;
        } else b = await imagem(S.f, 1280);
        g = await Loja.guardaF(p.id, b);
        Object.assign(p, g, {
          k: S.video ? 'video' : 'foto'
        });
      }
      await Loja.mexe('social', eu(), d => {
        d.nome = X.U.nome;
        d.tipo = Loja.dono ? 'treinador' : 'atleta';
        d.posts = [p, ...lista(d.posts)].slice(0, 100);
      });
      larga();
      Object.assign(S, {
        txt: '',
        est: '',
        fil: ''
      });
      if (X.rota() === 'social') X.manter();
      X.aviso(p.t === 'duvida' ? 'A tua dúvida está na Social.' : 'Partilhado na Social.');
    } catch (x) {
      if (g) Loja.apagaF(g).catch(() => {});
      S.est = '';
      S.erro = erro(x);
      pintaC();
    }
  }
  const videos = () => docs().flatMap(u => lista(doc(u).videos).filter(v => ID.test(v.id)).map(v => ({
    ...v,
    u,
    m: txt(v.m, 80),
    nota: txt(v.nota, 400),
    q: quando(v.q)
  }))).sort((a, b) => a.q < b.q ? 1 : -1);
  const avals = id => docs().map(u => {
    var _doc$aval;
    return {
      u,
      ...(((_doc$aval = doc(u).aval) === null || _doc$aval === void 0 ? void 0 : _doc$aval[id]) || {})
    };
  }).filter(a => [1, 2, 3, 4].includes(a.e)).map(a => ({
    ...a,
    x: txt(a.x, 300)
  }));
  const junto = l => {
    const n = [1, 2, 3, 4].map(e => l.filter(a => a.e === e).length);
    return n.indexOf(Math.max(...n)) + 1;
  };
  const opiniao = (l, id) => l.length ? `<p class="opin">A turma diz: <b>${ET[junto(l)]}</b> <small>${l.length} avaliaç${l.length === 1 ? 'ão' : 'ões'}</small></p>${l.filter(a => a.x).map(a => `<div class="resp">${av(a.u)}<div><b>${X.esc(nomeDe(a.u))}</b> <small>${ET[a.e]}</small><p>${X.esc(a.x)}</p></div>${id ? Regras.mais(a.u, 'avaliacao', id) : ''}</div>`).join('')}` : '<p class="sub" style="margin-top:10px">Ainda sem avaliações da turma.</p>';
  const tocaV = v => {
    const y = v.link && X.eLink(v.link) && X.idYT(v.link);
    return v.asset || v.fic || y ? X.tela(y || '', v.m, y ? '' : v.id) + X.comandos : v.link && X.eLink(v.link) ? `<a class="btn" href="${X.esc(v.link)}" target="_blank" rel="noopener">Abrir o vídeo</a>` : '';
  };
  function avaliaV(v) {
    const l = avals(v.id),
      m = l.find(a => a.u === eu());
    return `${opiniao(l, v.id)}${tenho() && Loja.modo !== 'sem' ? `<form class="form" data-form="saval" data-p="${v.id}" style="margin-top:12px"><fieldset><legend>Como lhe sai?</legend><div class="etq">${[1, 2, 3, 4].map(e => `<label><input type="radio" name="e-${v.id}" value="${e}"${(m === null || m === void 0 ? void 0 : m.e) === e ? ' checked' : ''}><span>${ET[e]}</span></label>`).join('')}</div></fieldset><input aria-label="Um conselho para ${X.esc(nomeDe(v.u))}" placeholder="Um conselho (opcional)" maxlength="300" autocomplete="off" value="${X.esc((m === null || m === void 0 ? void 0 : m.x) || '')}"><p class="err" role="alert"></p><button class="btn go">${m ? 'Mudar a avaliação' : 'Avaliar'}</button></form>` : ''}`;
  }
  function paraAvaliar() {
    if (Regras.falta()) return `<section class="sec">${Regras.pede()}</section>`;
    const l = videos().filter(v => v.u !== eu());
    return `<section class="sec"><h2>Avalia os vídeos da turma</h2><p class="sub">Vê a passagem e diz em que ponto está.</p>${tenho() ? '' : '<p style="margin-top:8px"><a href="#conta">Cria uma conta</a> para avaliares.</p>'}<div id="saval">${listaAv(l)}</div></section>`;
  }
  const apV = v => `<button class="ico" data-act="svtira" data-v="${v.u}|${v.id}" aria-label="Apagar o vídeo de ${X.esc(nomeDe(v.u))}">${X.ic('lixo')}</button>`;
  let NV = 12;
  const recebe = () => [...Loja.todos().map(e => ({
    ...e,
    u: e.uid,
    m: txt(e.m, 80),
    nota: txt(e.nota, 400),
    q: quando(e.q),
    en: 1
  })), ...posts().filter(p => p.k === 'video' && p.u !== eu()).map(p => ({
    ...p,
    m: 'Publicado na Social',
    nota: p.x
  }))].filter(v => !Regras.bloq(v.u)).sort((a, b) => a.q < b.q ? 1 : -1);
  function vRecebe() {
    const l = recebe();
    return X.cab('Vídeos da turma') + `<div style="padding-top:20px"><h1 tabindex="-1">Vídeos da turma</h1><p class="sub">Tudo o que os atletas enviaram, do mais recente para o mais antigo. Só tu, como administrador, vês esta página.</p></div>${l.slice(0, NV).map(v => {
      const c = v.en && Loja.corDe({
        uid: v.u,
        id: v.id
      });
      return `<article class="cx post"><div class="entre">${quem(v.u)}<small>${ha(v.q)}</small></span></a>${v.en ? `<span class="tag ${c ? 'feito' : ''}">${c ? 'Corrigido' : 'Por corrigir'}</span>` : ''}</div><h2 class="tv">${X.esc(v.m)}</h2>${tocaV(v)}${v.nota ? `<p class="ptxt">${X.esc(v.nota)}</p>` : ''}<div class="acoes">${v.en && !c ? `<button class="btn go" data-act="abrir" data-v="${X.esc(v.id)}">Corrigir</button>` : ''}<button class="btn" data-act="svtira" data-v="${v.u}|${X.esc(v.id)}">${X.ic('lixo')}Apagar</button></div></article>`;
    }).join('') || '<p class="cx" style="margin-top:12px">Ainda ninguém enviou vídeos.</p>'}${l.length > NV ? '<button class="btn cheio" style="margin-top:14px" data-act="svmais">Mostrar mais</button>' : ''}`;
  }
  const listaAv = l => l.length ? l.slice(0, 20).map(v => `<article class="cx post"><div class="entre">${quem(v.u)}<small>${ha(v.q)}</small></span></a>${Loja.naNuvem && Loja.admin ? apV(v) : ''}${Regras.mais(v.u, 'video', v.id)}</div><h3 style="margin:10px 0 8px">${X.esc(v.m)}</h3>${tocaV(v)}${v.nota ? `<p class="ptxt">${X.esc(v.nota)}</p>` : ''}<div id="av-${v.id}">${avaliaV(v)}</div></article>`).join('') : '<div class="cx" style="margin-top:12px"><p>Ainda ninguém mostrou um vídeo.</p></div>';
  const meusV = () => {
    const a = lista(doc(eu()).videos).filter(v => ID.test(v.id)),
      k = new Set(a.map(v => v.id));
    return [...a, ...Loja.meus.filter(e => !k.has(e.id)).map(e => ({
      ...e,
      tr: 1
    }))].sort((p, q) => p.q < q.q ? 1 : -1);
  };
  const convite = () => {
      const c = Loja.convites[eu()];
      return c !== null && c !== void 0 && c.q ? c : null;
    },
    minha = () => Loja.partilhas[eu()] || {};
  const pedido = () => {
      const c = convite();
      return c && minha().conv !== c.q ? c : null;
    },
    treinador = () => {
      const c = convite();
      return c && minha().conv === c.q && minha().aceite ? txt(c.de, 60) || 'o treinador' : '';
    };
  const faixa = () => {
    const c = (!Loja.dono || Loja.naNuvem) && tenho() && pedido();
    return c ? `<section class="pedido" aria-labelledby="pedt"><h2 id="pedt">${X.esc(txt(c.de, 60) || 'O treinador')} quer acompanhar-te</h2><p>Se aceitares, vê o teu nível nas manobras, os teus treinos e os vídeos que enviares. O administrador da turma também recebe os vídeos. Tu vês as avaliações que ele fizer, e só ele as muda. As tuas notas continuam só tuas.</p><div class="acoes"><button class="btn claro" data-act="ssim">Aceitar</button><button class="btn vidro" data-act="snao">Agora não</button></div></section>` : '';
  };
  const resultados = () => {
    const U = X.U,
      et = {};
    X.MN.forEach(m => {
      const e = X.etapa(m.id);
      if (e) et[m.id] = e;
    });
    return {
      nome: U.nome,
      et,
      dias: U.dias.slice(-120),
      treinos: (U.treinos || []).slice(0, 30).map(t => ({
        q: t.q,
        dur: t.dur,
        n: t.l.reduce((a, e) => a + e.n, 0),
        l: t.l.filter(e => e.n).slice(0, 15).map(e => [e.m, e.n, e.q]),
        ...(t.pl ? {
          pl: t.pl
        } : {})
      })),
      em: agora()
    };
  };
  let ts;
  const envia = () => Loja.mexe('partilha', eu(), d => {
    if (d.aceite) Object.assign(d, resultados());
  }).catch(() => {});
  function mudou() {
    if (!X || !treinador()) return;
    if (Loja.modo === 'local') return envia();
    clearTimeout(ts);
    ts = setTimeout(envia, 1500);
  }
  const responde = sim => {
    const c = convite();
    return Loja.mexe('partilha', eu(), d => {
      for (const k in d) delete d[k];
      Object.assign(d, {
        conv: c.q,
        aceite: sim
      }, sim ? resultados() : {
        nome: X.U.nome
      });
    }).then(() => {
      if (Loja.naNuvem) Nuvem.vê().catch(() => {}).then(() => Nuvem.vê(true)).catch(() => {});
    });
  };
  const estado = a => {
    if (!a.conta) return '';
    const c = Loja.convites[a.conta],
      p = Loja.partilhas[a.conta];
    return !c || c.a !== a.id ? 'sem' : (p === null || p === void 0 ? void 0 : p.conv) !== c.q ? 'espera' : p.aceite ? 'sim' : 'nao';
  };
  const dados = a => {
    if (estado(a) !== 'sim') return null;
    const p = Loja.partilhas[a.conta],
      et = {};
    for (const [k, v] of Object.entries(p.et || {})) if (X.POR[k] && [1, 2, 3, 4].includes(v)) et[k] = v;
    return {
      et,
      dias: (Array.isArray(p.dias) ? p.dias : []).filter(d => /^\d{4}-\d\d-\d\d$/.test(d)),
      treinos: lista(p.treinos).map(t => ({
        q: quando(t.q),
        dur: +t.dur || 0,
        n: +t.n || 0,
        l: (Array.isArray(t.l) ? t.l : []).filter(e => Array.isArray(e) && X.POR[e[0]]).slice(0, 15).map(e => [e[0], +e[1] || 0, [0, 1, 2].includes(e[2]) ? e[2] : null]),
        pl: typeof t.pl === 'string' ? t.pl : ''
      })),
      em: quando(p.em)
    };
  };
  const pede = a => Loja.poe('convites', a.conta, {
    a: a.id,
    de: X.U.nome || 'O treinador',
    q: agora()
  });
  let FE = '';
  function falta() {
    const n = X.meuNivel(),
      L = [...new Set([...X.MN.filter(m => [1, 2].includes(X.etapa(m.id))), ...X.lista(n)])].filter(m => X.etapa(m.id) < 3),
      c = e => L.filter(m => X.etapa(m.id) === e).length,
      l = FE === '' ? L : L.filter(m => X.etapa(m.id) === +FE);
    if (!L.length) return '';
    return `<section class="sec" id="falta"><h2 tabindex="-1">Por aprender</h2><p class="sub">Sai daqui quando a manobra estiver Consistente ou Dominada.</p><div class="fichas quebra" role="group" aria-label="Etapa">${[['', 'Todas', L.length], ...[2, 1, 0].map(k => [k, ET[k], c(k)])].map(([k, t, q]) => `<button class="ficha" data-act="setapa" data-v="${k}" aria-pressed="${String(k) === String(FE)}">${t} (${q})</button>`).join('')}</div>${X.CATS.map(([f, t]) => {
      const d = l.filter(m => m.fam === f).sort((a, b) => X.etapa(b.id) - X.etapa(a.id));
      return d.length ? `<h3 class="fam">${t}</h3><ul class="aprendi">${d.map(m => `<li class="item"><a href="#m-${m.id}">${X.miniatura(m.v[0][1])}<span><b>${X.esc(m.nome)}</b><small>${ET[X.etapa(m.id)]}</small></span></a></li>`).join('')}</ul>` : '';
    }).join('') || '<p class="sub">Nenhuma manobra nesta etapa.</p>'}</section>`;
  }
  const SUBM = [['avaliacoes', 'certo', 'Avaliações', 'O que o treinador disse'], ['aulas', 'agenda', 'Aulas e cursos', 'Escolhe onde vais'], ['treinador', 'link', 'Treinador', 'A tua ligação']];
  const menusA = () => `<nav class="tres" aria-label="A tua turma">${SUBM.map(([h, i, t, x]) => `<a href="#${h}">${X.ic(i)}<b>${t}</b><small>${x}</small></a>`).join('')}</nav>`;
  function vTreinador() {
    const t = treinador(),
      p = pedido();
    return X.cab('Treinador') + `<div style="padding:20px 0 4px"><h1 tabindex="-1">O teu treinador</h1></div>${p ? faixa() : ''}${t ? `<section class="cx"><h2>${X.esc(t)}</h2><p class="sub" style="margin-top:4px">A tua conta está ligada.</p><h3 style="margin-top:14px">O que o treinador vê</h3><p>O teu nível nas manobras, os teus treinos por dia e os vídeos que enviares.</p><h3 style="margin-top:14px">O que tu vês</h3><p>As avaliações e as notas de cada treino. Só o treinador as muda.</p><div class="acoes"><a class="btn go" href="#avaliacoes">Ver avaliações</a><a class="btn" href="#enviar">Mostrar vídeo</a></div><button class="link" style="margin-top:10px" data-act="ssai">Deixar de partilhar com o treinador</button></section>` : p ? '' : `<section class="cx"><h2>Ainda não tens treinador</h2><p style="margin-top:6px">${tenho() ? `Diz ao teu treinador o nome com que te inscreveste: <b>${X.esc(X.U.nome)}</b>. Ele regista-te e o pedido aparece aqui para aceitares.` : 'Cria uma conta. Depois o treinador pode enviar-te um pedido.'}</p><div class="acoes">${tenho() ? '<a class="btn" href="#enviar">Mostrar vídeo</a>' : '<a class="btn go" href="#conta">Criar conta</a>'}</div></section>`}`;
  }
  function minhaTurma(aulas) {
    const ap = X.MN.filter(m => X.etapa(m.id) >= 3).sort((a, b) => String(X.U.ap[b.id]).localeCompare(String(X.U.ap[a.id]))),
      an = X.MN.filter(m => [1, 2].includes(X.etapa(m.id))),
      t = treinador(),
      li = m => `<li class="item"><a href="#m-${m.id}">${X.miniatura(m.v[0][1])}<span><b>${X.esc(m.nome)}</b><small>${ET[X.etapa(m.id)]}</small></span></a></li>`;
    return faixa() + `<div style="padding:20px 0 4px"><h1 tabindex="-1">O que já aprendi</h1><p class="sub">${t ? `Quem te acompanha: ${X.esc(t)}.` : 'Ainda não tens treinador.'}</p></div>
 ${menusA()}
 ${aulas}
 <div class="cartoes"><div class="dado"><b>${ap.length}</b><span>aprendida${X.lig(ap.length)}</span></div><div class="dado"><b>${an.length}</b><span>a aprender</span></div></div>
 ${falta() ? '<button class="btn cheio" style="margin-top:12px" data-act="svaifalta">Ver o que falta aprender</button>' : ''}
 <section class="sec"><h2>Já aprendi</h2>${ap.length ? `<ul class="aprendi">${ap.map(li).join('')}</ul>` : '<p class="sub">Quando uma manobra te sair, toca em “Já consigo” na página dela e aparece aqui.</p>'}</section>
 ${falta()}
 ${t ? '<button class="link" style="margin-top:18px" data-act="ssai">Deixar de partilhar com o treinador</button>' : ''}`;
  }
  const bio = () => txt(doc(eu()).bio, 300);
  function editar() {
    P = {
      f: null,
      url: '',
      tira: false
    };
    X.folha(X.topoF('Editar perfil') + `<form class="form" data-form="perfil" style="margin-top:12px"><div class="pfe"><span id="pfv">${X.avatar(X.U.nome, 'gg', foto(eu()))}</span><div><label class="btn" for="pfoto">${foto(eu()) ? 'Mudar foto' : 'Carregar foto'}</label><button type="button" class="btn" data-act="ptira"${foto(eu()) ? '' : ' hidden'}>Remover foto</button></div></div><input type="file" id="pfoto" accept="image/*" class="so-leitor"><div><label for="fnome">Nome</label><input id="fnome" value="${X.esc(X.U.nome)}" maxlength="50" autocomplete="name"></div><div><label for="pbio">Biografia</label><textarea id="pbio" rows="4" maxlength="300" placeholder="Há quanto tempo patinas? O que gostas mais de fazer?">${X.esc(bio())}</textarea></div><div><label for="pclube">Clube ou escola</label><input id="pclube" list="pclubes" maxlength="60" autocomplete="off" value="${X.esc(Escola.sede())}"><datalist id="pclubes">${Escola.nomes().map(n => `<option value="${X.esc(n)}">`).join('')}</datalist></div><p class="sub">O nome, a foto e a biografia aparecem a quem usa a Social.${Loja.dono ? ' O clube de um treinador também aparece à turma.' : ''}</p><p class="err" id="perr" role="alert"></p><button class="btn go">Guardar perfil</button></form>`);
  }
  async function guardaP(f) {
    const n = X.$('#fnome').value.trim().replace(/\s+/g, ' '),
      b = X.$('#pbio').value.trim(),
      bt = f.querySelector('.go');
    if (!n) {
      X.$('#perr').textContent = 'Falta o teu nome.';
      return X.$('#fnome').focus();
    }
    bt.disabled = true;
    let nova = null;
    try {
      if (P.f) {
        const im = await imagem(P.f, 360, true);
        nova = await Loja.guardaP(im);
      }
      const velha = doc(eu()).foto;
      await Loja.mexe('social', eu(), d => {
        d.nome = n;
        d.bio = b;
        d.tipo = Loja.dono ? 'treinador' : 'atleta';
        if (nova) d.foto = nova;else if (P.tira) delete d.foto;
      });
      if ((nova || P.tira) && velha && velha !== nova) Loja.apagaP(velha).catch(() => {});
      const cl = X.$('#pclube').value.trim().replace(/\s+/g, ' ');
      if (cl !== Escola.sede()) await Escola.poe(cl);
      X.mudaNome(n);
      if (P.url) URL.revokeObjectURL(P.url);
      X.fecha();
      X.manter();
      X.aviso('Perfil guardado.');
    } catch (x) {
      if (nova) Loja.apagaP(nova).catch(() => {});
      bt.disabled = false;
      X.$('#perr').textContent = (x === null || x === void 0 ? void 0 : x.code) === 'imagem' ? erro(x) : 'Não ficou guardado. Vê a ligação ou o espaço do telefone e tenta de novo.';
    }
  }
  function pessoa(u) {
    const R = respostas(),
      l = posts().filter(p => p.u === u),
      v = videos().filter(x => x.u === u);
    return X.cab('Perfil') + `<div class="quem">${av(u, 'gg')}<div><h1 tabindex="-1">${X.esc(nomeDe(u))}</h1><p class="sub">${cargo(u)}</p>${Escola.de(u) ? `<a class="qcl" href="#k-${X.esc(u)}">${X.esc(Escola.de(u).nome)}</a>` : ''}</div></div>${txt(doc(u).bio, 300) ? `<p class="ptxt" style="margin-bottom:14px">${X.esc(txt(doc(u).bio, 300))}</p>` : ''}${u === eu() ? '<button class="btn" data-act="nome">Editar perfil</button>' : Regras.naPessoa(u)}<section class="sec"><h2>Publicações</h2><div id="feedp">${l.map(p => cartao(p, R)).join('') || '<p class="sub">Ainda não publicou nada.</p>'}</div></section>${v.length ? `<section class="sec"><h2>Vídeos para avaliar</h2><p class="sub">${v.length} vídeo${X.lig(v.length)} em <a href="#enviar">Mostra vídeo</a>.</p></section>` : ''}`;
  }
  const SOBRE = [['Aprender', 'A lista obrigatória por nível, com vídeo, descrição e passos de cada manobra.'], ['Treinar', 'Conta as passagens, escolhe o número de cones e guarda o histórico.'], ['Mostrar', 'Grava uma passagem. A turma avalia e, se tiveres treinador, ele corrige.'], ['Conversar', 'Na Social partilhas treinos e fazes perguntas a quem tem conta.'], ['Encontrar', 'O mapa mostra onde se treina e a que distância fica.'], ['Ensinar', 'O treinador regista atletas, avalia, marca aulas e corrige vídeos.']];
  const sobre = n => X.cab('Sobre a app') + `<div class="sobre"><img src="img/icone.png" width="96" height="96" alt=""><h1 tabindex="-1">Aplicativo Turma Skating ASS</h1><p>A app da Angola Slalom Series para aprender, treinar e partilhar slalom em patins em linha.</p></div>
 <section class="sec"><h2>O que podes fazer</h2><dl class="regras cx" style="margin-top:12px">${SOBRE.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
 <section class="sec"><h2>Quem a fez</h2>${X.cartaoCriador()}</section>
 <section class="sec">${X.redesASS()}</section>
 <section class="sec"><h2>Os teus dados</h2><div class="cx" style="margin-top:12px"><p>${Loja.modo === 'local' ? 'Tudo o que escreves fica neste telefone. Nada é enviado para fora. Se o trocares, usa a cópia de segurança.' : `${Loja.naNuvem ? 'O teu progresso e as tuas notas ficam neste telefone e na tua conta, e só tu os vês. O perfil, as publicações e os vídeos ficam guardados na turma.' : 'O teu progresso e as tuas notas ficam neste aparelho. O perfil, as publicações e os vídeos ficam guardados na página da turma.'} O treinador só vê os teus resultados se aceitares.`}</p>${Loja.modo === 'local' ? '<a class="btn" style="margin-top:12px" href="#copia">Cópia de segurança</a>' : ''}</div></section>
 <p style="margin-top:16px"><a href="#regras-uso">Regras de uso</a> e <a href="#privacidade">privacidade</a></p>
 <section class="sec"><h2>De onde vêm os conteúdos</h2><p style="margin-top:8px">${n} manobras com vídeos de canais do YouTube, que pertencem a quem os fez. Os níveis e os pontos seguem o livro de regras de Inline Freestyle da World Skate, de 2022. O mapa é do OpenStreetMap.</p></section>
 ${self.TURMA_VERSAO ? `<p class="credito" style="margin-top:20px">Versão ${X.esc(self.TURMA_VERSAO)}</p>` : ''}`;
  const novidades = () => {
    if (!tenho() || Regras.falta()) return false;
    const v = X.U.socv || '';
    const R = respostas();
    return posts().some(p => p.u !== eu() && p.q > v || (R[p.id] || []).some(r => r.u !== eu() && r.q > v));
  };
  const vi = () => {
    if (!tenho()) return;
    X.U.socv = agora();
    X.guarda();
  };
  const foco = p => {
    var _X$$;
    return (_X$$ = X.$(`[data-resp="${p}"]`)) === null || _X$$ === void 0 ? void 0 : _X$$.focus({
      preventScroll: true
    });
  };
  const pergunta = (t, x, act, v) => X.folha(X.topoF(t) + `<p style="margin:10px 0 16px">${x}</p><p class="err" id="sderr" role="alert"></p><div style="display:flex;gap:10px"><button class="btn" style="flex:1" data-act="fecha">Cancelar</button><button class="btn go" style="flex:1" data-act="${act}" data-v="${v}">Apagar</button></div>`);
  const A = {
    stipo(v) {
      var _X$$2;
      S.txt = X.$('#stx').value;
      S.tipo = v;
      S.erro = '';
      pintaC();
      (_X$$2 = X.$(`[data-act=stipo][data-v=${v}]`)) === null || _X$$2 === void 0 || _X$$2.focus();
    },
    stiraf() {
      S.txt = X.$('#stx').value;
      larga();
      pintaC();
    },
    sfil(v) {
      S.fil = v;
      Q.ver = 12;
      X.$$('[data-act=sfil]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
      pintaF();
    },
    smais() {
      Q.ver += 12;
      pintaF();
    },
    stodas(v) {
      S.abre[v] = true;
      const p = posts().find(p => p.id === v);
      X.$('#p-' + v).outerHTML = cartao(p, respostas());
      mostra();
    },
    sapaga(v) {
      pergunta('Apagar esta publicação?', 'Sai da Social, com a foto ou o vídeo. Não dá para recuperar.', 'sapagasim', v);
    },
    async sapagasim(v, b) {
      const [u, i] = v.split('|'),
        p = posts().find(x => x.id === i && x.u === u);
      b.disabled = true;
      try {
        await Loja.mexe('social', u, d => {
          d.posts = lista(d.posts).filter(x => x.id !== i);
        });
        if (p) Loja.apagaF(p).catch(() => {});
        X.fecha();
        X.manter();
        X.aviso('Publicação apagada.');
      } catch {
        b.disabled = false;
        X.$('#sderr').textContent = 'Não foi possível apagar. Tenta de novo.';
      }
    },
    async sapagar(v) {
      const [u, i] = v.split('|');
      let a;
      try {
        await Loja.mexe('social', u, d => {
          a = lista(d.resp).find(x => x.id === i);
          d.resp = lista(d.resp).filter(x => x.id !== i);
        });
        X.manter();
        X.aviso('Resposta apagada.', u === eu() ? 'Anular' : '', () => Loja.mexe('social', u, d => {
          d.resp = [...lista(d.resp), a];
        }).then(X.manter, () => {}));
      } catch {
        X.aviso('Não foi possível apagar. Tenta de novo.');
      }
    },
    async ssim(_, b) {
      b.disabled = true;
      try {
        await responde(true);
        X.manter();
        X.aviso('Pronto. O treinador já pode acompanhar-te.');
      } catch {
        b.disabled = false;
        X.aviso('Não ficou guardado. Tenta de novo.');
      }
    },
    async snao(_, b) {
      b.disabled = true;
      try {
        await responde(false);
        X.manter();
        X.aviso('O treinador não vê os teus resultados.');
      } catch {
        b.disabled = false;
        X.aviso('Não ficou guardado. Tenta de novo.');
      }
    },
    async ssai() {
      try {
        await responde(false);
        X.manter();
        X.aviso('Deixaste de partilhar.', 'Anular', () => responde(true).then(X.manter));
      } catch {
        X.aviso('Não ficou guardado. Tenta de novo.');
      }
    },
    svtira(v) {
      pergunta('Apagar este vídeo?', 'Sai da conta de quem o enviou, da Social e da lista de correções. Não dá para recuperar.', 'svtirasim', v);
    },
    async svtirasim(v, b) {
      const [u, i] = v.split('|');
      b.disabled = true;
      try {
        await Loja.tira(u, i);
        X.fecha();
        X.manter();
        X.aviso('Vídeo apagado.');
      } catch {
        b.disabled = false;
        X.$('#sderr').textContent = 'Não foi possível apagar. Tenta de novo.';
      }
    },
    svmais() {
      NV += 12;
      X.manter();
    },
    ptira() {
      P = {
        f: null,
        url: '',
        tira: true
      };
      X.$('#pfv').innerHTML = X.avatar(X.U.nome, 'gg');
      X.$('[data-act=ptira]').hidden = true;
    },
    setapa(v) {
      var _X$$3;
      FE = v;
      X.manter();
      (_X$$3 = X.$(`[data-act=setapa][data-v="${v}"]`)) === null || _X$$3 === void 0 || _X$$3.focus({
        preventScroll: true
      });
    },
    svaifalta() {
      X.$('#falta').scrollIntoView();
      X.$('#falta h2').focus({
        preventScroll: true
      });
    },
    nome() {
      if (tenho()) editar();else X.vai('conta');
    }
  };
  return {
    vTreinador,
    cargo,
    vRecebe,
    recebe,
    A,
    vista,
    pessoa,
    sobre,
    limpa() {
      FE = '';
      larga();
      S = {
        tipo: 'treino',
        txt: '',
        f: null,
        url: '',
        video: false,
        fil: '',
        abre: {},
        est: '',
        erro: ''
      };
      Q = {
        txt: {},
        ver: 12
      };
    },
    faixa,
    minhaTurma,
    paraAvaliar,
    meusV,
    opiniao,
    avals,
    foto,
    contas,
    estado,
    dados,
    pede,
    treinador,
    tenho,
    mudou,
    novidades,
    recentes: () => tenho() && !Regras.falta() ? posts().slice(0, 12) : [],
    bio,
    nomeDe,
    mostra,
    ET,
    liga(x) {
      X = x;
    },
    aoEntrar(r) {
      if (r === 'social' || r.startsWith('s-')) {
        mostra();
        if (r === 'social') vi();
      }
    },
    input(t) {
      if (t.id === 'stx') S.txt = t.value;
      if (t.dataset.resp) Q.txt[t.dataset.resp] = t.value;
    },
    muda(t) {
      var _t$files;
      const f = (_t$files = t.files) === null || _t$files === void 0 ? void 0 : _t$files[0];
      if (!f) return;
      if (t.id === 'sfoto' || t.id === 'svideo') {
        S.txt = X.$('#stx').value;
        larga();
        S.video = t.id === 'svideo';
        const mau = f.type && !f.type.startsWith(S.video ? 'video/' : 'image/');
        S.erro = mau ? S.video ? 'Isso não é um vídeo.' : 'Isso não é uma fotografia.' : '';
        if (!mau) {
          S.f = f;
          S.url = URL.createObjectURL(f);
        }
        pintaC();
      }
      if (t.id === 'pfoto') {
        if (f.type && !f.type.startsWith('image/')) {
          X.$('#perr').textContent = 'Isso não é uma fotografia.';
          return;
        }
        if (P.url) URL.revokeObjectURL(P.url);
        P = {
          f,
          url: URL.createObjectURL(f),
          tira: false
        };
        const i = new Image();
        i.alt = 'A nova fotografia';
        i.src = P.url;
        const s = document.createElement('span');
        s.className = 'avatar gg';
        s.append(i);
        X.$('#pfv').replaceChildren(s);
        X.$('[data-act=ptira]').hidden = false;
        X.$('#perr').textContent = '';
        t.value = '';
      }
    },
    async envia(f, el) {
      if (f === 'spost') return publica();
      if (f === 'perfil') return guardaP(el);
      if (f === 'sresp') {
        const p = el.dataset.p,
          i = el.querySelector('input'),
          x = i.value.trim();
        if (!x) return i.focus();
        const b = el.querySelector('button');
        b.disabled = true;
        try {
          await Loja.mexe('social', eu(), d => {
            d.nome = X.U.nome;
            d.tipo = Loja.dono ? 'treinador' : 'atleta';
            d.resp = [...lista(d.resp), {
              id: novo(),
              p,
              x,
              q: agora()
            }].slice(-300);
          });
          delete Q.txt[p];
          const c = posts().find(q => q.id === p),
            a = X.$('#p-' + p);
          if (c && a) {
            a.outerHTML = cartao(c, respostas());
            mostra();
            foco(p);
          }
        } catch (e) {
          b.disabled = false;
          X.aviso('A resposta não seguiu. Tenta de novo.');
        }
      }
      if (f === 'saval') {
        var _el$querySelector;
        const p = el.dataset.p,
          e = +(((_el$querySelector = el.querySelector('input:checked')) === null || _el$querySelector === void 0 ? void 0 : _el$querySelector.value) || 0),
          er = el.querySelector('.err');
        if (!e) {
          er.textContent = 'Escolhe primeiro em que ponto está.';
          return;
        }
        const x = el.querySelector('input:not([type=radio])').value.trim(),
          b = el.querySelector('button');
        b.disabled = true;
        try {
          await Loja.mexe('social', eu(), d => {
            d.nome = X.U.nome;
            d.tipo = Loja.dono ? 'treinador' : 'atleta';
            d.aval = {
              ...(d.aval || {}),
              [p]: {
                e,
                x,
                q: agora()
              }
            };
          });
          X.$('#av-' + p).innerHTML = avaliaV(videos().find(v => v.id === p));
          X.aviso('Avaliação guardada. Obrigado por ajudares.');
        } catch {
          b.disabled = false;
          er.textContent = 'Não ficou guardada. Tenta de novo.';
        }
      }
    },
    novidade() {
      var _a$matches;
      const a = document.activeElement,
        r = X.rota();
      if (a !== null && a !== void 0 && (_a$matches = a.matches) !== null && _a$matches !== void 0 && _a$matches.call(a, 'input,textarea') || X.$('dialog[open]') || X.vivo()) return;
      if (r === 'social') {
        if (Regras.falta()) return;
        X.$('#feed') ? pintaF() : X.manter();
      } else if (r === 'enviar') {
        const s = X.$('#saval');
        if (s) {
          s.innerHTML = listaAv(videos().filter(v => v.u !== eu()));
          X.hidrata();
        }
      } else if (r === 'inicio' || r === 'turma' || r === 'perfil' || r.startsWith('s-') || r.startsWith('t-a-')) X.manter();
    }
  };
})();