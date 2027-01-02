const Treinador = (() => {
  const ETAPAS = ['Não iniciado', 'A aprender', 'Com apoio', 'Consistente', 'Dominado'],
    NIVEIS = ['Iniciação', 'Intermédio', 'Avançado'];
  const RAPIDOS = ['Joelhos mais fletidos', 'Olha em frente, não para os cones', 'Pés mais juntos', 'Mantém o ritmo até ao último cone', 'Tocaste num cone, repete a passagem', 'Boa linha, continua assim'];
  const dataL = d => new Date(d + 'T12:00').toLocaleDateString('pt-PT', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }),
    hojeS = (d = new Date()) => {
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    },
    ha = n => n <= 0 ? 'hoje' : n === 1 ? 'ontem' : `há ${n} dias`,
    mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  let S = {
      sel: null,
      q: '',
      fn: '',
      t: 0,
      d: {
        et: null,
        com: []
      },
      abre: null,
      pq: '',
      an: null
    },
    X;
  const nome = a => a.nome || 'Atleta sem nome';
  const dias = q => {
    const a = new Date(q),
      b = new Date();
    return Math.round((new Date(b.getFullYear(), b.getMonth(), b.getDate()) - new Date(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);
  };
  const fila = () => Loja.porCorrigir().map(e => ({
    id: e.id,
    e,
    ha: dias(e.q),
    nota: e.nota,
    link: e.link,
    dur: e.dur,
    q: e.q
  })).sort((a, b) => a.q < b.q ? -1 : 1);
  const quem = s => ({
    nome: s.e.nome,
    truque: s.e.m,
    et: etapaDe(s.e.uid, s.e.m)
  });
  const etapaDe = (u, m) => {
    const l = Loja.todos().filter(e => e.uid === u && e.m === m && Loja.corDe(e)).sort((a, b) => a.q < b.q ? 1 : -1)[0];
    return l ? Loja.corDe(l).et : 0;
  };
  const opts = (l, v) => l.map(([k, t]) => `<option value="${k}"${String(k) === String(v) ? ' selected' : ''}>${t}</option>`).join(''),
    nvs = NIVEIS.map((x, i) => [i, x]);
  const provasOk = l => {
      const r = PROVAS.map(p => p.k).filter(k => Array.isArray(l) && l.includes(k));
      return r.length ? r : ['slalom'];
    },
    LAT = {
      D: ['Direito', 'Treina com o pé direito'],
      E: ['Esquerdo', 'Treina com o pé esquerdo']
    };
  const provaA = a => {
      const k = S.fi === a.id && a.pv.includes(S.pp) ? S.pp : a.pv.includes('slalom') ? 'slalom' : a.pv[0];
      return PROVAS.find(p => p.k === k);
    },
    listaA = (a, n) => X.lista(n, provaA(a)),
    obrigA = a => X.obrig(provaA(a)),
    nomesP = a => a.pv.map(k => PROVAS.find(p => p.k === k).n).join(', ');
  const atletas = () => Object.entries(Loja.atletas).map(([id, a]) => {
    var _a$info;
    return {
      ...a,
      id,
      nome: String(a.nome || ''),
      nv: [0, 1, 2].includes(a.nv) ? a.nv : 0,
      et: a.et || {},
      hist: a.hist || [],
      obs: a.obs || [],
      pv: provasOk(a.pv),
      lat: ['D', 'E'].includes(a.lat) ? a.lat : {
        Direito: 'D',
        Esquerdo: 'E'
      }[(_a$info = a.info) === null || _a$info === void 0 ? void 0 : _a$info.pe] || ''
    };
  }).sort((a, b) => a.nome.localeCompare(b.nome));
  const um = id => atletas().find(a => a.id === id),
    limpa = ({
      id,
      ...a
    }) => a;
  const passa = e => e >= 3;
  const feitas = (a, n) => {
    const l = listaA(a, n);
    return [l.filter(m => passa(a.et[m.id])).length, l.length];
  };
  async function guardaA(a) {
    await Loja.poe('atletas', a.id, limpa(a));
  }
  const comEtapa = (a, m, e) => ({
    ...a,
    et: {
      ...a.et,
      [m]: e
    },
    hist: [...a.hist, {
      q: new Date().toISOString(),
      m,
      e
    }].slice(-400)
  });
  function analisa(a) {
    const L = [0, 1, 2].map(n => listaA(a, n)),
      n = L.findIndex(l => l.some(m => !passa(a.et[m.id]))),
      nv = n < 0 ? 2 : n,
      prox = L.flat().find(m => !passa(a.et[m.id])),
      trab = L.flat().filter(m => a.et[m.id] > 0 && !passa(a.et[m.id]));
    const quando = m => {
        var _reverse$find;
        return (_reverse$find = [...a.hist].reverse().find(h => h.m === m.id && !h.x)) === null || _reverse$find === void 0 ? void 0 : _reverse$find.q;
      },
      parada = trab.map(m => [m, quando(m) && dias(quando(m))]).filter(x => x[1] >= 21).sort((p, q) => q[1] - p[1]);
    const g = X.CATS.map(([f, t]) => {
        const l = L.flat().filter(m => m.fam === f && a.et[m.id] !== undefined);
        return {
          t,
          n: l.length,
          v: l.length ? l.reduce((s, m) => s + a.et[m.id], 0) / l.length / 4 : 0
        };
      }).filter(x => x.n),
      ord = [...g].sort((p, q) => q.v - p.v);
    const meses = Array.from({
      length: 6
    }, (_, i) => {
      const d = new Date();
      d.setDate(1);
      d.setMonth(d.getMonth() - 5 + i);
      const k = d.getFullYear() + '-' + d.getMonth();
      const vistas = new Set();
      let c = 0;
      for (const h of a.hist) {
        const q = new Date(h.q);
        if (passa(h.e) && !vistas.has(h.m)) {
          vistas.add(h.m);
          if (q.getFullYear() + '-' + q.getMonth() === k) c++;
        }
      }
      return [d.toLocaleDateString('pt-PT', {
        month: 'short'
      }).replace('.', ''), c];
    });
    const au = aulasL().filter(x => x.dia <= hojeS() && x.nv === a.nv && x.dia >= (a.desde || '')),
      pr = au.filter(x => (x.pres || []).includes(a.id)).length;
    const v = Social.estado(a) === 'sim' ? Loja.todos().filter(e => e.uid === a.conta).sort((p, q) => p.q < q.q ? 1 : -1) : [],
      av = Object.keys(a.et).length,
      T = [];
    if (!av) T.push('Ainda sem avaliação. Abre Avaliar e marca a etapa de cada manobra para veres a análise.');else {
      const [f, t] = feitas(a, nv);
      T.push(n < 0 ? 'Completou a lista obrigatória dos três níveis.' : `Está em ${NIVEIS[nv]}, com ${f} de ${t} manobras aprovadas.`);
      if (prox) T.push(`A seguir: ${prox.nome}${a.et[prox.id] ? `, que está em ${ETAPAS[a.et[prox.id]]}` : ''}.`);
      if (ord.length > 1 && ord[0].v - ord.at(-1).v >= .15) T.push(`Mais forte em ${ord[0].t}. Precisa de mais treino em ${ord.at(-1).t}.`);
      if (parada.length) T.push(`Sem avanço há mais de três semanas: ${parada.slice(0, 3).map(([m, d]) => `${m.nome} (${d} dias)`).join(', ')}.`);
      if (nv !== a.nv && n >= 0) T.push(nv > a.nv ? `Já tem a lista de ${NIVEIS[a.nv]} completa. Podes passar para ${NIVEIS[nv]}.` : `Está na turma de ${NIVEIS[a.nv]}, mas ainda lhe faltam manobras de ${NIVEIS[nv]}.`);
    }
    if (au.length) T.push(`Esteve em ${pr} de ${au.length} aula${X.lig(au.length)} desde que entrou.`);
    return {
      T,
      g: ord,
      meses,
      v,
      nv,
      prox,
      deve: L.flat().filter(m => !passa(a.et[m.id])).slice(0, 5)
    };
  }
  const cara = (a, c = '') => X.avatar(a.nome, c, a.foto ? '' : Social.foto(a.conta)).replace('<span ', a.foto ? `<span data-fat="${a.id}" ` : '<span ');
  async function fotos() {
    for (const s of X.$$('[data-fat]:not([data-ok])')) {
      s.dataset.ok = 1;
      const a = um(s.dataset.fat),
        u = (a === null || a === void 0 ? void 0 : a.foto) && (await Loja.fonte(a.foto).catch(() => ''));
      if (!u || !s.isConnected) continue;
      const i = new Image();
      i.alt = s.classList.contains('retrato') ? 'Fotografia de ' + a.nome : '';
      i.onload = () => s.replaceChildren(i);
      i.src = u;
    }
  }
  let C = {};
  const RET = 3 / 4;
  function corte() {
    const {
        img,
        z,
        dx,
        dy
      } = C,
      W = img.naturalWidth,
      H = img.naturalHeight,
      w = Math.min(W, H * RET) / z,
      h = w / RET;
    return [(W - w) * dx, (H - h) * dy, w, h];
  }
  const traca = c => c.getContext('2d').drawImage(C.img, ...corte(), 0, 0, c.width, c.height);
  const fotoV = a => {
    var _X$$;
    return C.img ? `<canvas id="acv" width="360" height="480" role="img" aria-label="Fotografia escolhida. Arrasta para enquadrar"></canvas><div class="aj"><label for="azm">Aproximar</label><input type="range" id="azm" min="1" max="4" step="0.02" value="${C.z}"><label for="aal">Subir ou descer</label><input type="range" id="aal" min="0" max="1" step="0.01" value="${C.dy}"><p class="sub">Da cintura para cima fica melhor. Também podes arrastar a foto.</p><div class="acoes"><label class="btn" for="afoto">Trocar</label><button type="button" class="btn" data-act="afora">Remover</button></div></div>` : a.foto && !C.tira ? `<span class="retrato" data-fat="${a.id}"></span><div class="aj"><div class="acoes" style="margin-top:0"><label class="btn" for="afoto">Trocar foto</label><button type="button" class="btn" data-act="afora">Remover foto</button></div></div>` : `<label class="retrato vazio" for="afoto">${X.ic('eu')}</label><div class="aj"><label class="btn" for="afoto">${X.ic('imagem')}Carregar foto</label><p class="sub">De meio corpo, da cintura para cima.${(_X$$ = X.$('#folha')) !== null && _X$$ !== void 0 && _X$$.open ? ' Opcional.' : ''}</p></div>`;
  };
  const pintaF = () => {
    const d = X.$('#afv');
    if (!d) return;
    d.innerHTML = fotoV(um(R.v) || {});
    if (C.img) traca(X.$('#acv'));else fotos();
  };
  function escolheF(f) {
    if (!f) return;
    const er = X.$('#aterr');
    er.textContent = '';
    if (f.type && !f.type.startsWith('image/')) {
      er.textContent = 'Isso não é uma fotografia.';
      return;
    }
    const i = new Image(),
      u = URL.createObjectURL(f);
    i.onload = () => {
      if (C.u) URL.revokeObjectURL(C.u);
      C = {
        img: i,
        u,
        z: 1,
        dx: .5,
        dy: i.naturalHeight * RET > i.naturalWidth ? .15 : .5
      };
      pintaF();
    };
    i.onerror = () => {
      URL.revokeObjectURL(u);
      er.textContent = 'Não consegui abrir esta fotografia. Escolhe outra, em JPG ou PNG.';
    };
    i.src = u;
  }
  const retrato = () => new Promise((ok, er) => {
    const c = document.createElement('canvas');
    c.width = 600;
    c.height = 800;
    traca(c);
    c.toBlob(b => b ? ok(b) : er({}), 'image/jpeg', .85);
  });
  const lerF = async f => {
    try {
      return f.fic ? await Loja.leK(f.id) : await (await fetch(await Loja.fonte(f))).blob();
    } catch {
      return null;
    }
  };
  document.addEventListener('pointerdown', e => {
    if (e.target.id !== 'acv' || !C.img) return;
    const c = e.target;
    c.setPointerCapture(e.pointerId);
    let x = e.clientX,
      y = e.clientY;
    c.onpointermove = v => {
      const [,, w, h] = corte(),
        k = w / c.clientWidth,
        l = (q, d, t) => t > 1 ? Math.max(0, Math.min(1, q - d * k / t)) : q;
      C.dx = l(C.dx, v.clientX - x, C.img.naturalWidth - w);
      C.dy = l(C.dy, v.clientY - y, C.img.naturalHeight - h);
      x = v.clientX;
      y = v.clientY;
      X.$('#aal').value = C.dy;
      traca(c);
    };
    c.onpointerup = c.onpointercancel = () => {
      c.onpointermove = null;
    };
  });
  function aulasT() {
    const f = aulasL().filter(s => s.dia >= hojeS());
    return `<section class="aut"><div class="entre"><h2>Aulas</h2><a class="link" href="#t-aulas">Ver todas</a></div>${f.length ? f.slice(0, 2).map(s => `<a class="au" href="#t-aulas">${X.ic('agenda')}<span><b>${X.esc(s.t)}</b><small>${dataL(s.dia)}, ${X.esc(s.h)}. ${NIVEIS[s.nv]}</small></span>${X.ic('seta')}</a>`).join('') : '<p class="sub">Nenhuma aula marcada.</p>'}<button class="btn cheio" data-act="marcaaula">${X.ic('mais')}Marcar aula</button></section>`;
  }
  const SUBM = [['t-provas', 'meta', 'Provas', 'Avaliar e classificar'], ['t-resultados', 'rel', 'Resultados', 'Treinos da semana'], ['t-presencas', 'agenda', 'Presenças', 'Quem veio às aulas'], ['t-ligacoes', 'link', 'Ligações', 'Contas na app']];
  const menusA = () => `<nav class="tres qua" aria-label="Atletas">${SUBM.map(([h, i, t, x]) => `<a href="#${h}">${X.ic(i)}<b>${t}</b><small>${x}</small></a>`).join('')}</nav>`;
  const semA = () => '<div class="cx" style="margin-top:14px"><h2>Ainda não tens atletas</h2><p style="margin:6px 0 14px">Regista o primeiro para veres esta página cheia.</p><button class="btn go" data-act="atleta" data-v="">Registar atleta</button></div>';
  const topoS = (t, x) => `<div style="padding-top:20px"><h1 tabindex="-1">${t}</h1><p class="sub">${x}</p></div>`;
  const linhaA = (a, x, d = '') => `<a class="atl" href="#t-a-${a.id}">${cara(a)}<span><b>${X.esc(a.nome)}</b><span class="sub" style="display:block">${x}</span>${d}</span>${X.ic('seta')}</a>`,
    TR = a => linhaA(a, 'Perfil trancado até o pagamento ser validado');
  function resultadosV() {
    const l = atletas(),
      sem = new Date(Date.now() - 7 * 864e5).toISOString();
    if (!l.length) return topoS('Resultados', 'O que os atletas treinaram nos últimos sete dias.') + semA();
    const R = l.map(a => {
      if (Clube.tranca(a.id)) return {
        a,
        t: 1,
        u: ''
      };
      const d = Social.dados(a),
        tr = d ? d.treinos.filter(t => t.q >= sem) : [],
        u = d ? [...d.treinos.map(t => t.q), ...d.dias].sort().at(-1) || '' : '';
      return {
        a,
        d,
        tr,
        u,
        n: tr.reduce((s, t) => s + t.n, 0),
        av: new Set(a.hist.filter(h => h.q >= sem).map(h => h.m)).size
      };
    }).sort((p, q) => p.u < q.u ? 1 : p.u > q.u ? -1 : 0);
    const A = R.filter(r => r.d);
    return topoS('Resultados', 'O que os atletas treinaram nos últimos sete dias. Quem treinou há menos tempo aparece primeiro.') + `<div class="cartoes tresd"><div class="dado"><b>${A.filter(r => r.tr.length).length}</b><span>de ${l.length} treinaram</span></div><div class="dado"><b>${A.reduce((s, r) => s + r.tr.length, 0)}</b><span>treinos</span></div><div class="dado"><b>${A.reduce((s, r) => s + r.n, 0)}</b><span>passagens</span></div></div><div style="margin-top:10px">${R.map(({
      a,
      t,
      d,
      tr,
      u,
      n,
      av
    }) => t ? TR(a) : linhaA(a, !d ? 'Sem ligação à conta. Só aparecem as tuas avaliações.' : `${tr.length} treino${X.lig(tr.length)}, ${n} passage${n === 1 ? 'm' : 'ns'}. ${u ? 'Último dia: ' + ha(dias(u)) : 'Ainda não registou treinos'}.`, av ? `<span class="sub" style="display:block">${av === 1 ? 'Uma manobra avaliada' : av + ' manobras avaliadas'} nesta semana.</span>` : '')).join('')}</div>`;
  }
  function presencasV() {
    const l = atletas(),
      au = aulasL().filter(s => s.dia <= hojeS());
    if (!l.length) return topoS('Presenças', 'Quem veio às aulas.') + semA();
    return topoS('Presenças', au.length ? 'Conta as aulas do nível de cada atleta, desde que entrou.' : 'Ainda não houve aulas. Marca uma e assinala quem veio.') + `<div class="acoes"><a class="btn go" href="#t-aulas">${au.length ? 'Assinalar presenças' : 'Ir para as aulas'}</a></div><div style="margin-top:10px">${l.map(a => {
      if (Clube.tranca(a.id)) return TR(a);
      const m = au.filter(s => s.pres.includes(a.id) || s.nv === a.nv && s.dia >= (a.desde || '')),
        v = m.filter(s => s.pres.includes(a.id)),
        u = v.at(-1),
        k = m.length ? v.length / m.length * 100 : 0;
      return linhaA(a, m.length ? `${v.length} de ${m.length} aula${X.lig(m.length)}. ${u ? 'Última: ' + dataL(u.dia) : 'Ainda não veio'}.` : 'Ainda sem aulas neste nível.', m.length ? `<span class="barrap" style="display:block"><i style="width:${k}%"></i></span>` : '');
    }).join('')}</div>`;
  }
  const ESTL = {
    sim: ['Ligado', 'feito'],
    espera: ['À espera', 'e2'],
    nao: ['Não aceitou', 'e1'],
    sem: ['Falta o pedido', 'e1'],
    '': ['Sem conta', '']
  };
  function ligacoesV() {
    const l = atletas(),
      c = e => l.filter(a => Social.estado(a) === e).length;
    if (!l.length) return topoS('Ligações', 'A ligação entre a tua ficha e a conta do atleta.') + semA();
    return topoS('Ligações', 'Com a conta ligada, vês os treinos do atleta e ele vê as tuas avaliações.') + `<div class="cartoes tresd"><div class="dado"><b>${c('sim')}</b><span>ligado${X.lig(c('sim'))}</span></div><div class="dado"><b>${c('espera')}</b><span>à espera</span></div><div class="dado"><b>${l.length - c('sim') - c('espera')}</b><span>por ligar</span></div></div>${l.map(a => {
      const e = Social.estado(a),
        g = !a.conta && igual(a.nome, a.id),
        b = Clube.tranca(a.id) ? '' : e === 'sem' || e === 'nao' ? `<button class="btn go" data-act="pedeconta" data-v="${a.id}">${e === 'nao' ? 'Pedir de novo' : 'Enviar pedido'}</button>` : e === 'espera' ? `<button class="btn" data-act="desliga" data-v="${a.id}">Cancelar pedido</button>` : !e && g ? `<button class="btn go" data-act="ligaconta" data-v="${a.id}|${X.esc(g[0])}">Já tem conta: enviar pedido</button>` : !e ? `<button class="btn" data-act="atleta" data-v="${a.id}">Escolher a conta</button>` : '';
      return `<article class="cx lgc"><a class="pan" href="#t-a-${a.id}">${cara(a)}<span><b>${X.esc(a.nome)}</b><small>${NIVEIS[a.nv]}</small></span></a><span class="tag ${ESTL[e][1]}">${ESTL[e][0]}</span>${b ? `<div class="acoes">${b}</div>` : ''}</article>`;
    }).join('')}<section class="sec cx"><h2>Falta alguém?</h2><p class="sub" style="margin-top:4px">Envia o convite. Depois de a pessoa criar conta, liga-a aqui.</p><div class="acoes"><button class="btn" data-act="convida">${X.ic('link')}Convidar para a turma</button></div></section>`;
  }
  function turma() {
    const l = atletas(),
      pc = fila().length;
    return `<div style="padding-top:20px" class="entre"><h1 tabindex="-1">A minha turma</h1><button class="btn go" data-act="atleta" data-v="">${X.ic('mais')}Registar</button></div>
 ${menusA()}
 ${aulasT()}
 ${l.length ? `<div class="cartoes quatro"><div class="dado"><b>${l.length}</b><span>atleta${X.lig(l.length)}</span></div>${NIVEIS.map((t, i) => `<div class="dado"><b>${l.filter(a => a.nv === i).length}</b><span>${t}</span></div>`).join('')}</div>
 <div class="acoes"><a class="btn" href="#t-corrigir">${pc ? `${pc} vídeo${X.lig(pc)} por corrigir` : 'Corrigir vídeos'}</a></div>
 <div class="form" style="grid-template-columns:1fr minmax(120px,40%);margin:16px 0 6px"><input id="q" type="search" aria-label="Procurar atleta" placeholder="Procurar atleta" value="${X.esc(S.q)}"><select id="fn" aria-label="Nível">${opts([['', 'Todos'], ...nvs], S.fn)}</select></div><div id="lin">${linhas()}</div>` : '<div class="cx" style="margin-top:16px"><h2>Ainda não tens atletas</h2><p style="margin:6px 0 14px">Basta o nome e o nível. Depois avalias as manobras de cada um.</p><button class="btn go" data-act="atleta" data-v="">Registar o primeiro</button></div>'}`;
  }
  function linhas() {
    const q = X.norm(S.q),
      l = atletas().filter(a => (S.fn === '' || a.nv == S.fn) && (!q || X.norm(a.nome).includes(q)));
    return l.map(a => {
      if (Clube.tranca(a.id)) return `<a class="atl" href="#t-a-${a.id}">${cara(a)}<span><b>${X.esc(a.nome)}</b><span class="sub trs">${Clube.cadeado}Perfil trancado</span></span>${Clube.est(a.id)}</a>`;
      const [f, t] = feitas(a, a.nv);
      return `<a class="atl" href="#t-a-${a.id}">${cara(a)}<span><b>${X.esc(a.nome)}</b><span class="sub" style="display:block">${a.pv.length > 1 ? nomesP(a) + '. ' : a.pv[0] === 'slalom' ? '' : nomesP(a) + ', '}${NIVEIS[a.nv]}, ${f} de ${t} aprovadas${Social.estado(a) === 'espera' ? '. À espera que confirme' : ''}</span><span class="barrap" style="display:block"><i style="width:${t ? f / t * 100 : 0}%"></i></span></span>${X.ic('seta')}</a>`;
    }).join('') || '<p class="sub">Ninguém com este nome ou nível.</p>';
  }
  const donoDe = (n, eu) => {
    const lg = new Set(atletas().filter(x => x.id !== eu).map(x => x.conta));
    return Object.entries(Social.contas()).filter(([k, t]) => !lg.has(k) && X.norm(t).includes(X.norm(n)));
  };
  const igual = (n, eu) => donoDe(n, eu).find(([, t]) => X.norm(t.trim()) === X.norm(n.trim()));
  function ligacao(a) {
    const {
        esc
      } = X,
      e = Social.estado(a),
      c = !a.conta && igual(a.nome, a.id),
      cx = (t, x, b = '') => `<section class="sec cx"><h2>${t}</h2><p style="margin-top:6px">${x}</p>${b ? `<div class="acoes">${b}</div>` : ''}</section>`;
    if (!e) return c ? cx('Já criou conta', `${esc(c[1])} tem conta na app. Começa do zero na conta nova. Envia o pedido para veres os resultados.`, `<button class="btn go" data-act="ligaconta" data-v="${a.id}|${esc(c[0])}">Enviar pedido</button>`) : cx('Sem conta na app', 'Só tu avalias. Se criar conta mais tarde, começa do zero e podes enviar-lhe um pedido.');
    if (e === 'sem') return cx('Falta a confirmação', 'Este atleta tem conta, mas ainda não recebeu o teu pedido.', `<button class="btn go" data-act="pedeconta" data-v="${a.id}">Enviar pedido</button>`);
    if (e === 'espera') return cx('À espera que confirme', `${esc(a.nome)} vê o pedido quando entrar na conta. Depois os resultados aparecem aqui.`, `<button class="btn" data-act="desliga" data-v="${a.id}">Cancelar pedido</button>`);
    if (e === 'nao') return cx('Não aceitou', `${esc(a.nome)} preferiu não partilhar os resultados.`, `<button class="btn" data-act="pedeconta" data-v="${a.id}">Pedir de novo</button>`);
    const d = Social.dados(a),
      di2 = obrigA(a).filter(m => passa(d.et[m.id]) && !passa(a.et[m.id]));
    return di2.length ? `<section class="sec"><h2>Diz que já consegue</h2><p class="sub">Confirma depois de veres.</p>${di2.slice(0, 12).map(m => `<div class="item"><b>${esc(m.nome)}</b><button class="btn" data-act="confirmam" data-v="${a.id}|${m.id}">Confirmar</button></div>`).join('')}</section>` : '';
  }
  function resultados(a) {
    const d = Social.dados(a);
    if (!d) return '<section class="sec"><h2>Resultados do atleta</h2><p class="sub">Aparecem aqui quando a conta do atleta estiver ligada à tua. Os treinos que fizeres com ele contam na mesma.</p></section>';
    const mes = new Date(Date.now() - 30 * 864e5).toISOString(),
      tr = d.treinos.filter(t => t.q >= mes),
      di = d.dias.filter(x => x >= mes.slice(0, 10)).length,
      l = obrigA(a),
      ap = l.filter(m => passa(d.et[m.id])).length;
    return `<section class="sec"><h2>Resultados do atleta</h2><p class="sub">O que registou na própria conta. Última atualização ${ha(dias(d.em))}.</p><div class="cartoes"><div class="dado"><b>${ap}</b><span>de ${l.length} obrigatórias</span></div><div class="dado"><b>${tr.length}</b><span>treino${X.lig(tr.length)} em 30 dias</span></div><div class="dado"><b>${tr.reduce((s, t) => s + t.n, 0)}</b><span>passagens em 30 dias</span></div><div class="dado"><b>${di}</b><span>dia${X.lig(di)} de patins em 30 dias</span></div></div>${diasA(d)}</section>`;
  }
  const QUAL = ['quase tudo falhado', 'a meias', 'quase tudo limpo'];
  function diasA(d) {
    const D = {};
    for (const t of d.treinos) {
      var _hojeS, _D$_hojeS;
      if (t.q) ((_D$_hojeS = D[_hojeS = hojeS(new Date(t.q))]) !== null && _D$_hojeS !== void 0 ? _D$_hojeS : D[_hojeS] = []).push(t);
    }
    for (const x of d.dias) {
      var _D$x;
      (_D$x = D[x]) !== null && _D$x !== void 0 ? _D$x : D[x] = [];
    }
    const l = Object.keys(D).sort().reverse();
    if (!l.length) return '<p class="sub" style="margin-top:14px">Ainda não registou nenhum treino.</p>';
    const li = k => `<article class="cx diat"><h3>${dataL(k)}</h3>${D[k].map(t => `<p class="sub">Treino de ${mmss(t.dur)}, ${t.n} passage${t.n === 1 ? 'm' : 'ns'}</p>${t.l.length ? `<ul>${t.l.map(([m, n, q]) => `<li class="item"><b>${X.esc(X.POR[m].nome)}</b><span class="sub">${n}${q === null ? '' : ', ' + QUAL[q]}</span></li>`).join('')}</ul>` : ''}`).join('') || '<p class="sub">Foi patinar.</p>'}</article>`;
    return `<h3 style="margin-top:18px">Treinos por dia</h3>${l.slice(0, 3).map(li).join('')}${l.length > 3 ? `<details class="mdias"><summary>Ver mais ${Math.min(l.length - 3, 27)} dia${X.lig(Math.min(l.length - 3, 27))}</summary>${l.slice(3, 30).map(li).join('')}</details>` : ''}`;
  }
  const deveV = (a, m, i) => {
    const t = S.ag === m.id;
    return `<div class="dl"><span class="num">${i + 1}</span><span class="dn"><b>${X.esc(m.nome)}</b><small>${ETAPAS[a.et[m.id] || 0]}</small></span><button class="btn ${t ? '' : 'go'}" data-act="agora" data-v="${a.id}|${m.id}|${i}" aria-expanded="${t}" aria-label="${t ? 'Fechar' : 'Aprender agora'}: ${X.esc(m.nome)}">${t ? 'Fechar' : 'Aprender agora'}</button></div>${t ? `<div class="dv">${X.tela(m.v[0][1], m.nome)}${X.comandos}<p style="margin-top:10px">${X.esc(X.diz(m) || '')}</p><div class="acoes"><a class="btn" href="#m-${m.id}">Como se faz</a><button class="btn" data-act="vaimanobra" data-v="${a.id}|${m.id}">Avaliar</button></div></div>` : ''}`;
  };
  const analiseV = (a, z) => {
    const {
        esc
      } = X,
      mx = Math.max(1, ...z.meses.map(m => m[1]));
    return `<section class="sec"><h2>Análise</h2><ul class="leitura cx" style="margin-top:12px;padding-block:7px">${z.T.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
 <div class="cartoes tresd">${NIVEIS.map((t, i) => {
      const [f, k] = feitas(a, i);
      return `<div class="dado"><b>${k ? Math.round(f / k * 100) : 0}%</b><span>${t}<br>${f} de ${k}</span></div>`;
    }).join('')}</div></section>
 ${z.deve.length ? `<section class="sec"><h2>Manobras que deve aprender</h2><p class="sub">As próximas da lista obrigatória, por ordem.</p><ol class="deve">${z.deve.map((m, i) => `<li data-dv="${m.id}">${deveV(a, m, i)}</li>`).join('')}</ol></section>` : ''}
 ${z.g.length ? `<section class="sec"><h2>Por grupo</h2><p class="sub">Média das etapas nas manobras avaliadas.</p>${z.g.map(g => `<div style="padding:7px 0"><span class="entre"><b>${g.t}</b><span class="sub">${Math.round(g.v * 100)}%, ${g.n} manobra${X.lig(g.n)}</span></span><div class="barrap"><i style="width:${g.v * 100}%"></i></div></div>`).join('')}</section>
 <section class="sec"><h2>Evolução</h2><p class="sub">Manobras aprovadas em cada mês.</p><div class="meses">${z.meses.map(([m, c]) => `<div><b>${c}</b><i style="height:${c / mx * 80}px"></i><small>${m}</small></div>`).join('')}</div></section>` : ''}`;
  };
  function registo(a, m) {
    const l = a.hist.filter(h => h.m === m.id).reverse(),
      t = S.reg === m.id,
      li = h => `<li><b>${ETAPAS[h.e] || ''}</b> <small>${ha(dias(h.q))}</small>${h.x ? `<p>${X.esc(h.x)}</p>` : ''}</li>`;
    return l.length ? `<ul class="regm">${l.slice(0, t ? 60 : 2).map(li).join('')}</ul>${l.length > 2 && !t ? `<button class="link" data-act="regtudo" data-v="${a.id}|${m.id}">Ver o registo completo (${l.length})</button>` : ''}` : '<p class="sub">Ainda sem avaliação.</p>';
  }
  function cartaoA(a, m, i, z) {
    var _Social$dados;
    const {
        esc
      } = X,
      e = a.et[m.id] || 0,
      d = (_Social$dados = Social.dados(a)) === null || _Social$dados === void 0 ? void 0 : _Social$dados.et[m.id],
      v = z.v.find(x => x.m === m.nome);
    return `<article class="cx av" data-et="${m.id}"><div class="entre"><h3><span class="num">${i + 1}</span> <a href="#m-${m.id}">${esc(m.nome)}</a></h3><span class="tag feito"${passa(e) ? '' : ' hidden'}>Aprovada</span></div>${X.tela(m.v[0][1], m.nome)}${X.comandos}<p style="margin-top:10px">${esc(X.diz(m) || '')}</p>
 ${d ? `<p class="sub" style="margin-top:6px">O atleta diz que está em ${ETAPAS[d]}.</p>` : ''}${v ? `<button class="btn" style="margin-top:10px" data-act="${Loja.corDe(v) ? 'vevideo' : 'abrir'}" data-v="${esc(v.id)}">Ver o vídeo do atleta</button>` : ''}
 <div class="etapas" role="radiogroup" aria-label="Etapa de ${esc(m.nome)}">${ETAPAS.map((t, k) => `<button role="radio" aria-checked="${k === e}" data-act="avet" data-v="${a.id}|${m.id}|${k}">${t}</button>`).join('')}</div>
 <h4>Registo</h4><div class="regv">${registo(a, m)}</div><form class="responde" data-form="regm" data-a="${a.id}" data-m="${m.id}"><input maxlength="300" autocomplete="off" aria-label="Nota sobre ${esc(m.nome)}" placeholder="O que falta melhorar?"><button class="btn">Guardar</button></form>${Social.estado(a) === 'sim' ? '<p class="sub">O atleta vê a etapa e esta nota.</p>' : ''}</article>`;
  }
  function refresca(id, m) {
    var _S$an;
    const a = um(id),
      c = X.$(`.av[data-et="${m}"]`);
    if (!a || !c) return;
    const e = a.et[m] || 0;
    c.querySelectorAll('.etapas button').forEach((b, k) => b.setAttribute('aria-checked', k === e));
    c.querySelector('.tag').hidden = !passa(e);
    c.querySelector('.regv').innerHTML = registo(a, X.POR[m]);
    const k = X.$('#avn');
    if (k) k.textContent = contagem(a, (_S$an = S.an) !== null && _S$an !== void 0 ? _S$an : a.nv);
    const n = X.$('#ana');
    if (n && !n.querySelector('iframe,video.vivo')) {
      S.ag = null;
      const y = c.getBoundingClientRect().top;
      n.innerHTML = analiseV(a, analisa(a));
      scrollBy(0, c.getBoundingClientRect().top - y);
    }
  }
  function ficha(id) {
    var _a$info2;
    const a = um(id),
      {
        esc
      } = X;
    if (!a) return '<div class="cx" style="margin-top:20px"><h1 tabindex="-1">Atleta não encontrado</h1><p style="margin:8px 0 14px">Pode ter sido removido.</p><a class="btn go" href="#t-turma">Ver atletas</a></div>';
    if (Clube.tranca(a.id)) return Clube.fechadoV(a);
    if (S.fi !== id) {
      S.fi = id;
      S.ft = 'resumo';
      S.pp = '';
      S.an = null;
    }
    const z = analisa(a),
      ft = S.ft || 'resumo',
      pv = z.v.filter(e => !Loja.corDe(e)).length,
      ob = (_a$info2 = a.info) === null || _a$info2 === void 0 ? void 0 : _a$info2.ob;
    return `<div class="quem">${a.foto ? `<span class="retrato" data-fat="${a.id}"></span>` : cara(a, 'g')}<div><h1 tabindex="-1">${esc(a.nome)}</h1><p class="sub">${NIVEIS[a.nv]}${idade(a) ? `, faz ${idade(a)} anos este ano` : ''}${a.local ? ', ' + esc(a.local) : ''}</p><p class="sub">${nomesP(a)}${a.lat ? `. ${LAT[a.lat][1]}` : ''}</p>${ob ? `<p class="fob"><b>Objetivo:</b> ${esc(ob)}</p>` : ''}</div></div>
 <nav class="ftm" aria-label="Página do atleta">${FTM.map(([k, i, t]) => `<button data-act="ftm" data-v="${k}"${k === ft ? ' aria-current="true"' : ''}>${X.ic(i)}<span>${t}</span>${k === 'avaliar' && pv ? `<i aria-label="${pv} vídeo${X.lig(pv)} por corrigir">${pv}</i>` : ''}</button>`).join('')}</nav>
 ${a.pv.length > 1 && ft !== 'aulas' && ft !== 'ficha' ? `<div class="fil pgp" role="group" aria-label="Prova">${a.pv.map(k => {
      const p = PROVAS.find(p => p.k === k);
      return `<button data-act="fprova" data-v="${k}" aria-pressed="${p === provaA(a)}">${p.n}</button>`;
    }).join('')}</div>` : ''}
 ${({
      resumo: resumoF,
      avaliar: avaliarF,
      treinos: treinosF,
      aulas: aulasF,
      ficha: dadosF
    }[ft] || resumoF)(a, z)}`;
  }
  const FTM = [['resumo', 'lista', 'Resumo'], ['avaliar', 'certo', 'Avaliar'], ['treinos', 'apito', 'Treinos'], ['aulas', 'agenda', 'Aulas'], ['ficha', 'eu', 'Ficha']];
  const idade = a => a.ano ? new Date().getFullYear() - a.ano : 0,
    cart = (n, t) => `<div class="dado"><b>${n}</b><span>${t}</span></div>`;
  function feitosA(a) {
    const d = Social.dados(a);
    return [...(d ? d.treinos.map(t => ({
      q: t.q,
      n: t.n,
      l: t.l.map(([m, n, q]) => ({
        m,
        n,
        q
      }))
    })) : []), ...Treino.deAtleta(a).map(t => ({
      q: t.q,
      n: t.l.reduce((s, e) => s + e.n, 0),
      l: t.l,
      com: 1
    }))].filter(t => t.q);
  }
  const aulasDe = a => aulasL().filter(s => (s.dia < hojeS() || s.dia === hojeS() && s.pres.length) && (s.pres.includes(a.id) || s.nv === a.nv && s.dia >= (a.desde || '')));
  const botoesT = a => `<button class="btn go" style="flex:1 1 150px" data-act="ftreina" data-v="${a.id}">Treinar com ${X.esc(a.nome.split(' ')[0])}</button>`;
  function resumoF(a, z) {
    var _X$POR$h$m;
    const mes = new Date(Date.now() - 30 * 864e5).toISOString(),
      t = feitosA(a).filter(t => t.q >= mes).length,
      l = obrigA(a),
      ap = l.filter(m => passa(a.et[m.id])).length,
      au = aulasDe(a),
      pr = au.filter(s => s.pres.includes(a.id)).length,
      h = a.hist.at(-1);
    return `<div class="cartoes tresd">${cart(ap, `de ${l.length} aprovadas`)}${cart(t, `treino${X.lig(t)} em 30 dias`)}${cart(au.length ? Math.round(pr / au.length * 100) + '%' : '–', 'presença nas aulas')}</div>
 <p class="sub" style="margin-top:10px">${h ? `Última avaliação tua ${ha(dias(h.q))}: ${X.esc(((_X$POR$h$m = X.POR[h.m]) === null || _X$POR$h$m === void 0 ? void 0 : _X$POR$h$m.nome) || 'manobra')}, ${ETAPAS[h.e]}.` : 'Ainda não avaliaste este atleta.'}</p>
 <div class="acoes">${botoesT(a)}<button class="btn" style="flex:1 1 130px" data-act="ftm" data-v="avaliar">Avaliar manobras</button></div>
 ${ligacao(a)}<div id="ana">${analiseV(a, z)}</div>`;
  }
  function avaliarF(a, z) {
    var _S$an2;
    const {
        esc
      } = X,
      n = (_S$an2 = S.an) !== null && _S$an2 !== void 0 ? _S$an2 : a.nv;
    return `${Aval.cartao(a)}${z.v.length ? `<section class="sec"><h2>Vídeos enviados</h2>${z.v.slice(0, 20).map(e => {
      const c = Loja.corDe(e);
      return `<div class="item"><div><b>${esc(e.m)}</b><div class="sub">${ha(dias(e.q))}${c ? ', ' + ETAPAS[c.et] : ''}</div></div>${c ? '<span class="sub">Corrigido</span>' : `<button class="btn go" data-act="abrir" data-v="${esc(e.id)}">Corrigir</button>`}</div>`;
    }).join('')}</section>` : ''}
 <section class="sec" id="avalia"><h2 tabindex="-1">Avaliar manobras</h2><p class="sub">Vê o vídeo e escolhe a etapa. Consistente e Dominado contam como aprovada.</p><div class="segm" role="group" aria-label="Nível">${NIVEIS.map((t, i) => `<button data-act="anivel" data-v="${i}" aria-pressed="${i === n}">${t}</button>`).join('')}</div><div class="fichas" role="group" aria-label="Mostrar">${[['', 'Todas'], ['falta', 'Por aprender'], ['ok', 'Aprovadas']].map(([k, t]) => `<button class="ficha" data-act="afil" data-v="${k}" aria-pressed="${(S.af || '') === k}">${t}</button>`).join('')}</div><p class="sub" id="avn" style="margin-top:8px">${contagem(a, n)}</p><div class="avs">${listaA(a, n).map((m, i) => [m, i]).filter(([m]) => !S.af || passa(a.et[m.id]) === (S.af === 'ok')).map(([m, i]) => cartaoA(a, m, i, z)).join('') || '<p class="sub" style="margin-top:10px">Nenhuma manobra aqui.</p>'}</div></section>`;
  }
  const contagem = (a, n) => {
    const [f, t] = feitas(a, n);
    return `${f} de ${t} aprovadas em ${NIVEIS[n]}.`;
  };
  function treinosF(a) {
    var _top$;
    const {
        esc
      } = X,
      T = feitosA(a),
      seg = new Date();
    seg.setHours(0, 0, 0, 0);
    seg.setDate(seg.getDate() - (seg.getDay() + 6) % 7);
    const sem = Array.from({
        length: 6
      }, (_, i) => {
        const d = new Date(seg);
        d.setDate(d.getDate() - 7 * (5 - i));
        const f = new Date(d);
        f.setDate(f.getDate() + 7);
        return [d.getDate() + '/' + (d.getMonth() + 1), T.filter(t => new Date(t.q) >= d && new Date(t.q) < f).reduce((s, t) => s + t.n, 0)];
      }),
      mx = Math.max(1, ...sem.map(x => x[1]));
    const M = {};
    for (const t of T) for (const e of t.l) if (e.n) {
      var _e$m, _M$_e$m;
      const r = (_M$_e$m = M[_e$m = e.m]) !== null && _M$_e$m !== void 0 ? _M$_e$m : M[_e$m] = {
        n: 0,
        q: [],
        v: 0
      };
      r.n += e.n;
      r.v++;
      if (e.q !== null && e.q !== undefined) r.q.push(e.q);
    }
    const top = Object.entries(M).filter(([m]) => X.POR[m]).sort((p, q) => q[1].n - p[1].n).slice(0, 8),
      mm = ((_top$ = top[0]) === null || _top$ === void 0 ? void 0 : _top$[1].n) || 1;
    return `<div class="acoes" style="margin-top:16px">${botoesT(a)}</div><p class="sub" style="margin-top:8px">Abre o Treino com as manobras que deve aprender. Mudas as manobras e as quantidades, e contas aqui ou envias ao atleta.</p>
 ${Treino.pedidoA(a)}
 ${T.length ? `<section class="sec"><h2>Passagens por semana</h2><p class="sub">Sozinho e contigo. Cada barra é uma semana, a partir de segunda-feira.</p><div class="meses">${sem.map(([m, c]) => `<div><b>${c}</b><i style="height:${c / mx * 80}px"></i><small>${m}</small></div>`).join('')}</div></section>` : ''}
 ${top.length ? `<section class="sec"><h2>O que mais treinou</h2>${top.map(([m, r]) => `<div style="padding:7px 0"><span class="entre"><b>${esc(X.POR[m].nome)}</b><span class="sub">${r.n} passage${r.n === 1 ? 'm' : 'ns'}</span></span><div class="barrap"><i style="width:${r.n / mm * 100}%"></i></div><small class="sub">${r.v} treino${X.lig(r.v)}${r.q.length ? ', ' + QUAL[Math.round(r.q.reduce((s, x) => s + x, 0) / r.q.length)] : ''}</small></div>`).join('')}</section>` : ''}
 <section class="sec"><h2>Relatórios contigo</h2>${Treino.relatosA(a) || '<p class="sub">Ainda não fizeste nenhum treino com este atleta.</p>'}</section>${resultados(a)}`;
  }
  function aulasF(a) {
    const {
        esc
      } = X,
      l = aulasDe(a).reverse(),
      v = l.filter(s => s.pres.includes(a.id)).length,
      px = aulasL().filter(s => (s.fim || s.dia) >= hojeS() && s.nv === a.nv),
      r = s => {
        const q = respG(s.id).find(x => x.id === a.conta);
        return !a.conta || !Loja.naNuvem ? '' : !q || q.vai == null ? 'Ainda não respondeu' : q.vai ? 'Disse que vai' : 'Disse que não vai';
      };
    return `<div class="cartoes tresd">${cart(l.length ? Math.round(v / l.length * 100) + '%' : '–', 'presença')}${cart(v, `aula${X.lig(v)} a que veio`)}${cart(l.length - v, `falta${X.lig(l.length - v)}`)}</div>
 <section class="sec"><div class="entre"><h2>Próximas aulas</h2><button class="link" data-act="marcaaula">Marcar aula</button></div>${px.length ? px.slice(0, 10).map(s => `<div class="item"><div><b>${esc(s.t)}</b><div class="sub">${quandoA(s)}${s.onde ? ', ' + esc(s.onde) : ''}</div>${r(s) ? `<div class="sub">${r(s)}</div>` : ''}</div></div>`).join('') : `<p class="sub">Nenhuma aula marcada para ${NIVEIS[a.nv]}.</p>`}</section>
 <section class="sec"><h2>Presenças</h2>${l.length ? `<p class="sub">Toca para mudar.</p>${l.slice(0, 40).map(s => {
      const t = s.pres.includes(a.id);
      return `<div class="item"><div><b>${esc(s.t)}</b><div class="sub">${quandoA(s)}</div></div><button class="btn pvf${t ? ' veio' : ''}" data-act="fpres" data-v="${a.id}|${s.id}" aria-pressed="${t}" aria-label="${esc(s.t)}: ${t ? 'veio' : 'faltou'}">${t ? 'Veio' : 'Faltou'}</button></div>`;
    }).join('')}` : '<p class="sub">Ainda não houve aulas deste nível desde que entrou.</p>'}</section>`;
  }
  function dadosF(a) {
    var _ESTL$e;
    const {
        esc
      } = X,
      c = a.conta && Loja.naNuvem && Nuvem.membros.find(m => m.id === a.conta) || {},
      e = Social.estado(a),
      f = a.info || {},
      L = [['Nível', NIVEIS[a.nv]], ['Idade', idade(a) ? `${idade(a)} anos este ano, nasceu em ${a.ano}` : ''], ['Escalão', c.escalao], ['Clube ou escola', c.clube], ['Prova', nomesP(a)], ['Lateralidade', a.lat ? LAT[a.lat].join('. ') : 'Por escolher'], ['Onde treina', a.local], ['Província', c.provincia], ['Telefone', c.telefone], ['Email', c.email && !/\.invalid$/.test(c.email) ? c.email : ''], ['Contigo desde', a.desde ? new Date(a.desde + 'T12:00').toLocaleDateString('pt-PT', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }) : ''], ['Conta na app', ((_ESTL$e = ESTL[e]) === null || _ESTL$e === void 0 ? void 0 : _ESTL$e[0]) || '']].filter(x => x[1]);
    return `<section class="sec"><h2>Dados</h2><dl class="cx fdl">${L.map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><div class="acoes"><button class="btn" style="flex:1" data-act="atleta" data-v="${a.id}">Editar</button><button class="btn" style="flex:1" data-act="removeatleta" data-v="${a.id}">Remover</button></div></section>
 <section class="sec"><h2>Plano do atleta</h2><p class="sub">Só tu o vês. O objetivo aparece no topo desta página.</p><form class="form cx" data-form="finfo" data-id="${a.id}" style="margin-top:12px"><div><label for="fob">Objetivo</label><input id="fob" maxlength="120" autocomplete="off" value="${esc(f.ob || '')}" placeholder="Fazer a linha inteira em Snake"></div><div><label for="fpt">Patins e rodas</label><input id="fpt" maxlength="60" autocomplete="off" value="${esc(f.pt || '')}"></div><div><label for="ftb">O que trabalhar a seguir</label><textarea id="ftb" rows="2" maxlength="400">${esc(f.tb || '')}</textarea></div><button class="btn go">Guardar plano</button></form></section>
 <section class="sec"><h2>Observações</h2><p class="sub">Só o treinador as vê.</p><form data-form="obs" data-id="${a.id}" class="form" style="margin-top:10px"><textarea id="ob" rows="2" maxlength="500" aria-label="Nova observação" placeholder="O que reparaste no treino?"></textarea><button class="btn">Juntar observação</button></form><ul>${a.obs.map((o, i) => `<li class="item"><div>${esc(o.x)}<div class="sub">${ha(dias(o.q))}</div></div><button class="ico" data-act="tiraobs" data-v="${a.id}|${i}" aria-label="Apagar observação">${X.ic('x')}</button></li>`).join('')}</ul></section>`;
  }
  let E = {
    m: '',
    f: null,
    url: '',
    dur: 0,
    a: 0,
    b: 0,
    nota: '',
    est: '',
    p: 0,
    link: false,
    erro: ''
  };
  const MAXS = 60;
  function envio() {
    var _X$seguintes$;
    const {
        esc
      } = X,
      P = X.prova(),
      cam = X.obrig(P).map(m => m.nome),
      m = E.m || ((_X$seguintes$ = X.seguintes(P)[0]) === null || _X$seguintes$ === void 0 ? void 0 : _X$seguintes$.nome) || cam[0],
      op = n => `<option${n === m ? ' selected' : ''}>${esc(n)}</option>`;
    if (Loja.modo === 'liga') return '<p class="sub">A ligar à turma.</p>';
    if (Loja.modo === 'sem') return `<div class="cx"><p>${Loja.espera ? 'A tua conta ainda não está na turma. Quando o administrador a aceitar, já podes mostrar vídeos.' : 'A tua conta pode ver esta página, mas ainda não pode enviar vídeos. Pede acesso ao treinador.'}</p></div>`;
    if (E.est) return `<div class="cx" role="status"><h3>${E.est === 'enviar' ? 'A enviar o vídeo' : 'A preparar o vídeo'}</h3><p class="sub">Não feches a app. ${E.est === 'enviar' ? 'Depende da tua internet.' : 'Demora o tempo do próprio vídeo.'}</p><div class="barrap"><i id="ebar" style="width:${E.est === 'enviar' ? 100 : E.p * 100}%${E.est === 'enviar' ? ';opacity:.6' : ''}"></i></div></div>`;
    if (!Social.tenho() && Loja.modo === 'local') return '<div class="cx"><h2>Mostra o que já fazes</h2><p style="margin:6px 0 14px">Cria uma conta para os outros saberem de quem é o vídeo.</p><a class="btn go" href="#conta">Criar conta</a></div>';
    const tn = Social.treinador();
    return `<p class="destino">${X.ic('certo')}<span>${tn ? `Vai para <b>${esc(tn)}</b> corrigir e para a turma avaliar.` : Loja.naNuvem ? 'Vai para a turma avaliar e para o administrador corrigir. Quando tiveres treinador, ele também recebe.' : 'Vai para a turma avaliar. Quando tiveres treinador, ele também recebe.'}</span></p><form class="form" data-form="video"><div><label for="em">Que manobra vais mostrar?</label><select id="em">${X.NIVEIS.map((t, i) => `<optgroup label="Obrigatórias, ${t}">${X.lista(i, P).map(x => op(x.nome)).join('')}</optgroup>`).join('')}<optgroup label="Todas as outras">${X.MN.map(x => x.nome).filter(n => !cam.includes(n)).sort((a, b) => a.localeCompare(b)).map(op).join('')}</optgroup></select></div>
 ${E.f ? `<div><video id="ever" src="${E.url}" controls playsinline muted style="width:100%;max-height:56vh;background:#000;border-radius:12px;display:block"></video>${E.dur > 3 ? `<p style="margin-top:10px"><b>Escolhe só a passagem</b></p><p class="sub">Do <span id="eat">${mmss(E.a)}</span> ao <span id="ebt">${mmss(E.b)}</span>. No máximo um minuto.</p><label for="ea" class="sub">Começa</label><input type="range" id="ea" min="0" max="${E.dur}" step="0.1" value="${E.a}"><label for="eb" class="sub">Acaba</label><input type="range" id="eb" min="0" max="${E.dur}" step="0.1" value="${E.b}">` : ''}<label class="link" for="ef" style="display:inline-flex;align-items:center;cursor:pointer">Escolher outro vídeo</label></div>` : E.link ? `<div><label for="vl">Link do vídeo</label><input id="vl" inputmode="url" placeholder="https://" autocomplete="off"></div>` : `<label for="ef" class="largar">${X.ic('clipe')}<b>Filmar ou escolher vídeo</b><span class="sub">Telemóvel deitado, com os cones e os pés à vista.</span></label>`}
 <input type="file" id="ef" accept="video/*" class="so-leitor">
 <div><label for="vn">Queres dizer alguma coisa?</label><textarea id="vn" rows="2" maxlength="400" placeholder="Opcional">${esc(E.nota)}</textarea></div>
 ${X.U.nome ? '' : '<div><label for="vq2">Como te chamas?</label><input id="vq2" maxlength="30" autocomplete="given-name"></div>'}
 <p class="err" id="verr" role="alert">${esc(E.erro)}</p><button class="btn go">Mostrar vídeo</button><button type="button" class="link" data-act="modolink">${E.link ? 'Prefiro enviar um vídeo do telemóvel' : 'Já está na internet? Envia o link'}</button>
 <p class="credito" style="margin:0">${Loja.modo === 'nuvem' ? 'Quem está na turma vê este vídeo e pode avaliar.' : 'Por agora o vídeo fica neste telefone: vê e avalia quem tiver conta aqui.'} Os vídeos cortados ou muito grandes vão sem som. Se aparecer alguém com menos de 18 anos, pede primeiro autorização a quem é responsável.</p></form>`;
  }
  function meus() {
    const {
        esc
      } = X,
      l = Social.meusV();
    return l.length ? l.map(e => {
      var _c$com;
      const c = Loja.cor[e.id],
        y = e.link && X.idYT(e.link);
      return `<div class="cx"><div class="entre"><h3>${esc(e.m)}</h3><span class="sub">${ha(dias(e.q))}</span></div>${e.asset || e.fic || y ? `<div style="margin-top:8px">${X.tela(y || '', e.m, y ? '' : e.id)}${X.comandos}</div>` : `<a class="btn" style="margin:8px 0" href="${esc(e.link)}" target="_blank" rel="noopener">Abrir o meu vídeo</a>`}
 ${c ? `<p style="margin-top:12px">Estás em <b>${ETAPAS[c.et] || ''}</b></p><ul>${(c.com || []).map(k => `<li class="nota"><button class="btn" data-act="salta" data-v="${Number(k.t) || 0}" aria-label="Ver aos ${mmss(k.t)}">${mmss(k.t)}</button><span>${esc(k.x)}</span></li>`).join('')}</ul>${(_c$com = c.com) !== null && _c$com !== void 0 && _c$com.length ? '<p class="credito">Toca no tempo para ires a esse momento.</p>' : ''}` : e.tr ? '<p class="sub" style="margin-top:10px">O treinador ainda não respondeu.</p>' : ''}${Social.opiniao(Social.avals(e.id), e.id)}<button class="link" data-act="apagar" data-v="${e.id}">Apagar este vídeo</button></div>`;
    }).join('') : '<p class="sub">Ainda não enviaste nenhum.</p>';
  }
  const pinta = () => {
    const e = X.$('#envf');
    if (e) e.innerHTML = envio();
  };
  async function escolher(f) {
    if (!f) return;
    guardaCampos();
    E.erro = '';
    if (E.url) URL.revokeObjectURL(E.url);
    E.f = null;
    E.url = '';
    if (!f.type.startsWith('video/') && f.type) {
      E.erro = 'Isso não é um vídeo. Escolhe um vídeo do telemóvel.';
      return pinta();
    }
    try {
      const v = await Loja.abre(f);
      E = {
        ...E,
        f,
        url: v.src,
        dur: v.duration,
        a: 0,
        b: Math.min(v.duration, MAXS),
        link: false
      };
    } catch {
      const ok = /^video\/(mp4|webm)/.test(f.type) && f.size < 31 * 1024 * 1024;
      if (ok) E = {
        ...E,
        f,
        url: URL.createObjectURL(f),
        dur: 0,
        a: 0,
        b: 0,
        link: false
      };else E.erro = 'Este navegador não consegue abrir esse vídeo. Grava em MP4 (nas definições da câmara, “mais compatível”) e tenta de novo.';
    }
    pinta();
  }
  function guardaCampos() {
    var _g, _g2;
    const g = i => {
      var _X$$2;
      return (_X$$2 = X.$('#' + i)) === null || _X$$2 === void 0 ? void 0 : _X$$2.value;
    };
    E.m = (_g = g('em')) !== null && _g !== void 0 ? _g : E.m;
    E.nota = (_g2 = g('vn')) !== null && _g2 !== void 0 ? _g2 : E.nota;
  }
  async function mandar() {
    var _X$$3;
    guardaCampos();
    const n = (_X$$3 = X.$('#vq2')) === null || _X$$3 === void 0 ? void 0 : _X$$3.value.trim();
    if (n) X.dizNome(n);
    const link = E.link && X.$('#vl').value.trim();
    const falta = E.link ? !X.eLink(link) ? 'Cola o link completo do vídeo, a começar por https://' : '' : !E.f ? 'Escolhe primeiro o teu vídeo.' : '';
    if (falta) {
      X.$('#verr').textContent = falta;
      return;
    }
    try {
      var _X$$4;
      let f = null,
        dur = 0;
      if (!E.link) {
        if (E.dur) {
          E.est = 'preparar';
          E.p = 0;
          pinta();
          X.$('#envio').scrollIntoView({
            block: 'center'
          });
          ({
            f,
            dur
          } = await Loja.prepara(E.f, E.a, E.b, E.dur, p => {
            E.p = p;
            const b = X.$('#ebar');
            if (b) b.style.width = p * 100 + '%';
          }));
        } else f = E.f;
      }
      E.est = 'enviar';
      pinta();
      await Loja.envia({
        ficheiro: f,
        link,
        m: E.m || ((_X$$4 = X.$('#em')) === null || _X$$4 === void 0 ? void 0 : _X$$4.value) || X.obrig(X.prova())[0].nome,
        nota: E.nota,
        dur,
        nome: X.U.nome,
        treinador: !!Social.treinador()
      });
      if (E.url) URL.revokeObjectURL(E.url);
      E = {
        ...E,
        f: null,
        url: '',
        nota: '',
        est: '',
        link: false,
        erro: ''
      };
      pinta();
      novidade('meus');
      X.aviso(Social.treinador() ? 'Já está com o treinador e com a turma.' : 'A turma já pode avaliar o teu vídeo.');
    } catch (x) {
      E.est = '';
      E.erro = Loja.erro(x);
      pinta();
    }
  }
  function novidade(q) {
    if (!X) return;
    const r = X.rota();
    if (r === 'enviar') {
      if (q === 'tudo' || q === 'convites' || q === 'partilha') {
        if (!E.f && !E.est) pinta();
      }
      pinta();
      const m = X.$('#meus');
      if (m && (q === 'tudo' || q === 'meus' || q === 'fila' || q === 'social') && !m.querySelector('iframe,video.vivo')) {
        m.innerHTML = meus();
        X.hidrata();
      }
    } else if (r === 't-corrigir' && q === 'fila') {
      const f = X.$('.fila');
      if (!f || !fila().length) X.render();else f.innerHTML = linhasFila(fila());
    }
  }
  const proximas = () => {
    const g = agendaL();
    if (Loja.naNuvem) return `<section class="sec"><div class="entre"><h2>Aulas e cursos</h2><a class="link" href="#aulas">Ver todos</a></div>${g.slice(0, 2).map(cartaoG).join('') || '<p class="sub">Ainda não há nada marcado.</p>'}</section>`;
    const prox = aulasL().filter(s => s.dia >= hojeS()),
      {
        esc
      } = X;
    return prox.length ? `<section class="sec"><h2>Próximas aulas</h2>${prox.map(s => `<div class="item"><div><b>${esc(s.t)}</b><div class="sub">${dataL(s.dia)}, ${esc(s.h)}. ${NIVEIS[s.nv]}</div></div>${s.link && X.eLink(s.link) ? `<a class="btn" href="${esc(s.link)}" target="_blank" rel="noopener">Entrar</a>` : ''}</div>`).join('')}</section>` : '';
  };
  const mostraV = () => `<div class="ola"><div><h1 tabindex="-1">Mostra vídeo</h1><p>Serve mesmo que ainda saia mal.</p></div><img src="img/mascote-salto.png" width="130" height="148" alt="Mascote ASS a saltar"></div>
 <section id="envio" style="margin-top:22px"><div id="envf">${envio()}</div></section>
 <section class="sec"><h2 style="margin-bottom:10px">Os teus vídeos</h2><div id="meus">${meus()}</div></section>${Social.paraAvaliar()}`;
  const linhasFila = f => f.map(q => {
    const a = quem(q);
    return `<button data-act="sel" data-v="${q.id}" aria-current="${q.id === S.sel}"><b>${X.esc(nome(a))}</b><small>${ha(q.ha)}</small><small>${X.esc(a.truque)}</small></button>`;
  }).join('');
  const faltam = a => [0, 1, 2].filter(n => n <= a.nv).flatMap(n => listaA(a, n)).concat([0, 1, 2].filter(n => n > a.nv).flatMap(n => listaA(a, n)).filter(m => a.et[m.id] > 0)).filter(m => !passa(a.et[m.id])).map(m => [m, a.et[m.id] || 0]).sort((p, q) => q[1] - p[1]);
  const familia = m => {
    var _X$CATS$find;
    return ((_X$CATS$find = X.CATS.find(c => c[0] === m.fam)) === null || _X$CATS$find === void 0 ? void 0 : _X$CATS$find[1]) || '';
  };
  function porAprender() {
    var _S$pe;
    const L = atletas().filter(a => !Clube.tranca(a.id));
    if (!L.length) return '';
    const {
        esc
      } = X,
      T = L.map(a => [a, faltam(a)]),
      c = e => T.reduce((s, [, l]) => s + l.filter(x => x[1] === e).length, 0),
      f = (_S$pe = S.pe) !== null && _S$pe !== void 0 ? _S$pe : '',
      V = T.map(([a, l]) => [a, f === '' ? l : l.filter(x => x[1] === +f)]).filter(x => x[1].length);
    return `<section class="sec" id="pora"><h2>Manobras por aprender</h2><p class="sub">O que cada atleta ainda não tem Consistente nem Dominado. Toca numa manobra para ver o vídeo e avaliar.</p><div class="fichas quebra" role="group" aria-label="Etapa">${[['', 'Todas', c(0) + c(1) + c(2)], ...[2, 1, 0].map(k => [k, ETAPAS[k], c(k)])].map(([k, t, n]) => `<button class="ficha" data-act="petapa" data-v="${k}" aria-pressed="${String(k) === String(f)}">${t} (${n})</button>`).join('')}</div>
 <div class="avs">${V.map(([a, l]) => {
      const t = S.pt === a.id;
      return `<article class="cx pa" data-pa="${a.id}"><a class="pan" href="#t-a-${a.id}">${cara(a)}<span><b>${esc(a.nome)}</b><small>${NIVEIS[a.nv]}, ${l.length} por aprender</small></span></a><ul class="pl">${(t ? l : l.slice(0, 5)).map(([m, e]) => `<li><button data-act="vaimanobra" data-v="${a.id}|${m.id}"><span><b>${esc(m.nome)}</b><small>${familia(m)}</small></span><span class="tag e${e}">${ETAPAS[e]}</span></button></li>`).join('')}</ul>${l.length > 5 ? `<button class="link" data-act="ptodas" data-v="${a.id}" aria-expanded="${t}">${t ? 'Mostrar menos' : `Ver todas (${l.length})`}</button>` : ''}</article>`;
    }).join('') || '<p class="sub">Nenhum atleta tem manobras nesta etapa.</p>'}</div></section>`;
  }
  function corrigir() {
    var _S$d$et;
    const f = fila(),
      {
        esc
      } = X;
    if (!f.some(s => s.id === S.sel)) {
      var _f$0$id, _f$;
      S.sel = (_f$0$id = (_f$ = f[0]) === null || _f$ === void 0 ? void 0 : _f$.id) !== null && _f$0$id !== void 0 ? _f$0$id : null;
      S.d = {
        et: null,
        com: []
      };
      S.t = 0;
    }
    const s = f.find(x => x.id === S.sel);
    const lista = `<section aria-label="Fila"><h2>Fila</h2><div class="fila" style="margin-top:10px">${linhasFila(f)}</div></section>`;
    if (!s) return `<div style="padding-top:20px"><h1 tabindex="-1">Nenhum vídeo por corrigir</h1><p class="sub">Quando um atleta enviar um vídeo, aparece aqui.</p></div>${porAprender() || '<div class="acoes"><a class="btn go" href="#t-turma">Registar atletas</a></div>'}`;
    const a = quem(s),
      et = (_S$d$et = S.d.et) !== null && _S$d$et !== void 0 ? _S$d$et : a.et,
      y = s.link && X.idYT(s.link),
      nr = f.length,
      li = atletas().find(x => x.conta === s.e.uid);
    return `<div style="padding:20px 0 16px"><h1 tabindex="-1">${nr} vídeo${X.lig(nr)} à tua espera</h1><p class="sub">Quem espera há mais tempo aparece primeiro.</p></div><div class="desk"><section><div class="entre"><h2>${esc(nome(a))}</h2><span class="sub">${ha(s.ha)}</span></div><p class="sub" style="margin-bottom:10px">${esc(a.truque)}${li ? `. <a href="#t-a-${li.id}">Ver a ficha</a>` : ''}</p>
 ${s.link && !y ? `<div class="cx"><p>Este vídeo não está no YouTube.</p><a class="btn go" style="margin-top:10px" href="${esc(s.link)}" target="_blank" rel="noopener">Abrir o vídeo</a></div>` : X.tela(y || '', a.truque, y ? '' : s.id) + X.comandos}
 ${s.nota ? `<p class="cx" style="margin-top:12px">“${esc(s.nota)}”</p>` : ''}
 <h3 style="margin-top:20px">Em que etapa está?</h3><div class="etapas" role="radiogroup" aria-label="Etapa">${ETAPAS.map((e, i) => `<button role="radio" aria-checked="${i === et}" data-act="et" data-v="${i}">${e}</button>`).join('')}</div>
 <h3 style="margin-top:22px">O que lhe queres dizer?</h3><label for="mom" class="sub">Momento do vídeo: <span id="momt">${mmss(S.t)}</span></label><input type="range" id="mom" min="0" max="${Math.ceil(s.dur) || 60}" step="0.5" value="${S.t}"><div class="fichas quebra">${RAPIDOS.map((x, i) => `<button class="ficha" data-act="rap" data-v="${i}">${x}</button>`).join('')}</div>
 <form data-form="com" style="display:flex;gap:8px"><input id="com" aria-label="Escrever comentário" placeholder="Escreve por palavras tuas" autocomplete="off"><button class="btn">Juntar</button></form><ul id="coms">${coms()}</ul>
 <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px"><button class="btn go" style="flex:1 1 220px" data-act="enviar">Enviar correção</button><button class="btn" data-act="saltar">Ver depois</button>${Loja.naNuvem && Loja.admin ? `<button class="btn" data-act="svtira" data-v="${s.e.uid}|${esc(s.id)}">Apagar vídeo</button>` : ''}</div></section>${lista}</div>${porAprender()}`;
  }
  const coms = () => S.d.com.map((c, i) => `<li class="nota"><b>${mmss(c.t)}</b><span>${X.esc(c.x)}</span><button class="link" data-act="delcom" data-v="${i}">Tirar</button></li>`).join('');
  const eDia = d => /^\d{4}-\d\d-\d\d$/.test(d || '');
  const marcadas = () => (Loja.naNuvem ? Nuvem.agenda : Object.entries(Loja.aulas).map(([id, a]) => ({
      ...a,
      id
    }))).filter(s => eDia(s.dia)).map(s => ({
      ...s,
      t: String(s.t || 'Aula'),
      h: String(s.h || ''),
      onde: String(s.onde || ''),
      nv: [0, 1, 2].includes(s.nv) ? s.nv : 0,
      fim: eDia(s.fim) && s.fim > s.dia ? s.fim : '',
      k: (s.treinador || '') + '|' + s.id
    })).sort((a, b) => (a.dia + a.h).localeCompare(b.dia + b.h)),
    agendaL = () => marcadas().filter(s => (s.fim || s.dia) >= hojeS());
  let K = {
    m: 0,
    d: ''
  };
  const mesK = () => {
      const d = new Date();
      return new Date(d.getFullYear(), d.getMonth() + K.m, 1, 12);
    },
    noDia = (l, d) => l.filter(s => d >= s.dia && d <= (s.fim || s.dia));
  function calV() {
    const {
        esc
      } = X,
      a = mesK(),
      y = a.getFullYear(),
      m = a.getMonth(),
      n = new Date(y, m + 1, 0).getDate(),
      v = (a.getDay() + 6) % 7,
      h = hojeS(),
      l = marcadas(),
      pat = new Set([...(X.U.dias || []), ...(X.U.treinos || []).map(t => hojeS(new Date(t.q)))]),
      D = Array.from({
        length: n
      }, (_, i) => hojeS(new Date(y, m, i + 1, 12))),
      sel = D.includes(K.d) ? K.d : D.includes(h) ? h : '',
      np = D.filter(d => pat.has(d)).length,
      nm = l.filter(s => s.dia <= D[n - 1] && (s.fim || s.dia) >= D[0]).length,
      sd = noDia(l, sel);
    return `<div class="entre kt"><button class="ico" data-act="kmes" data-v="-1" aria-label="Mês anterior"${K.m <= -3 ? ' disabled' : ''}>${X.ic('volta')}</button><h2 aria-live="polite">${a.toLocaleDateString('pt-PT', {
      month: 'long',
      year: 'numeric'
    })}</h2><button class="ico" data-act="kmes" data-v="1" aria-label="Mês seguinte"${K.m >= 12 ? ' disabled' : ''}>${X.ic('seta')}</button></div>
 <div class="kd" aria-hidden="true">${['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((t, i) => `<span class="${i > 4 ? 'fds' : ''}">${t}</span>`).join('')}</div>
 <div class="kg" role="group" aria-label="Dias do mês">${'<i></i>'.repeat(v)}${D.map((d, i) => {
      const q = noDia(l, d),
        f = (v + i) % 7 > 4,
        p = pat.has(d);
      return `<button data-act="kdia" data-v="${d}" class="${f ? 'fds ' : ''}${p ? 'pat ' : ''}${d === h ? 'hj' : ''}" aria-pressed="${d === sel}" aria-label="${dataL(d)}${d === h ? ', hoje' : ''}${p ? ', dia de patins' : ''}${q.length ? `, ${q.length} marcaç${q.length === 1 ? 'ão' : 'ões'}` : ''}"><b>${i + 1}</b><span class="kp">${q.slice(0, 3).map(s => `<i class="${s.c === 'curso' ? 'cu' : ''}"></i>`).join('')}</span></button>`;
    }).join('')}</div>
 <p class="kl"><span><i class="lp"></i>Patinaste</span><span><i class="la"></i>Aula</span><span><i class="lc"></i>Curso</span><span><i class="lf"></i>Fim de semana</span></p>
 <div class="ks">${sel ? `<h3>${dataL(sel)}</h3>${pat.has(sel) ? '<p class="sub">Dia de patins registado.</p>' : ''}${sd.map(s => `<a class="au" href="#${s.treinador === Loja.uid && Loja.dono ? 't-aulas' : 'aulas'}">${X.ic('agenda')}<span><b>${esc(s.t)}</b><small>${esc(s.h)}${s.onde ? ', ' + esc(s.onde) : ''}${s.de ? ', com ' + esc(s.de) : ''}${s.vai === true ? '. Vais participar' : ''}</small></span>${X.ic('seta')}</a>`).join('') || (pat.has(sel) ? '' : '<p class="sub">Nada marcado neste dia.</p>')}` : `<p class="sub">Toca num dia para veres o que há.</p>`}<p class="sub" style="margin-top:8px">Neste mês: ${np} dia${X.lig(np)} de patins e ${nm} marcaç${nm === 1 ? 'ão' : 'ões'} dos treinadores.</p></div>`;
  }
  const calendario = () => `<section class="cx cale" id="cale">${calV()}</section>`;
  const quandoA = s => s.fim ? `De ${dataL(s.dia)} a ${dataL(s.fim)}, ${X.esc(s.h)}` : `${dataL(s.dia)}, ${X.esc(s.h)}`;
  function cartaoG(s) {
    const {
        esc
      } = X,
      meu = s.treinador === Loja.uid;
    return `<article class="cx ag" data-ag="${esc(s.k)}"><div class="entre"><h3>${esc(s.t)}</h3><span class="tag ${s.c === 'curso' ? 'e2' : ''}">${s.c === 'curso' ? 'Curso' : 'Aula'}</span></div><p>${quandoA(s)}</p><p class="sub">${NIVEIS[s.nv]}${s.onde ? ', ' + esc(s.onde) : ''}${s.de ? `. Com ${esc(s.de)}` : ''}</p>${meu ? '<p class="sub" style="margin-top:8px">És tu que dás esta aula.</p>' : Loja.naNuvem ? `<div class="vou" role="group" aria-label="Vais participar em ${esc(s.t)}?"><button data-act="gvou" data-v="${esc(s.k)}|1" aria-pressed="${s.vai === true}">${X.ic('certo')}Vou participar</button><button data-act="gvou" data-v="${esc(s.k)}|0" aria-pressed="${s.vai === false}">Não vou</button></div>` : ''}<div class="entre" style="margin-top:6px"><span class="sub">${s.n ? `${s.n} pessoa${X.lig(s.n)} vai participar`.replace('pessoas vai', 'pessoas vão') : ''}</span>${s.link && X.eLink(s.link) ? `<a class="link" href="${esc(s.link)}" target="_blank" rel="noopener">Entrar online</a>` : ''}</div></article>`;
  }
  function agendaV() {
    const f = S.gf || '',
      l = agendaL(),
      v = l.filter(s => !f || (f === 'curso' ? s.c === 'curso' : f === 'aula' ? s.c !== 'curso' : s.vai === true));
    return X.cab('Aulas e cursos') + `<div style="padding-top:20px"><h1 tabindex="-1">Aulas e cursos</h1><p class="sub">Escolhe em quais vais participar. O treinador fica a saber.</p></div>${calendario()}<div class="fichas" style="margin-top:12px" role="group" aria-label="Mostrar">${[['', 'Tudo'], ['aula', 'Aulas'], ['curso', 'Cursos'], ['vou', 'Onde vou']].map(([k, t]) => `<button class="ficha" data-act="gfil" data-v="${k}" aria-pressed="${k === f}">${t}</button>`).join('')}</div>${v.map(cartaoG).join('') || `<p class="cx" style="margin-top:12px">${!l.length ? 'Ainda não há aulas nem cursos marcados. Quando um treinador marcar, aparece aqui.' : f === 'vou' ? 'Ainda não escolheste nenhuma.' : 'Nada marcado deste tipo.'}</p>`}`;
  }
  const respG = id => {
    var _find;
    return ((_find = (Loja.naNuvem ? Nuvem.agenda : []).find(s => s.id === id && s.treinador === Loja.uid)) === null || _find === void 0 ? void 0 : _find.quem) || [];
  };
  const respV = s => {
    const q = respG(s.id),
      l = v => q.filter(x => x.vai === v).map(x => X.esc(x.nome)).join(', '),
      a = l(true),
      b = l(false);
    return a || b ? `${a ? `<p style="margin-top:8px"><b>Vão:</b> ${a}</p>` : ''}${b ? `<p class="sub">Não vão: ${b}</p>` : ''}` : Loja.naNuvem && s.dia >= hojeS() ? '<p class="sub" style="margin-top:8px">Ainda ninguém respondeu.</p>' : '';
  };
  const aulasL = () => Object.entries(Loja.aulas).map(([id, a]) => ({
    ...a,
    id,
    nv: [0, 1, 2].includes(a.nv) ? a.nv : 0,
    dia: eDia(a.dia) ? a.dia : hojeS(),
    fim: eDia(a.fim) && a.fim > a.dia ? a.fim : '',
    pres: a.pres || []
  })).sort((a, b) => (a.dia + a.h).localeCompare(b.dia + b.h));
  const presencas = s => {
    const q = X.norm(S.pq);
    return atletas().filter(a => a.nv === s.nv && (!q || X.norm(a.nome).includes(q))).map(a => `<label><input type="checkbox" data-pres="${a.id}"${s.pres.includes(a.id) ? ' checked' : ''}>${X.esc(a.nome)}${respG(s.id).some(x => x.id === a.conta && x.vai) ? ' <small class="sub">disse que vai</small>' : ''}</label>`).join('') || `<p class="sub">Nenhum atleta em ${NIVEIS[s.nv]}.</p>`;
  };
  function aulas() {
    const l = aulasL(),
      h = hojeS(),
      um = s => `<div class="cx" style="margin-top:12px"><div class="entre"><h3>${X.esc(s.t)}</h3>${s.c === 'curso' ? '<span class="tag e2">Curso</span>' : ''}</div><p class="sub">${quandoA(s)}. ${NIVEIS[s.nv]}${s.onde ? ', ' + X.esc(s.onde) : ''}. <span id="np${s.id}">${s.pres.length}</span> presente${X.lig(s.pres.length)}.</p>${respV(s)}<div style="display:flex;gap:10px;margin-top:10px"><button class="btn" data-act="pres" data-v="${s.id}" aria-expanded="${S.abre === s.id}">${S.abre === s.id ? 'Fechar' : 'Presenças'}</button><button class="btn" data-act="tiraaula" data-v="${s.id}">Apagar</button></div>${S.abre === s.id ? `<div style="margin-top:12px"><input id="pq" type="search" aria-label="Procurar na lista de presenças" placeholder="Procurar atleta" value="${X.esc(S.pq)}"><div class="pres" id="pl">${presencas(s)}</div></div>` : ''}</div>`,
      f = l.filter(s => (s.fim || s.dia) >= h),
      p = l.filter(s => (s.fim || s.dia) < h).reverse();
    return `<div style="padding-top:20px"><h1 tabindex="-1">Aulas e cursos</h1></div>${calendario()}${f.length ? f.map(um).join('') : '<p class="sub" style="margin-top:8px">Nenhuma aula marcada.</p>'}${p.length ? `<section class="sec"><h2>Já aconteceram</h2>${p.slice(0, 20).map(um).join('')}</section>` : ''}
 <section class="sec" style="scroll-margin-top:68px"><h2 style="margin-bottom:12px">Marcar aula</h2><form data-form="ses" class="form" style="max-width:560px"><div><label for="sc">O que vais marcar?</label><select id="sc"><option value="aula">Uma aula</option><option value="curso">Um curso de vários dias</option></select></div><div><label for="st">Tema</label><input id="st" maxlength="80"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><label for="sd">Data</label><input id="sd" type="date"></div><div><label for="sh">Hora</label><input id="sh" type="time" value="18:30"></div></div><div id="sfv" hidden><label for="sf">Último dia do curso</label><input id="sf" type="date"></div><div><label for="so">Onde</label><input id="so" maxlength="80" placeholder="Opcional" autocomplete="off"></div><div><label for="sn">Nível</label><select id="sn">${opts(nvs, 0)}</select></div><div><label for="sl">Link do Zoom ou Meet, se for online</label><input id="sl" inputmode="url" placeholder="https://"></div><p class="err" id="serr" role="alert"></p><button class="btn go">Marcar aula</button></form></section>`;
  }
  const comenta = x => {
    S.d.com.push({
      t: S.t,
      x
    });
    X.$('#coms').innerHTML = coms();
  };
  let R = {
    v: '',
    conta: '',
    nao: false
  };
  function contaV() {
    var _ref, _X$$$value, _X$$5, _um, _um2;
    const {
        esc
      } = X,
      n = ((_ref = (_X$$$value = (_X$$5 = X.$('#an')) === null || _X$$5 === void 0 ? void 0 : _X$$5.value) !== null && _X$$$value !== void 0 ? _X$$$value : (_um = um(R.v)) === null || _um === void 0 ? void 0 : _um.nome) !== null && _ref !== void 0 ? _ref : '').trim(),
      g = Social.contas();
    if (R.conta) return `<div class="tem">${X.avatar(g[R.conta] || '', '', Social.foto(R.conta))}<span><b>${esc(g[R.conta] || 'Conta ligada')}</b><small>Já tem conta. ${((_um2 = um(R.v)) === null || _um2 === void 0 ? void 0 : _um2.conta) === R.conta ? 'Está ligada a este atleta.' : 'Vai receber um pedido para confirmar.'}</small></span><button type="button" class="link" data-act="semconta">Tirar</button></div>`;
    if (n.length < 2) return '';
    const l = donoDe(n, R.v).slice(0, 4);
    return l.length && !R.nao ? `<p><b>${l.length === 1 ? 'Já tem conta na app?' : 'Estas pessoas já têm conta'}</b></p>${l.map(([k, t]) => `<button type="button" class="tem" data-act="usaconta" data-v="${esc(k)}">${X.avatar(t, '', Social.foto(k))}<span><b>${esc(t)}</b><small>Já tem conta. Toca para ligar.</small></span></button>`).join('')}` : `<p class="sub">Ainda não tem conta${R.nao ? ' ligada' : ''}. Se criar uma mais tarde, começa do zero.</p>`;
  }
  const pintaK = (a, v) => {
    var _X$$6;
    X.$('#cale').innerHTML = calV();
    (_X$$6 = X.$(`#cale [data-act=${a}][data-v="${v}"]`)) === null || _X$$6 === void 0 || _X$$6.focus({
      preventScroll: true
    });
  };
  const A = {
    kmes(v) {
      K.m = Math.max(-3, Math.min(12, K.m + +v));
      K.d = '';
      pintaK('kmes', v);
    },
    kdia(v) {
      K.d = v;
      pintaK('kdia', v);
    },
    gfil(v) {
      var _X$$7;
      S.gf = v;
      X.manter();
      (_X$$7 = X.$(`[data-act=gfil][data-v="${v}"]`)) === null || _X$$7 === void 0 || _X$$7.focus({
        preventScroll: true
      });
    },
    async gvou(v, b) {
      const [t, i, k] = v.split('|'),
        s = Nuvem.agenda.find(x => x.id === i && x.treinador === t),
        sim = k === '1',
        n = (s === null || s === void 0 ? void 0 : s.vai) === sim ? null : sim,
        g = b.parentElement.querySelectorAll('button');
      g.forEach(x => x.disabled = true);
      try {
        var _X$$8;
        await Nuvem.participa(t, i, n);
        X.manter();
        (_X$$8 = X.$(`[data-act=gvou][data-v="${v}"]`)) === null || _X$$8 === void 0 || _X$$8.focus({
          preventScroll: true
        });
        X.aviso(n === null ? 'Resposta retirada.' : n ? 'Boa! O treinador já sabe que vais.' : 'O treinador já sabe que não vais.');
      } catch (x) {
        g.forEach(y => y.disabled = false);
        X.aviso(x !== null && x !== void 0 && x.rede ? 'Sem internet. Tenta de novo.' : 'Não ficou guardado. A aula pode ter sido apagada.');
      }
    },
    sel(v) {
      S.sel = v;
      S.t = 0;
      S.d = {
        et: null,
        com: []
      };
      X.render();
      scrollTo(0, 0);
    },
    abrir(v) {
      S.sel = v;
      S.t = 0;
      S.d = {
        et: null,
        com: []
      };
      X.vai('t-corrigir');
    },
    et(v) {
      S.d.et = +v;
      X.$$('.etapas button').forEach((b, i) => b.setAttribute('aria-checked', i == v));
    },
    rap(v) {
      comenta(RAPIDOS[v]);
    },
    delcom(v) {
      S.d.com.splice(v, 1);
      X.$('#coms').innerHTML = coms();
    },
    saltar() {
      const f = fila(),
        i = f.findIndex(s => s.id === S.sel);
      if (f.length) A.sel(f[(i + 1) % f.length].id);
    },
    async enviar(_, bt) {
      const real = fila().find(x => x.id === S.sel && x.e);
      if (real) {
        var _S$d$et2, _ref2;
        const e = real.e,
          a = quem(real),
          p = X.$('#com').value.trim();
        if (p) comenta(p);
        X.$('#com').value = '';
        const c = {
            et: (_S$d$et2 = S.d.et) !== null && _S$d$et2 !== void 0 ? _S$d$et2 : a.et,
            com: S.d.com,
            em: new Date().toISOString()
          },
          f = fila(),
          i = f.indexOf(f.find(x => x.id === e.id));
        bt.disabled = true;
        bt.textContent = 'A enviar';
        try {
          await Loja.corrige(e.uid, e.id, c);
        } catch (x) {
          bt.disabled = false;
          bt.textContent = 'Enviar correção';
          return X.aviso('A correção não seguiu. Tenta de novo.');
        }
        const li = atletas().find(x => x.conta === e.uid),
          mm = X.pega(e.m);
        if (li && mm) guardaA(comEtapa(li, mm.id, c.et)).catch(() => {});
        S.sel = (_ref2 = f[i + 1] || f[0]) === null || _ref2 === void 0 ? void 0 : _ref2.id;
        S.d = {
          et: null,
          com: []
        };
        S.t = 0;
        X.render();
        scrollTo(0, 0);
        return X.aviso(`Correção enviada a ${nome(a)}.`, 'Anular', async () => {
          try {
            await Loja.corrige(e.uid, e.id, null);
            S.sel = e.id;
            S.d = {
              et: c.et,
              com: c.com
            };
            X.render();
          } catch {
            X.aviso('Não foi possível anular.');
          }
        });
      }
    },
    modolink() {
      guardaCampos();
      E.link = !E.link;
      E.f = null;
      E.erro = '';
      pinta();
    },
    apagar(v) {
      X.folha(X.topoF('Apagar este vídeo?') + `<p style="margin:10px 0 16px">Sai da tua lista e da lista do treinador. Não dá para recuperar.</p><p class="err" id="aerr" role="alert"></p><div style="display:flex;gap:10px"><button class="btn" style="flex:1" data-act="fecha">Ficar com ele</button><button class="btn go" style="flex:1" data-act="apagarsim" data-v="${v}">Apagar</button></div>`);
    },
    async apagarsim(v, b) {
      b.disabled = true;
      try {
        await Loja.apaga(v);
        X.fecha();
        X.manter();
        X.aviso('Vídeo apagado.');
      } catch {
        b.disabled = false;
        X.$('#aerr').textContent = 'Não foi possível apagar. Tenta de novo.';
      }
    },
    atleta(v) {
      var _a$nv;
      const a = um(v) || {},
        {
          esc
        } = X;
      R = {
        v,
        conta: a.conta || '',
        nao: false,
        pv: v ? a.pv : ['slalom'],
        lat: a.lat || ''
      };
      if (C.u) URL.revokeObjectURL(C.u);
      C = {};
      X.folha(X.topoF(v ? 'Editar atleta' : 'Registar atleta') + `<form class="form" data-form="atleta" data-id="${esc(v)}" style="margin-top:12px"><div id="afv" class="afv"></div><input type="file" id="afoto" accept="image/*" class="so-leitor" aria-label="Fotografia do atleta">${v ? '' : Clube.nota()}<div><label for="an">Nome e apelido</label><input id="an" maxlength="60" autocomplete="off" value="${esc(a.nome || '')}"></div><div id="acs" aria-live="polite">${contaV()}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div><label for="av">Nível</label><select id="av">${opts(nvs, (_a$nv = a.nv) !== null && _a$nv !== void 0 ? _a$nv : 0)}</select></div><div><label for="ay">Ano de nascimento</label><input id="ay" inputmode="numeric" maxlength="4" placeholder="Opcional" value="${esc(a.ano || '')}"></div></div><fieldset><legend>Prova</legend><p class="sub">Podes escolher mais do que uma.</p><div class="apv">${PROVAS.map(p => `<button type="button" data-act="apv" data-v="${p.k}" aria-pressed="${R.pv.includes(p.k)}">${X.ic('p' + p.k)}<span>${p.n}</span></button>`).join('')}</div></fieldset><fieldset><legend>Lateralidade</legend><div class="apv dois">${Object.entries(LAT).map(([k, [t, x]]) => `<button type="button" data-act="alat" data-v="${k}" aria-pressed="${R.lat === k}"><span>${t}<small>${x}</small></span></button>`).join('')}</div></fieldset><div><label for="al">Onde treina</label><input id="al" maxlength="60" placeholder="Opcional" autocomplete="off" value="${esc(a.local || '')}"></div><p class="sub">A foto e a ficha só aparecem ao treinador. Se tiver menos de 18 anos, pede primeiro autorização a quem é responsável.</p><p class="err" id="aterr" role="alert"></p><button class="btn go">${v ? 'Guardar' : 'Registar atleta'}</button></form>`);
      pintaF();
      if (!v) X.$('#an').focus();
    },
    agora(v) {
      const [i, m] = v.split('|'),
        a = um(i),
        ant = S.ag;
      S.ag = ant === m ? null : m;
      analisa(a).deve.forEach((x, k) => {
        if (x.id === m || x.id === ant) X.$(`[data-dv="${x.id}"]`).innerHTML = deveV(a, x, k);
      });
      X.hidrata();
      const li = X.$(`[data-dv="${m}"]`);
      li.querySelector('.dl .btn').focus({
        preventScroll: true
      });
      if (S.ag) li.scrollIntoView({
        block: 'start'
      });
    },
    marcaaula() {
      X.vai('t-aulas');
      let k = 0;
      const ir = () => {
        const c = X.rota() === 't-aulas' && X.$('#st');
        if (c) {
          c.closest('.sec').scrollIntoView();
          c.focus({
            preventScroll: true
          });
        } else if (k++ < 40) setTimeout(ir, 25);
      };
      setTimeout(ir, 60);
    },
    petapa(v) {
      var _X$$9;
      S.pe = v;
      S.pt = null;
      X.manter();
      (_X$$9 = X.$(`[data-act=petapa][data-v="${v}"]`)) === null || _X$$9 === void 0 || _X$$9.focus({
        preventScroll: true
      });
    },
    ptodas(v) {
      var _X$$0;
      S.pt = S.pt === v ? null : v;
      X.manter();
      (_X$$0 = X.$(`[data-act=ptodas][data-v="${v}"]`)) === null || _X$$0 === void 0 || _X$$0.focus({
        preventScroll: true
      });
    },
    vaimanobra(v) {
      const [i, m] = v.split('|');
      const at = um(i),
        pr = [provaA(at).k, ...at.pv, ...PROVAS.map(p => p.k)].find(k => [0, 1, 2].some(n => X.lista(n, PROVAS.find(p => p.k === k)).some(x => x.id === m)));
      S.fi = i;
      S.pp = pr;
      S.an = [0, 1, 2].find(n => X.lista(n, PROVAS.find(p => p.k === pr)).some(x => x.id === m));
      S.af = '';
      S.ft = 'avaliar';
      if (X.rota() === 't-a-' + i) X.manter();else X.vai('t-a-' + i);
      let k = 0;
      const ir = () => {
        const c = X.rota() === 't-a-' + i && X.$(`#avalia .av[data-et="${m}"]`);
        if (c) {
          c.scrollIntoView();
          c.querySelector('h3 a').focus({
            preventScroll: true
          });
        } else if (k++ < 40) setTimeout(ir, 25);
      };
      setTimeout(ir, 60);
    },
    afora() {
      if (C.u) URL.revokeObjectURL(C.u);
      C = {
        tira: true
      };
      X.$('#afoto').value = '';
      pintaF();
    },
    ftm(v) {
      var _X$$1;
      S.ft = v;
      S.ag = null;
      X.manter();
      (_X$$1 = X.$(`.ftm [data-v="${v}"]`)) === null || _X$$1 === void 0 || _X$$1.focus({
        preventScroll: true
      });
    },
    fprova(v) {
      var _X$$10;
      S.pp = v;
      S.ag = null;
      X.manter();
      (_X$$10 = X.$(`[data-act=fprova][data-v="${v}"]`)) === null || _X$$10 === void 0 || _X$$10.focus({
        preventScroll: true
      });
    },
    apv(v, b) {
      const l = new Set(R.pv);
      l.has(v) ? l.delete(v) : l.add(v);
      R.pv = [...l];
      b.setAttribute('aria-pressed', l.has(v));
      X.$('#aterr').textContent = '';
    },
    alat(v) {
      R.lat = v;
      X.$$('[data-act=alat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
      X.$('#aterr').textContent = '';
    },
    ftreina(v) {
      const a = um(v);
      Treino.prepara(a, analisa(a).deve.map(m => m.id));
    },
    async fpres(v) {
      const [i, k] = v.split('|'),
        s = aulasL().find(x => x.id === k);
      if (!s) return;
      const {
        id,
        ...d
      } = s;
      d.pres = s.pres.includes(i) ? s.pres.filter(x => x !== i) : [...s.pres, i];
      try {
        var _X$$11;
        await Loja.poe('aulas', id, d);
        X.manter();
        (_X$$11 = X.$(`[data-act=fpres][data-v="${v}"]`)) === null || _X$$11 === void 0 || _X$$11.focus({
          preventScroll: true
        });
      } catch {
        X.aviso('Não ficou guardado. Tenta de novo.');
      }
    },
    afil(v) {
      var _X$$12;
      S.af = v;
      X.manter();
      (_X$$12 = X.$(`[data-act=afil][data-v="${v}"]`)) === null || _X$$12 === void 0 || _X$$12.focus({
        preventScroll: true
      });
    },
    regtudo(v) {
      const [i, m] = v.split('|');
      S.reg = m;
      X.$(`.av[data-et="${m}"] .regv`).innerHTML = registo(um(i), X.POR[m]);
    },
    vevideo(v) {
      const e = Loja.acha(v);
      if (e) X.cinema(e.link ? X.idYT(e.link) : '', e.m, '', e.link ? '' : v);
    },
    async avet(v) {
      const [i, m, k] = v.split('|'),
        a = um(i);
      if ((a.et[m] || 0) === +k && a.et[m] !== undefined) return;
      try {
        await guardaA(comEtapa(a, m, +k));
        refresca(i, m);
      } catch {
        X.aviso('Não ficou guardado. Tenta de novo.');
      }
    },
    usaconta(k) {
      R.conta = k;
      R.nao = false;
      const n = Social.contas()[k];
      if (n && !R.v) X.$('#an').value = n;
      X.$('#aterr').textContent = '';
      X.$('#acs').innerHTML = contaV();
    },
    semconta() {
      R.conta = '';
      R.nao = true;
      X.$('#aterr').textContent = '';
      X.$('#acs').innerHTML = contaV();
    },
    async pedeconta(v) {
      try {
        await Social.pede(um(v));
        X.manter();
        X.aviso('Pedido enviado.');
      } catch {
        X.aviso('O pedido não seguiu. Tenta de novo.');
      }
    },
    async ligaconta(v) {
      const [i, k] = v.split('|'),
        a = {
          ...um(i),
          conta: k
        };
      try {
        await guardaA(a);
        await Social.pede(a);
        X.manter();
        X.aviso('Pedido enviado.');
      } catch {
        X.aviso('O pedido não seguiu. Tenta de novo.');
      }
    },
    async desliga(v) {
      const a = um(v);
      try {
        await Loja.poe('convites', a.conta, null);
        await guardaA({
          ...a,
          conta: null
        });
        X.manter();
        X.aviso('Pedido cancelado.');
      } catch {
        X.aviso('Não foi possível cancelar.');
      }
    },
    async confirmam(v) {
      const [i, m] = v.split('|'),
        a = um(i);
      try {
        var _Social$dados2;
        await guardaA(comEtapa(a, m, Math.max(3, ((_Social$dados2 = Social.dados(a)) === null || _Social$dados2 === void 0 ? void 0 : _Social$dados2.et[m]) || 3)));
        X.manter();
        X.aviso(`${X.POR[m].nome} confirmada.`, 'Anular', () => guardaA(a).then(X.manter));
      } catch {
        X.aviso('Não ficou guardado. Tenta de novo.');
      }
    },
    removeatleta(v) {
      const a = um(v);
      X.folha(X.topoF('Remover atleta?') + `<p style="margin:10px 0 16px">${X.esc(a.nome)} sai da turma, com a foto, a avaliação e as observações.</p><p class="err" id="aterr" role="alert"></p><div style="display:flex;gap:10px"><button class="btn" style="flex:1" data-act="fecha">Cancelar</button><button class="btn go" style="flex:1" data-act="removesim" data-v="${v}">Remover</button></div>`);
    },
    async removesim(v, b) {
      const a = um(v);
      b.disabled = true;
      try {
        const cv = a.conta && Loja.convites[a.conta];
        const fb = a.foto && (await lerF(a.foto));
        await Loja.poe('atletas', v, null);
        if (a.foto) Loja.apagaF(a.foto).catch(() => {});
        if ((cv === null || cv === void 0 ? void 0 : cv.a) === v) await Loja.poe('convites', a.conta, null);
        X.fecha();
        X.vai('t-turma');
        X.aviso(`${a.nome} saiu da turma.`, 'Anular', async () => {
          try {
            if (fb) a.foto = await Loja.guardaF('at' + Date.now().toString(36), fb);else delete a.foto;
          } catch {
            delete a.foto;
          }
          return guardaA(a).then(() => (cv === null || cv === void 0 ? void 0 : cv.a) === v && Loja.poe('convites', a.conta, cv)).then(X.manter, () => X.aviso('Não foi possível anular.'));
        });
      } catch {
        b.disabled = false;
        X.$('#aterr').textContent = 'Não foi possível remover. Tenta de novo.';
      }
    },
    anivel(v) {
      var _X$$13;
      S.an = +v;
      X.manter();
      (_X$$13 = X.$(`[data-act=anivel][data-v="${v}"]`)) === null || _X$$13 === void 0 || _X$$13.focus({
        preventScroll: true
      });
    },
    async tiraobs(v) {
      const [id, i] = v.split('|'),
        a = um(id);
      try {
        await guardaA({
          ...a,
          obs: a.obs.filter((_, k) => k != i)
        });
        X.manter();
        X.aviso('Observação apagada.', 'Anular', () => guardaA({
          ...um(id),
          obs: a.obs
        }).then(X.manter));
      } catch {
        X.aviso('Não foi possível apagar.');
      }
    },
    async tiraaula(v) {
      const a = Loja.aulas[v];
      try {
        await Loja.poe('aulas', v, null);
        X.manter();
        X.aviso('Aula apagada.', 'Anular', () => Loja.poe('aulas', v, a).then(X.manter));
      } catch {
        X.aviso('Não foi possível apagar.');
      }
    },
    pres(v) {
      S.abre = S.abre === v ? null : v;
      S.pq = '';
      X.manter();
    }
  };
  return {
    fichas: atletas,
    guardaFicha: guardaA,
    cara,
    cartoes: l => l.map(cartaoG).join(''),
    calendario,
    agendaV,
    agendaL,
    A,
    fotos,
    turma,
    fotoConta() {
      R = {
        v: '',
        conta: '',
        nao: false
      };
      if (C.u) URL.revokeObjectURL(C.u);
      C = {};
      return `<div class="afv" id="afv">${fotoV({})}</div><input type="file" id="afoto" accept="image/*" class="so-leitor" aria-label="Fotografia de meio corpo">`;
    },
    temFoto: () => !!C.img,
    retrato,
    miniatura() {
      const c = document.createElement('canvas');
      c.width = 180;
      c.height = 240;
      traca(c);
      return c.toDataURL('image/jpeg', .8);
    },
    proximas,
    mostraV,
    novidade,
    escolhe(n) {
      E.m = n;
    },
    liga(x) {
      X = x;
      X.slug = n => X.pega(n).id;
    },
    estado: () => {
      guardaCampos();
      return {
        S,
        E: {
          m: E.m,
          nota: E.nota
        }
      };
    },
    repoe(d) {
      var _d$S;
      if (d !== null && d !== void 0 && (_d$S = d.S) !== null && _d$S !== void 0 && _d$S.d) {
        S = d.S;
        Object.assign(E, d.E);
      }
    },
    vista: v => X.cab('Treinador', ' ') + (Aval.eMinha(v) ? Aval.vista(v) : v.startsWith('a-') ? ficha(v.slice(2)) : ({
      turma,
      aulas,
      resultados: resultadosV,
      presencas: presencasV,
      ligacoes: ligacoesV
    }[v] || corrigir)()),
    barra: (v, ic) => [['turma', 'turma', 'Atletas'], ['corrigir', 'meta', 'Corrigir'], ['aulas', 'agenda', 'Aulas'], ['', 'casa', 'Início']].map(([k, i, t]) => `<a href="#${k ? 't-' + k : 'inicio'}"${k === v || k === 'turma' && (v.startsWith('a-') || ['resultados', 'presencas', 'ligacoes'].includes(v)) ? ' aria-current="page"' : ''}>${ic(i)}${t}</a>`).join(''),
    tempo(t, c) {
      const m = X.$('#mom');
      if (!m || m.matches(':active') || !(c !== null && c !== void 0 && c.closest('.desk'))) return;
      S.t = t.t;
      if (t.dur) m.max = Math.ceil(t.dur);
      m.value = t.t;
      X.$('#momt').textContent = mmss(t.t);
    },
    input(t) {
      var _t$form;
      if ((t.id === 'azm' || t.id === 'aal') && C.img) {
        if (t.id === 'azm') C.z = +t.value;else C.dy = +t.value;
        return traca(X.$('#acv'));
      }
      if (t.id === 'ea' || t.id === 'eb') {
        let v = +t.value;
        if (t.id === 'ea') {
          E.a = Math.min(v, E.dur - 1);
          E.b = Math.min(Math.max(E.b, E.a + 1), E.a + MAXS);
        } else {
          E.b = Math.max(v, 1);
          E.a = Math.max(Math.min(E.a, E.b - 1), E.b - MAXS);
        }
        X.$('#ea').value = E.a;
        X.$('#eb').value = E.b;
        X.$('#eat').textContent = mmss(E.a);
        X.$('#ebt').textContent = mmss(E.b);
        X.$('#ever').currentTime = t.id === 'ea' ? E.a : E.b;
      }
      if (t.id === 'mom') {
        S.t = +t.value;
        X.$('#momt').textContent = mmss(S.t);
        X.manda('seekTo', S.t, true);
      }
      if (t.id === 'an' && ((_t$form = t.form) === null || _t$form === void 0 ? void 0 : _t$form.dataset.form) === 'atleta' && !R.conta) {
        R.nao = false;
        X.$('#acs').innerHTML = contaV();
      }
      if (t.id === 'q') {
        S.q = t.value;
        X.$('#lin').innerHTML = linhas();
        fotos();
      }
      if (t.id === 'pq') {
        S.pq = t.value;
        X.$('#pl').innerHTML = presencas(aulasL().find(s => s.id === S.abre));
      }
    },
    muda(t) {
      if (t.id === 'ef') escolher(t.files[0]);
      if (t.id === 'em') E.m = t.value;
      if (t.id === 'fn') {
        S.fn = t.value;
        X.$('#lin').innerHTML = linhas();
        fotos();
      }
      if (t.id === 'afoto') {
        escolheF(t.files[0]);
        t.value = '';
      }
      if (t.id === 'sc') X.$('#sfv').hidden = t.value !== 'curso';
      if (t.dataset.pres) {
        const s = aulasL().find(s => s.id === S.abre),
          i = t.dataset.pres,
          {
            id,
            ...d
          } = s;
        d.pres = t.checked ? [...s.pres, i] : s.pres.filter(x => x !== i);
        Loja.poe('aulas', id, d).then(() => {
          X.$('#np' + id).textContent = d.pres.length;
        }, () => {
          t.checked = !t.checked;
          X.aviso('Não ficou guardado. Tenta de novo.');
        });
      }
    },
    envia(f, el) {
      const {
        $
      } = X;
      if (f === 'regm') {
        const i = el.querySelector('input'),
          x = i.value.trim(),
          {
            a: id,
            m
          } = el.dataset,
          a = um(id);
        if (!x) return i.focus();
        guardaA({
          ...a,
          hist: [...a.hist, {
            q: new Date().toISOString(),
            m,
            e: a.et[m] || 0,
            x
          }].slice(-400)
        }).then(() => {
          i.value = '';
          refresca(id, m);
          X.aviso('Nota guardada.');
        }, () => X.aviso('Não ficou guardado. Tenta de novo.'));
        return;
      }
      if (f === 'com') {
        const i = $('#com'),
          v = i.value.trim();
        if (v) {
          comenta(v);
          i.value = '';
        }
        i.focus();
      }
      if (f === 'video') mandar();
      if (f === 'ses') {
        const t = $('#st').value.trim(),
          d = $('#sd').value,
          h = $('#sh').value,
          l = $('#sl').value.trim(),
          c = $('#sc').value,
          fim = c === 'curso' ? $('#sf').value : '',
          er = !t ? 'Escreve o tema.' : !d || !h ? 'Escolhe a data e a hora.' : c === 'curso' && !(fim > d) ? 'O último dia do curso tem de ser depois do primeiro.' : l && !X.eLink(l) ? 'O link tem de começar por https://' : '';
        if (er) {
          $('#serr').textContent = er;
          return;
        }
        Loja.poe('aulas', 's' + Date.now().toString(36), {
          t,
          dia: d,
          h,
          c,
          ...(fim ? {
            fim
          } : {}),
          onde: $('#so').value.trim(),
          nv: +$('#sn').value,
          link: l,
          pres: []
        }).then(() => {
          X.render();
          scrollTo(0, 0);
          X.aviso(c === 'curso' ? 'Curso marcado.' : 'Aula marcada.');
          if (Loja.naNuvem) setTimeout(() => Nuvem.vêAgenda().catch(() => {}), 1500);
        }, () => {
          $('#serr').textContent = 'Não ficou guardado. Tenta de novo.';
        });
      }
      if (f === 'finfo') {
        const a = um(el.dataset.id),
          g = i => $(i).value.trim(),
          b = el.querySelector('.go');
        b.disabled = true;
        guardaA({
          ...a,
          info: {
            ob: g('#fob'),
            pt: g('#fpt'),
            tb: g('#ftb')
          }
        }).then(() => {
          X.manter();
          X.aviso('Plano guardado.');
        }, () => {
          b.disabled = false;
          X.aviso('Não ficou guardado. Tenta de novo.');
        });
        return;
      }
      if (f === 'obs') {
        const o = $('#ob'),
          x = o.value.trim();
        if (!x) return o.focus();
        const a = um(o.form.dataset.id);
        guardaA({
          ...a,
          obs: [{
            q: new Date().toISOString(),
            x
          }, ...a.obs].slice(0, 100)
        }).then(() => {
          X.manter();
          X.aviso('Observação guardada.');
        }, () => X.aviso('Não ficou guardado. Tenta de novo.'));
      }
      if (f === 'atleta') {
        var _um3;
        const n = $('#an').value.trim().replace(/\s+/g, ' '),
          y = $('#ay').value.trim(),
          fm = $('#an').form,
          id = fm.dataset.id,
          ag = new Date().getFullYear(),
          er = !n ? 'Falta o nome do atleta.' : y && !(/^\d{4}$/.test(y) && +y > 1920 && +y <= ag) ? 'O ano de nascimento tem quatro números, como 2012.' : !id && atletas().some(a => X.norm(a.nome) === X.norm(n)) ? 'Já tens um atleta com este nome. Junta outro apelido.' : !R.pv.length ? 'Escolhe pelo menos uma prova.' : !R.lat && !id ? 'Escolhe a lateralidade: direito ou esquerdo.' : '';
        if (er) {
          $('#aterr').textContent = er;
          return;
        }
        const a = {
          ...(um(id) || {
            id: 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
            et: {},
            hist: [],
            obs: [],
            desde: hojeS()
          }),
          nome: n,
          nv: +$('#av').value,
          pv: provasOk(R.pv),
          lat: R.lat,
          ano: y ? +y : null,
          local: $('#al').value.trim()
        };
        const ig = !R.conta && !R.nao && igual(n, id);
        if (ig) {
          $('#acs').innerHTML = contaV();
          $('#aterr').innerHTML = `${X.esc(ig[1])} já tem conta. Toca no nome para ligar, ou <button type="button" class="link" data-act="semconta">é outra pessoa</button>`;
          return;
        }
        const antes = (_um3 = um(id)) === null || _um3 === void 0 ? void 0 : _um3.conta;
        a.conta = R.conta || null;
        const b = $('#folha .go'),
          velha = a.foto;
        b.disabled = true;
        (async () => {
          let nova = null;
          if (C.img) nova = await Loja.guardaF('at' + Date.now().toString(36), await retrato());
          if (nova) a.foto = nova;else if (C.tira) delete a.foto;
          try {
            await guardaA(a);
          } catch (x) {
            if (nova) Loja.apagaF(nova).catch(() => {});
            throw x;
          }
          if (velha && (nova || C.tira)) Loja.apagaF(velha).catch(() => {});
        })().then(async () => {
          if (antes && antes !== a.conta) await Loja.poe('convites', antes, null);
          if (a.conta && a.conta !== antes) await Social.pede(a);
        }).then(() => {
          if (!id && Clube.tranca(a.id)) {
            S.an = null;
            S.q = S.fn = '';
            return Clube.registado(n, 't-turma');
          }
          X.fecha();
          S.an = null;
          if (id) X.manter();else {
            S.q = S.fn = '';
            X.vai('t-a-' + a.id);
          }
          X.aviso(a.conta && a.conta !== antes ? `Pedido enviado a ${n}.` : id ? 'Alterações guardadas.' : `${n} está na turma.`);
        }, () => {
          b.disabled = false;
          $('#aterr').textContent = 'Não ficou guardado. Tenta de novo.';
        });
      }
    }
  };
})();