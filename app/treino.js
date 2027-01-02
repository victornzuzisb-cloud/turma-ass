const Treino = (() => {
  let X,
    S = {
      sel: new Set(),
      q: '',
      fim: null
    },
    rel;
  const ETAPAS = ['Não iniciado', 'A aprender', 'Com apoio', 'Consistente', 'Dominado'],
    DIZ = ['Ainda não experimentaste.', 'Percebes o movimento, mas ainda não sai.', 'Sai às vezes, ou com ajuda.', 'Sai quase sempre.', 'Sai limpo, sem tocar nos cones.'],
    QUAL = ['Quase tudo falhado', 'A meias', 'Quase tudo limpo'],
    LADOS = ['Os dois', 'Esquerdo', 'Direito'],
    ALVO = 10;
  const s = n => n === 1 ? '' : 's',
    passagens = n => `${n} passage${n === 1 ? 'm' : 'ns'}`,
    mmss = t => {
      t = Math.max(0, Math.floor(t));
      const h = Math.floor(t / 3600),
        m = Math.floor(t % 3600 / 60);
      return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(t % 60).padStart(2, '0');
    };
  const etapa = id => {
    var _X$U$et$id, _X$U$et;
    return (_X$U$et$id = (_X$U$et = X.U.et) === null || _X$U$et === void 0 ? void 0 : _X$U$et[id]) !== null && _X$U$et$id !== void 0 ? _X$U$et$id : X.U.ap[id] ? 3 : 0;
  };
  const muda = (id, e, q) => {
    var _U$et, _U$ap, _U$ap$id;
    const U = X.U;
    ((_U$et = U.et) !== null && _U$et !== void 0 ? _U$et : U.et = {})[id] = e;
    if (!e) delete U.et[id];
    if (e >= 3) (_U$ap$id = (_U$ap = U.ap)[id]) !== null && _U$ap$id !== void 0 ? _U$ap$id : _U$ap[id] = q || new Date().toISOString();else delete U.ap[id];
  };
  const trava = id => {
      var _X$U$av;
      return !!((_X$U$av = X.U.av) !== null && _X$U$av !== void 0 && _X$U$av[id]);
    },
    avisaT = () => X.aviso('Foi o treinador que avaliou. Só ele muda.', 'Mostrar vídeo', () => X.vai('enviar'));
  function poe(id, e) {
    if (trava(id)) {
      avisaT();
      return false;
    }
    muda(id, e);
    X.guarda();
    return true;
  }
  function aplica() {
    var _U$av;
    const a = Loja.naNuvem ? Nuvem.aval : undefined;
    if (a === undefined) return false;
    const U = X.U,
      av = (_U$av = U.av) !== null && _U$av !== void 0 ? _U$av : U.av = {},
      et = {};
    for (const [k, e] of Object.entries((a === null || a === void 0 ? void 0 : a.et) || {})) if (X.POR[k] && [1, 2, 3, 4].includes(e)) et[k] = e;
    let m = false;
    for (const k in av) if (!et[k]) {
      muda(k, av[k].p || 0, av[k].q);
      delete av[k];
      m = true;
    }
    for (const k in et) {
      const e = et[k];
      if (!av[k]) {
        av[k] = {
          p: etapa(k),
          q: U.ap[k] || ''
        };
        m = true;
      }
      if (av[k].e !== e || etapa(k) !== e) {
        var _reverse$find;
        av[k].e = e;
        muda(k, e, (_reverse$find = [...(a.hist || [])].reverse().find(h => (h === null || h === void 0 ? void 0 : h.m) === k && h.e >= 3)) === null || _reverse$find === void 0 ? void 0 : _reverse$find.q);
        m = true;
      }
    }
    if (m) X.guarda();
    return m;
  }
  function diasT() {
    const a = Loja.naNuvem && Nuvem.aval;
    if (!a) return [];
    const D = {},
      dia = q => {
        const d = new Date(q);
        return isNaN(d) ? '' : X.hoje(d);
      },
      em = d => {
        var _D$d;
        return (_D$d = D[d]) !== null && _D$d !== void 0 ? _D$d : D[d] = {
          d,
          m: new Map(),
          au: []
        };
      };
    for (const h of Array.isArray(a.hist) ? a.hist : []) {
      const d = dia(h === null || h === void 0 ? void 0 : h.q);
      if (!d || !X.POR[h.m]) continue;
      const x = em(d).m,
        o = x.get(h.m) || {
          m: h.m,
          e: 0,
          n: []
        };
      o.e = +h.e || 0;
      if (h.x) o.n.push(String(h.x).slice(0, 300));
      x.delete(h.m);
      x.set(h.m, o);
    }
    for (const s of Object.values(Loja.dono ? {} : Loja.aulas)) if ((s.pres || []).includes(a.id) && /^\d{4}-\d\d-\d\d$/.test(s.dia)) em(s.dia).au.push(String(s.t || 'Aula'));
    return Object.values(D).sort((p, q) => p.d < q.d ? 1 : -1);
  }
  const diaV = x => `<article class="cx diat"><h3>${new Date(x.d + 'T12:00').toLocaleDateString('pt-PT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  })}</h3>${x.au.map(t => `<p class="sub">Estiveste na aula: ${X.esc(t)}</p>`).join('')}${x.m.size ? `<ul>${[...x.m.values()].reverse().map(o => `<li class="item"><div><a href="#m-${o.m}"><b>${X.esc(X.POR[o.m].nome)}</b></a>${o.n.map(t => `<p>${X.esc(t)}</p>`).join('')}</div><span class="tag e${o.e}">${ETAPAS[o.e] || ''}</span></li>`).join('')}</ul>` : ''}</article>`;
  function avaliado() {
    const a = Loja.naNuvem && Nuvem.aval;
    if (!a) return '';
    const l = diasT();
    return `<section class="sec"><div class="entre"><h2>Avaliações do treinador</h2>${l.length > 2 || Aval.meu() ? `<a class="link" href="#avaliacoes">${Aval.meu() ? 'Ver tudo e as provas' : 'Ver todos os dias'}</a>` : ''}</div><p class="sub">${a.de ? `Feitas por ${X.esc(a.de)}. ` : ''}Só o treinador as muda.</p>${l.slice(0, 2).map(diaV).join('') || '<p class="cx" style="margin-top:12px">Ainda não tens avaliações. Aparecem aqui depois do treino.</p>'}</section>`;
  }
  const vAval = () => {
    const l = diasT();
    return X.cab('Avaliações') + `<div style="padding-top:20px"><h1 tabindex="-1">Avaliações do treinador</h1><p class="sub">Dia a dia, do mais recente para o mais antigo.</p></div>${Aval.meu()}${l.length ? '<h2 style="margin-top:26px">Manobras, dia a dia</h2>' : ''}${l.slice(0, 120).map(diaV).join('') || (Aval.meu() ? '' : '<p class="cx" style="margin-top:12px">Ainda não tens avaliações.</p>')}`;
  };
  const vale = m => {
    const o = OFICIAL[m.nome];
    return o ? 'EDCBA'.indexOf(o[0]) * 10 + 10 + +o.slice(1) : 0;
  };
  const ganhos = () => X.MN.reduce((t, m) => t + vale(m) * etapa(m.id) / 4, 0);
  const minimo = m => m.fam === 1 ? '3 voltas' : m.fam > 5 ? '' : '4 cones';
  function factos(m) {
    const o = OFICIAL[m.nome],
      l = [['Grupo', X.CATS.find(c => c[0] === m.fam)[1]]];
    if (o) l.push(['World Skate', `Nível ${o[0]}, ${vale(m)} pontos`]);
    if (minimo(m)) l.push(['Para contar', minimo(m)]);
    return `<dl class="factos">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
  }
  function nivel(m) {
    const e = etapa(m.id),
      v = vale(m);
    if (trava(m.id)) return `<h2>Como te sai?</h2><div class="cx" style="margin-top:12px"><div class="degraus fixo" role="img" aria-label="${ETAPAS[e]}">${[1, 2, 3, 4].map(i => `<span class="${i <= e ? 'cheia' : ''}"></span>`).join('')}</div><p style="margin-top:10px"><b>${ETAPAS[e]}.</b> ${DIZ[e]}</p>${v ? `<p class="sub">${Math.round(v * e / 4)} de ${v} pontos</p>` : ''}<p class="sub" style="margin-top:6px">Avaliado pelo treinador. Só ele muda. Se já te sai melhor, <a href="#enviar">mostra-lhe um vídeo</a>.</p></div>`;
    return `<h2>Como te sai?</h2><div class="cx" style="margin-top:12px"><div class="degraus" role="radiogroup" aria-label="Como te sai">${[1, 2, 3, 4].map(i => `<button role="radio" aria-checked="${i === e}" class="${i <= e ? 'cheia' : ''}" data-act="degrau" data-v="${m.id}|${i}" aria-label="${ETAPAS[i]}. ${DIZ[i]}"></button>`).join('')}</div><p style="margin-top:10px"><b>${ETAPAS[e]}.</b> ${DIZ[e]}</p>${v ? `<p class="sub">${Math.round(v * e / 4)} de ${v} pontos</p>` : ''}${e ? `<button class="link" data-act="degrau" data-v="${m.id}|0">Voltar ao início</button>` : ''}</div>`;
  }
  const daManobra = m => `${factos(m)}<section class="sec" id="nivel">${nivel(m)}</section><button class="btn cheio" style="margin-top:12px" data-act="aotreino" data-v="${m.id}">${X.ic('mais')}Juntar ao treino</button>`;
  function progresso() {
    const l = X.obrig(),
      c = [0, 0, 0, 0, 0];
    l.forEach(m => c[etapa(m.id)]++);
    const max = X.MN.reduce((t, m) => t + vale(m), 0);
    return `<section class="cx pgc"><div class="entre"><h2>Manobra a manobra</h2><a class="link" href="#lista">Abrir a lista</a></div><p class="sub">Cada quadrado enche à medida que a dominas.</p>${X.NIVEIS.map((t, n) => {
      const q = X.lista(n),
        f = q.filter(m => etapa(m.id) >= 3).length;
      return `<div class="pgn m${n}"><span class="entre"><h3>${t}</h3><span class="sub">${f} de ${q.length}</span></span><div class="mapa">${q.map((m, i) => `<a href="#m-${m.id}" class="e${etapa(m.id)}" aria-label="${X.esc(m.nome)}, ${ETAPAS[etapa(m.id)]}" title="${X.esc(m.nome)}" style="--p:${etapa(m.id) * 25}%"><span>${i + 1}</span></a>`).join('')}</div></div>`;
    }).join('')}</section>
 <section class="cx pgc"><h2>Em que ponto estás</h2><div class="pgb" role="img" aria-label="${ETAPAS.map((e, i) => `${e}: ${c[i]}`).join(', ')}">${c.map((n, i) => n ? `<i class="t${i}" style="flex:${n}"></i>` : '').join('')}</div><ul class="pgl">${ETAPAS.map((e, i) => `<li><i class="t${i}"></i><div><b>${e}</b><small>${DIZ[i]}</small></div><strong>${c[i]}</strong></li>`).join('')}</ul></section>
 ${X.prova().f ? '' : `<section class="cx pgc"><div class="entre"><h2>Pontos de manobra</h2><span><span class="pgq">${Math.round(ganhos())}</span> <span class="sub">de ${X.num(max)}</span></span></div><div class="barrap"><i style="width:${max ? ganhos() / max * 100 : 0}%"></i></div><p class="sub" style="margin-top:8px">Pela tabela da World Skate.</p></section>`}`;
  }
  const T = () => X.U.treino,
    doT = (t = T()) => {
      var _t$g$t$v;
      return t.g ? ((_t$g$t$v = t.g[t.v]) === null || _t$g$t$v === void 0 ? void 0 : _t$g$t$v.l) || [] : t.l;
    },
    hist = () => X.U.treinos || [],
    total = t => t.l.reduce((a, e) => a + e.n, 0),
    cumpre = l => l.filter(e => e.n >= e.alvo).length,
    quer = m => {
      var _X$U$qt;
      return ((_X$U$qt = X.U.qt) === null || _X$U$qt === void 0 ? void 0 : _X$U$qt[m]) || ALVO;
    },
    nova = (m, a, p) => ({
      m,
      n: 0,
      alvo: a || quer(m),
      q: null,
      lado: {
        E: 1,
        D: 2
      }[p] || 0
    }),
    PE = {
      D: 'pé direito',
      E: 'pé esquerdo'
    };
  const int = (v, a, b, d) => Number.isInteger(+v) && +v >= a && +v <= b ? +v : d,
    exs = l => (Array.isArray(l) ? l : []).filter(e => X.POR[e === null || e === void 0 ? void 0 : e.m]).slice(0, 40).map(e => ({
      m: e.m,
      n: int(e.n, 0, 999, 0),
      alvo: int(e.alvo, 1, 99, ALVO),
      q: [0, 1, 2].includes(e.q) ? e.q : null,
      lado: int(e.lado, 0, 2, 0)
    })),
    trs = l => (Array.isArray(l) ? l : []).filter(t => t && /^[a-z0-9]{4,20}$/.test(t.id) && !isNaN(new Date(t.q))).map(t => ({
      id: t.id,
      q: new Date(t.q).toISOString(),
      dur: int(t.dur, 0, 86400, 0),
      cones: int(t.cones, 3, 40, 20),
      l: exs(t.l),
      nota: String(t.nota || '').slice(0, 400)
    }));
  function sugestao() {
    const o = X.obrig(),
      a = o.filter(m => etapa(m.id) >= 3).slice(-1),
      b = o.filter(m => [1, 2].includes(etapa(m.id))).slice(0, 2),
      c = o.filter(m => !etapa(m.id)).slice(0, 4 - b.length);
    return [...a, ...b, ...c].map(m => m.id);
  }
  const plano = () => {
    const p = (X.U.plano || []).filter(i => X.POR[i]);
    return p.length ? p : sugestao();
  };
  const fichas = () => Loja.dono ? Treinador.fichas().filter(a => !Clube.tranca(a.id)) : [],
    comA = () => Loja.dono && X.U.tmodo !== 'eu',
    escolhidos = () => {
      const c = new Set(X.U.comq || []);
      return fichas().filter(a => c.has(a.id));
    };
  function mandado() {
    var _Nuvem$aval;
    const p = Loja.naNuvem && !Loja.dono && ((_Nuvem$aval = Nuvem.aval) === null || _Nuvem$aval === void 0 ? void 0 : _Nuvem$aval.pl);
    if (!p || !Array.isArray(p.l) || isNaN(new Date(p.q))) return null;
    const l = p.l.filter(e => Array.isArray(e) && X.POR[e[0]]).slice(0, 20).map(([m, a]) => [m, int(a, 1, 99, ALVO)]);
    return l.length ? {
      q: p.q,
      l,
      pe: PE[p.pe] ? p.pe : '',
      feito: hist().some(t => t.pl === p.q)
    } : null;
  }
  function começa(l, o = {}) {
    var _o$pe, _mandado;
    if (!o.at) (_o$pe = o.pe) !== null && _o$pe !== void 0 ? _o$pe : o.pe = (_mandado = mandado()) === null || _mandado === void 0 ? void 0 : _mandado.pe;
    X.U.treino = {
      ini: Date.now(),
      ult: Date.now(),
      cones: X.U.linha || 20,
      ...(o.at ? {
        g: Object.fromEntries(o.at.map(a => [a.id, {
          nome: a.nome,
          ...(a.lat ? {
            pe: a.lat
          } : {}),
          l: l.map(([m, n]) => nova(m, n, a.lat))
        }])),
        v: o.at[0].id
      } : {
        l: l.map(([m, n]) => nova(m, n, o.pe)),
        ...(o.pe ? {
          pe: o.pe
        } : {})
      }),
      ...(o.pl ? {
        pl: o.pl
      } : {})
    };
    if (!o.pl) X.U.plano = [];
    S.fim = null;
    X.guarda();
    X.render();
    scrollTo(0, 0);
    relogio();
  }
  const toca = () => {
    T().ult = Date.now();
    X.guarda();
  };
  const dura = t => (Math.min(Date.now(), t.ult + 6e5) - t.ini) / 1000;
  const cartaoT = (e, i) => {
    const m = X.POR[e.m],
      ok = e.n >= e.alvo,
      fx = !!T().pl,
      op = [5, 10, 15, 20, 30];
    if (!op.includes(e.alvo)) op.push(e.alvo), op.sort((a, b) => a - b);
    return `<article class="cx ex" data-i="${i}"><div class="entre"><h3>${X.esc(m.nome)}</h3><span class="mexe"><button class="ico" data-act="tvideo" data-v="${m.id}" aria-label="Ver o vídeo de ${X.esc(m.nome)}">${X.ic('clipe')}</button>${fx ? '' : `<button class="ico" data-act="ttira" data-v="${i}" aria-label="Tirar ${X.esc(m.nome)}">${X.ic('x')}</button>`}</span></div>
 <div class="conta"><button class="btn" data-act="tmais" data-v="${i}|-1" aria-label="Menos uma passagem"${e.n ? '' : ' disabled'}>−1</button><p aria-live="polite" class="${ok ? 'cumpriu' : ''}"><b>${e.n}</b> de ${e.alvo}</p><button class="btn go" data-act="tmais" data-v="${i}|1" aria-label="Mais uma passagem">+1</button><button class="btn go" data-act="tmais" data-v="${i}|5" aria-label="Mais cinco passagens">+5</button></div>
 ${e.n ? `<div class="segm" role="group" aria-label="Como saiu">${QUAL.map((t, k) => `<button data-act="tqual" data-v="${i}|${k}" aria-pressed="${e.q === k}">${t}</button>`).join('')}</div>` : ''}
 <div class="opcoes"><label>Pé<select data-tl="${i}">${LADOS.map((t, k) => `<option value="${k}"${k === e.lado ? ' selected' : ''}>${t}</option>`).join('')}</select></label>${fx ? `<p class="sub">O treinador pediu ${passagens(e.alvo)}.</p>` : `<label>Objetivo<select data-ta="${i}">${op.map(k => `<option value="${k}"${k === e.alvo ? ' selected' : ''}>${k} passagens</option>`).join('')}</select></label>`}</div></article>`;
  };
  const comCones = t => !t.l.length || t.l.some(e => {
    var _X$POR$e$m;
    const f = (_X$POR$e$m = X.POR[e.m]) === null || _X$POR$e$m === void 0 ? void 0 : _X$POR$e$m.fam;
    return f < 7 || f > 18 && f < 30;
  });
  const abas = () => {
    const t = T();
    return t.g ? `<div class="tats" role="group" aria-label="Atleta">${Object.entries(t.g).map(([i, a]) => `<button data-act="tver" data-v="${X.esc(i)}" aria-pressed="${i === t.v}"><b>${X.esc(a.nome.split(' ').slice(0, 2).join(' '))}</b><small>${cumpre(a.l)} de ${a.l.length}</small></button>`).join('')}</div>` : '';
  };
  const feitosV = () => `${cumpre(doT())} de ${doT().length} objetivos`;
  function aDecorrer() {
    var _t$g$t$v2, _t$g$t$v3;
    const t = T(),
      l = doT();
    return `<div class="placar"><div class="entre"><div><h1 tabindex="-1">${t.g ? 'Treino com atletas' : 'Treino a decorrer'}</h1><p><span id="relogio">${mmss(dura(t))}</span>, <span id="feitos">${feitosV()}</span></p>${PE[t.g ? (_t$g$t$v2 = t.g[t.v]) === null || _t$g$t$v2 === void 0 ? void 0 : _t$g$t$v2.pe : t.pe] ? `<p>${t.g ? X.esc(t.g[t.v].nome.split(' ')[0]) + ' treina' : 'Treinas'} com o ${PE[t.g ? t.g[t.v].pe : t.pe]}</p>` : ''}</div><button class="btn claro" data-act="tfim">Terminar</button></div>${comCones({
      l
    }) ? `<div class="entre" style="margin-top:12px"><b>Cones na linha</b><span class="passos2"><button class="ico" data-act="tcones" data-v="-1" aria-label="Menos um cone">−</button><b id="ncones">${t.cones}</b><button class="ico" data-act="tcones" data-v="1" aria-label="Mais um cone">+</button></span></div>` : ''}</div>
 <div id="tabas">${abas()}</div>${t.g ? `<h2 class="tqm">${X.esc(((_t$g$t$v3 = t.g[t.v]) === null || _t$g$t$v3 === void 0 ? void 0 : _t$g$t$v3.nome) || '')}</h2>` : ''}<div id="exs">${l.map(cartaoT).join('') || '<div class="cx"><h2>Escolhe o que vais treinar</h2><p class="sub">Junta uma manobra para começares a contar.</p></div>'}</div>${t.pl ? '' : `<button class="largar cheio" style="margin-top:14px" data-act="tescolhe">${X.ic('mais')}<b>Juntar manobra</b></button>`}<button class="link" data-act="tcancela" style="margin-top:8px">Cancelar este treino</button>`;
  }
  function resumo(t) {
    const sobe = t.l.filter(e => e.q === 2 && e.n >= 10 && etapa(e.m) < 3 && !trava(e.m)),
      cones = total(t) * t.cones;
    return `<section class="cx" style="margin-top:20px"><div class="entre"><h2>Treino guardado</h2><a class="link" href="#rel-s${new Date(t.q).getTime()}">Ver relatório</a></div><div class="cartoes tresd"><div class="dado"><b>${mmss(t.dur)}</b><span>de treino</span></div><div class="dado"><b>${total(t)}</b><span>passage${total(t) === 1 ? 'm' : 'ns'}</span></div>${comCones(t) ? `<div class="dado"><b>${X.num(cones)}</b><span>cones</span></div>` : ''}</div>${sobe.map(e => `<div class="item"><div><b>${X.esc(X.POR[e.m].nome)}</b><div class="sub">Saiu quase sempre limpo em ${passagens(e.n)}.</div></div><button class="btn go" data-act="tsobe" data-v="${e.m}">Passar a Consistente</button></div>`).join('')}</section>`;
  }
  function relatos() {
    const R = {};
    for (const a of fichas()) for (const t of trs(a.tr)) {
      var _t$id, _R$_t$id;
      const r = (_R$_t$id = R[_t$id = t.id]) !== null && _R$_t$id !== void 0 ? _R$_t$id : R[_t$id] = {
        id: 'g' + t.id,
        q: t.q,
        dur: t.dur,
        cones: t.cones,
        at: []
      };
      r.at.push({
        a,
        nome: a.nome,
        l: t.l,
        nota: t.nota
      });
    }
    const r = [...Object.values(R), ...hist().map((t, i) => ({
        id: 's' + new Date(t.q).getTime(),
        q: t.q,
        dur: t.dur,
        cones: t.cones,
        i,
        pl: t.pl,
        at: [{
          nome: X.U.nome || 'Tu',
          l: t.l,
          nota: ''
        }]
      }))],
      v = Loja.naNuvem && !Loja.dono && Nuvem.aval;
    if (v) r.push(...trs(v.tr).map(t => ({
      id: 't' + t.id,
      q: t.q,
      dur: t.dur,
      cones: t.cones,
      de: String(v.de || 'o treinador'),
      at: [{
        nome: X.U.nome,
        l: t.l,
        nota: t.nota
      }]
    })));
    return r.sort((a, b) => a.q < b.q ? 1 : -1);
  }
  const contaR = r => {
      const l = r.at.flatMap(a => a.l);
      return {
        n: l.reduce((s, e) => s + e.n, 0),
        f: cumpre(l),
        t: l.length,
        p: l.length ? Math.round(l.reduce((s, e) => s + Math.min(1, e.n / e.alvo), 0) / l.length * 100) : 0
      };
    },
    quemR = r => r.de ? `Com ${r.de}` : r.at[0].a ? r.at.length > 2 ? `${r.at.length} atletas` : r.at.map(a => a.nome).join(' e ') : r.pl ? 'Pedido pelo treinador' : 'Treino individual';
  const diaR = (q, o) => {
    const t = new Date(q).toLocaleDateString('pt-PT', o || {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  const linhaR = r => {
    const c = contaR(r);
    return `<a href="#rel-${r.id}"><span class="rdia"><b>${new Date(r.q).getDate()}</b><small>${new Date(r.q).toLocaleDateString('pt-PT', {
      month: 'short'
    }).replace('.', '')}</small></span><span><b>${X.esc(quemR(r))}</b><small>${mmss(r.dur)}, ${passagens(c.n)}</small></span><span class="rpc"><b>${c.p}%</b><small>do objetivo</small></span>${X.ic('seta')}</a>`;
  };
  function vRelatorio(id) {
    const r = relatos().find(x => x.id === id),
      cab = X.cab('Relatório');
    if (!r) return cab + '<div style="padding-top:20px"><h1 tabindex="-1">Relatório do treino</h1><p class="sub" style="margin-top:8px">Este treino já não existe.</p><a class="btn go" style="margin-top:14px" href="#treino">Ir para Treino</a></div>';
    const c = contaR(r),
      meu = r.at[0].a,
      linha = (e, a) => {
        const k = (a === null || a === void 0 ? void 0 : a.a) && e.q === 2 && e.n >= 10 && (a.a.et[e.m] || 0) < 3;
        return `<li><div class="entre"><a href="#m-${e.m}">${X.esc(X.POR[e.m].nome)}</a><span><b>${e.n}</b> de ${e.alvo}</span></div><div class="barrap"><i class="${e.n >= e.alvo ? '' : 'meio'}" style="width:${Math.min(100, e.n / e.alvo * 100)}%"></i></div><small>${e.n ? `${e.q === null ? 'Sem nota de qualidade' : QUAL[e.q]}, ${e.lado ? 'pé ' + LADOS[e.lado].toLowerCase() : 'os dois pés'}` : 'Não treinou'}</small>${k ? `<button class="btn" data-act="rsobe" data-v="${X.esc(a.a.id)}|${e.m}">Passar a Consistente</button>` : ''}</li>`;
      };
    return cab + `<div style="padding-top:20px"><h1 tabindex="-1">Relatório do treino</h1><p class="sub">${diaR(r.q)}, às ${new Date(r.q).toLocaleTimeString('pt-PT', {
      hour: '2-digit',
      minute: '2-digit'
    })}. ${X.esc(quemR(r))}.</p></div><div class="cartoes tresd"><div class="dado"><b>${mmss(r.dur)}</b><span>de treino</span></div><div class="dado"><b>${c.n}</b><span>passage${c.n === 1 ? 'm' : 'ns'}</span></div><div class="dado"><b>${c.f}<small>/${c.t}</small></b><span>objetivos</span></div></div>
 ${r.at.map(a => {
      const q = contaR({
        at: [a]
      });
      return `<section class="cx relA"><div class="entre"><h2>${a.a ? `<a href="#t-a-${X.esc(a.a.id)}">${X.esc(a.nome)}</a>` : X.esc(a.nome)}</h2><b class="rp">${q.p}%</b></div><p class="sub">${q.f} de ${q.t} objetivos cumpridos, ${passagens(q.n)}.</p><ul>${a.l.map(e => linha(e, a)).join('')}</ul>${a.a ? `<div class="acoes"><button class="btn" data-act="avaliar1" data-v="${X.esc(a.a.id)}">Avaliar este treino por critérios</button></div><form class="form rnota" data-form="rnota" data-a="${X.esc(a.a.id)}" data-t="${X.esc(r.id.slice(1))}"><label for="rn-${X.esc(a.a.id)}">Nota para ${X.esc(a.nome.split(' ')[0])}</label><textarea id="rn-${X.esc(a.a.id)}" rows="2" maxlength="400" placeholder="O que correu bem e o que falta">${X.esc(a.nota)}</textarea><button class="btn">Guardar nota</button></form>` : a.nota ? `<div class="rnt"><b>Nota do treinador</b><p class="ptxt">${X.esc(a.nota)}</p></div>` : ''}</section>`;
    }).join('')}
 <div class="acoes" style="margin-top:16px"><button class="btn go" data-act="rpartilha" data-v="${r.id}">Partilhar</button>${r.de ? '' : `<button class="btn" data-act="rrepete" data-v="${r.id}">Repetir</button><button class="btn" data-act="rapaga" data-v="${r.id}">Apagar</button>`}</div>${meu ? '<p class="credito">Cada atleta com a conta ligada vê a sua parte deste relatório em Treino.</p>' : ''}`;
  }
  const textoR = r => `Treino de ${new Date(r.q).toLocaleDateString('pt-PT')}, ${mmss(r.dur)}\n\n` + r.at.map(a => `${a.nome}\n` + a.l.map(e => `${X.POR[e.m].nome}: ${e.n} de ${e.alvo}${e.q === null || !e.n ? '' : ', ' + QUAL[e.q].toLowerCase()}`).join('\n') + (a.nota ? `\nNota: ${a.nota}` : '')).join('\n\n') + '\n\nTurma Skating ASS';
  const mexeTr = (a, id, f) => {
    const l = (a.tr || []).map(t => t.id === id ? f(t) : t).filter(Boolean);
    return Treinador.guardaFicha({
      ...a,
      tr: l
    });
  };
  const linhaP = i => {
    const m = X.POR[i],
      q = quer(i),
      n = X.esc(m.nome);
    return `<li class="tpl"><a href="#m-${i}" aria-label="${n}">${X.foto(m.v[0][1], 0)}</a><div><b>${n}</b>${comA() ? '' : `<small>${ETAPAS[etapa(i)]}</small>`}<div class="qtd"><button data-act="tqt" data-v="${i}|-5" aria-label="Menos passagens em ${n}"${q < 2 ? ' disabled' : ''}>−</button><input data-tq="${i}" inputmode="numeric" maxlength="2" value="${q}" aria-label="Passagens em ${n}"><button data-act="tqt" data-v="${i}|5" aria-label="Mais passagens em ${n}"${q > 98 ? ' disabled' : ''}>+</button><span>passagens</span></div></div><button class="ico" data-act="tpfora" data-v="${i}" aria-label="Tirar ${n}">${X.ic('x')}</button></li>`;
  };
  function quemV() {
    const f = fichas(),
      l = escolhidos();
    return `<section class="cx tqv"><div class="entre"><h2>Atletas</h2><button class="link" data-act="tquem">${l.length ? 'Mudar' : 'Escolher'}</button></div>${!f.length ? '<p class="sub">Ainda não registaste atletas. <a href="#t-turma">Registar atletas</a></p>' : l.length ? `<div class="tqs">${l.slice(0, 8).map(a => `<span>${Treinador.cara(a)}${X.esc(a.nome.split(' ')[0])}</span>`).join('')}${l.length > 8 ? `<span>e mais ${l.length - 8}</span>` : ''}</div>` : '<p class="sub">Escolhe quem vai treinar. Contas as passagens de cada um.</p>'}</section>`;
  }
  const listaQ = () => {
      const q = X.norm(S.q.trim()),
        l = fichas().filter(a => !q || X.norm(a.nome).includes(q));
      return l.map(a => `<label><input type="checkbox" data-tw="${X.esc(a.id)}"${S.sel.has(a.id) ? ' checked' : ''}>${Treinador.cara(a)}<span>${X.esc(a.nome)}<small>${X.NIVEIS[a.nv]}${a.lat ? ', ' + PE[a.lat] : ''}</small></span></label>`).join('') || '<p class="sub">Ninguém com esse nome.</p>';
    },
    rotuloQ = () => S.sel.size ? `Treinar com ${S.sel.size} atleta${s(S.sel.size)}` : 'Nenhum atleta';
  function pedidoV() {
    const p = mandado();
    if (!p) return '';
    return `<section class="cx tpd"><div class="entre"><h2>Pedido pelo treinador</h2>${p.feito ? '<span class="tag e1">Feito</span>' : ''}</div><p class="sub">${diaR(p.q)}. As quantidades são dele.${p.pe ? ` Treina com o ${PE[p.pe]}.` : ''}</p><ul>${p.l.map(([m, n]) => `<li><a href="#m-${m}">${X.esc(X.POR[m].nome)}</a><span>${passagens(n)}</span></li>`).join('')}</ul><button class="btn ${p.feito ? '' : 'go'} cheio" data-act="tpedido">${p.feito ? 'Fazer outra vez' : 'Começar este treino'}</button></section>`;
  }
  function enviadosV() {
    if (!comA()) return '';
    const g = {};
    for (const a of fichas()) {
      var _a$pl, _a$pl$q, _g$_a$pl$q, _Social$dados;
      if (!((_a$pl = a.pl) !== null && _a$pl !== void 0 && _a$pl.q) || Social.estado(a) !== 'sim') continue;
      ((_g$_a$pl$q = g[_a$pl$q = a.pl.q]) !== null && _g$_a$pl$q !== void 0 ? _g$_a$pl$q : g[_a$pl$q] = []).push([a, (((_Social$dados = Social.dados(a)) === null || _Social$dados === void 0 ? void 0 : _Social$dados.treinos) || []).some(t => t.pl === a.pl.q)]);
    }
    const l = Object.entries(g).sort((a, b) => a[0] < b[0] ? 1 : -1).slice(0, 3);
    return l.length ? `<section class="cx tpd"><h2>Enviados aos atletas</h2><ul>${l.map(([q, v]) => `<li><span><b>${diaR(q, {
      day: 'numeric',
      month: 'long'
    })}</b><small>${v.map(([a, f]) => `${X.esc(a.nome.split(' ')[0])}: ${f ? 'feito' : 'por fazer'}`).join(', ')}</small></span><span>${v.filter(x => x[1]).length} de ${v.length}</span></li>`).join('')}</ul></section>` : '';
  }
  function vista() {
    if (T()) return X.cab('Treino') + aDecorrer();
    const p = plano(),
      meu = (X.U.plano || []).length,
      ca = comA(),
      n = ca ? escolhidos().length : 0,
      R = relatos(),
      d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    const sem = R.filter(t => new Date(t.q) >= d),
      pas = sem.reduce((a, t) => a + contaR(t).n, 0);
    return X.cab('Treino') + (S.fim ? resumo(S.fim) : '') + `<div style="padding-top:20px"><h1 tabindex="-1">${S.fim ? 'O próximo treino' : 'Treino'}</h1><p class="sub">${ca ? 'Escolhe os atletas, as manobras e quantas passagens cada um faz.' : `${meu ? 'As manobras que escolheste.' : 'Escolhidas pelo teu nível.'} Conta cada passagem e diz como saiu.`}</p></div>
 ${Loja.dono ? `<div class="segm" role="group" aria-label="Quem treina"><button data-act="tmodo" data-v="at" aria-pressed="${ca}">Com atletas</button><button data-act="tmodo" data-v="eu" aria-pressed="${!ca}">Só eu</button></div>` : ''}${pedidoV()}${ca ? quemV() : ''}
 <section class="cx tqv"><div class="entre"><h2>${ca ? 'Manobras e quantidade' : mandado() ? 'Ou escolhe tu' : 'Manobras'}</h2><button class="link" data-act="tescolhe">Juntar manobra</button></div><ol class="passos">${p.map(linhaP).join('')}</ol></section>
 <div class="acoes"><button class="btn go" style="flex:1 1 150px" data-act="tcomeca">${ca && n ? `Começar com ${n} atleta${s(n)}` : 'Começar treino'}</button>${ca ? '<button class="btn" style="flex:1 1 130px" data-act="tenvia">Enviar aos atletas</button>' : ''}</div>${ca ? '<p class="sub" style="margin-top:8px">Começar conta tudo aqui, no teu telefone. Enviar manda o treino para cada atleta fazer sozinho.</p>' : ''}${enviadosV()}
 <section class="sec"><h2>Esta semana</h2><div class="cartoes tresd"><div class="dado"><b>${sem.length}</b><span>treino${s(sem.length)}</span></div><div class="dado"><b>${mmss(sem.reduce((a, t) => a + t.dur, 0))}</b><span>de treino</span></div><div class="dado"><b>${pas}</b><span>passage${pas === 1 ? 'm' : 'ns'}</span></div></div></section>
 <section class="sec"><h2>Relatórios</h2>${R.length ? `<div class="cx rels">${R.slice(0, S.todos ? 200 : 10).map(linhaR).join('')}</div>${R.length > 10 && !S.todos ? `<button class="link" data-act="rtodos">Ver todos (${R.length})</button>` : ''}` : '<p class="sub">Cada treino que terminares fica aqui com o seu relatório.</p>'}</section>`;
  }
  const relogio = () => {
    clearInterval(rel);
    if (T()) rel = setInterval(() => {
      if (!T()) return clearInterval(rel);
      const t = mmss(dura(T()));
      X.$$('#relogio,#relogio2').forEach(e => e.textContent = t);
    }, 1000);
  };
  const aviso2 = r => T() && r !== 'treino' && r !== 'conta' && !r.startsWith('m-') ? `<a class="decorre" href="#treino">${X.ic('meta')}<b>Treino a decorrer</b><span id="relogio2">${mmss(dura(T()))}</span></a>` : '';
  function pinta(i, foco) {
    var _X$$;
    const a = X.$(`.ex[data-i="${i}"]`);
    a.outerHTML = cartaoT(doT()[i], i);
    X.$('#feitos').textContent = feitosV();
    if (T().g) X.$('#tabas').innerHTML = abas();
    if (foco) (_X$$ = X.$(`.ex[data-i="${i}"] [data-act="${foco[0]}"][data-v="${foco[1]}"]`)) === null || _X$$ === void 0 || _X$$.focus({
      preventScroll: true
    });
  }
  const pedido = () => mandado();
  const deAtleta = a => trs(a.tr).sort((p, q) => p.q < q.q ? 1 : -1);
  function relatosA(a) {
    const l = deAtleta(a);
    return l.length ? `<div class="cx rels">${l.slice(0, 30).map(t => {
      const c = contaR({
        at: [t]
      });
      return `<a href="#rel-g${t.id}"><span class="rdia"><b>${new Date(t.q).getDate()}</b><small>${new Date(t.q).toLocaleDateString('pt-PT', {
        month: 'short'
      }).replace('.', '')}</small></span><span><b>${c.f} de ${c.t} objetivos</b><small>${mmss(t.dur)}, ${passagens(c.n)}${t.nota ? '. ' + X.esc(t.nota.slice(0, 80)) : ''}</small></span><span class="rpc"><b>${c.p}%</b><small>do objetivo</small></span>${X.ic('seta')}</a>`;
    }).join('')}</div>` : '';
  }
  function pedidoA(a) {
    var _a$pl2, _Social$dados2;
    if (!((_a$pl2 = a.pl) !== null && _a$pl2 !== void 0 && _a$pl2.q) || !Array.isArray(a.pl.l) || Social.estado(a) !== 'sim') return '';
    const f = (((_Social$dados2 = Social.dados(a)) === null || _Social$dados2 === void 0 ? void 0 : _Social$dados2.treinos) || []).some(t => t.pl === a.pl.q);
    return `<section class="cx tpd"><div class="entre"><h2>Treino que pediste</h2><span class="tag ${f ? 'e1' : 'e2'}">${f ? 'Feito' : 'Por fazer'}</span></div><p class="sub">${diaR(a.pl.q)}.</p><ul>${a.pl.l.filter(e => X.POR[e[0]]).map(([m, n]) => `<li><a href="#m-${m}">${X.esc(X.POR[m].nome)}</a><span>${passagens(n)}</span></li>`).join('')}</ul></section>`;
  }
  function prepara(a, l) {
    if (T()) {
      X.vai('treino');
      return X.aviso('Já tens um treino a decorrer.');
    }
    const U = X.U,
      antes = [U.tmodo, U.comq, U.plano];
    U.tmodo = 'at';
    U.comq = [a.id];
    if (l.length) U.plano = l;
    S.fim = null;
    X.guarda();
    X.vai('treino');
    X.aviso(`Treino preparado para ${a.nome.split(' ')[0]}.`, 'Anular', () => {
      [U.tmodo, U.comq, U.plano] = antes;
      X.guarda();
      X.manter();
    });
  }
  const poeQ = (i, n) => {
    var _X$U, _X$U$qt2;
    ((_X$U$qt2 = (_X$U = X.U).qt) !== null && _X$U$qt2 !== void 0 ? _X$U$qt2 : _X$U.qt = {})[i] = Math.min(99, Math.max(1, n));
    X.guarda();
  };
  async function fimG(t, b) {
    var _t$id2;
    const P = Object.entries(t.g);
    if (!P.some(([, a]) => a.l.some(e => e.n))) return X.aviso('Ainda não contaste nenhuma passagem.', 'Cancelar treino', A.tcancela);
    const id = (_t$id2 = t.id) !== null && _t$id2 !== void 0 ? _t$id2 : t.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      base = {
        id,
        q: new Date(t.ini).toISOString(),
        dur: Math.round(dura(t)),
        cones: t.cones
      },
      F = Object.fromEntries(fichas().map(a => [a.id, a]));
    X.guarda();
    if (b) b.disabled = true;
    const ha = P.filter(([i]) => F[i]);
    if (!ha.length) {
      if (b) b.disabled = false;
      return X.aviso('Estes atletas já não estão na turma.', 'Cancelar treino', A.tcancela);
    }
    try {
      await Promise.all(ha.map(([i, a]) => Treinador.guardaFicha({
        ...F[i],
        tr: [{
          ...base,
          l: a.l
        }, ...(F[i].tr || []).filter(x => x.id !== id)].slice(0, 60)
      })));
      delete X.U.treino;
      X.guarda();
      clearInterval(rel);
      X.vai('rel-g' + id);
      X.aviso('Treino guardado.');
    } catch {
      if (b) b.disabled = false;
      X.aviso('Não ficou guardado. O treino continua aqui; vê a ligação e toca em Terminar.');
    }
  }
  function opcoes() {
    const q = X.norm(S.q.trim()),
      ja = new Set(T() ? doT().map(e => e.m) : plano()),
      op = m => `<label><input type="checkbox" data-ts="${m.id}"${S.sel.has(m.id) ? ' checked' : ''}><span>${X.esc(m.nome)}<small>${ETAPAS[etapa(m.id)]}</small></span></label>`;
    if (q) {
      const l = X.MN.filter(m => X.norm(m.nome).includes(q) && !ja.has(m.id)).slice(0, 30);
      return l.map(op).join('') || '<p class="sub">Nenhuma manobra com esse nome.</p>';
    }
    return X.NIVEIS.map((t, n) => {
      const l = X.lista(n).filter(m => !ja.has(m.id));
      return l.length ? `<h3 style="margin:14px 0 4px">${t}</h3>${l.map(op).join('')}` : '';
    }).join('');
  }
  const rotuloSel = () => S.sel.size ? `Juntar ${S.sel.size} manobra${s(S.sel.size)}` : 'Escolhe pelo menos uma';
  const REGRAS = [['O que faz uma manobra contar', [['Quatro cones ou três voltas', 'A manobra tem de durar pelo menos quatro cones. Nos giros, pelo menos três voltas.'], ['Cones derrubados não contam', 'Se derrubares um cone durante a manobra, esse não entra na conta.'], ['Saltos seguidos', 'Um salto por cima de vários cones conta como um só cone. Dois saltos no mesmo intervalo também.'], ['Ligar sem parar', 'Podes trocar de pé, de direção ou de grupo, desde que não haja pausa.'], ['Fazer com clareza', 'Se o júri tiver dúvidas, só conta a parte que saiu bem.'], ['Oito manobras no mínimo', 'De grupos diferentes. Perdes 2 pontos por cada uma que falte e 3 por cada grupo sem nenhuma manobra.']]], ['Os grupos', [['Sentadas', 'Agachado, com a anca à altura dos joelhos ou mais baixo, durante toda a passagem.'], ['Saltos', 'Os dois pés no ar ao mesmo tempo.'], ['Giros', 'Pelo menos uma roda no chão, sem sair da linha enquanto rodas.'], ['Numa roda', 'Para a frente ou para trás, dentro da linha, com uma só roda no chão. As mais fáceis levam duas rodas, um pé ou os dois.'], ['Outras', 'Tudo o que não entra nos grupos de cima.']]], ['Como se pontua o clássico', [['130 pontos no máximo', 'Técnica de 10 a 60 e artística de 0 a 70.'], ['Entre 1:45 e 2:00', 'Acabar antes ou depois tira 10 pontos.'], ['As três linhas', 'Tens de patinar nas três: 50 e 80 cm, com 20 cones cada, e 120 cm, com 14.'], ['Níveis das manobras', 'E vale 11 a 20 pontos, D 21 a 30, C 31 a 40, B 41 a 50 e A 51 a 60.']]], ['O que tira pontos', [['Cone fora do sítio', '1 ponto por cada cone. Se um cone derrubar outro, contam os dois.'], ['Intervalos por atravessar', '5 pontos, se falhares quatro ou mais seguidos. Se forem no início e passares lá depois, não perdes nada.'], ['Desequilíbrio', 'De 0,5 a 1,5 pontos.'], ['Queda', '2 pontos se for leve e não parares. 4 pontos se for forte ou interromper a atuação.'], ['Parar a meio', '5 pontos, se a paragem for tua. Se a causa vier de fora, repetes sem perder pontos.'], ['Peça de roupa que cai', '2 pontos, e os óculos também contam.'], ['Música entregue tarde', '10 pontos.'], ['Objetos na mão', 'Desclassificação. Podes mexer na roupa, desde que não a tires.']]]];
  const GERAL = [['Categorias', [['Júnior sub-15', 'Dos 10 aos 14 anos.'], ['Júnior sub-19', 'Dos 15 aos 18 anos.'], ['Sénior', 'Dos 19 anos para cima.'], ['A idade que conta', 'É a que fazes no ano da prova, mesmo que o dia dos teus anos venha depois.'], ['De sénior não se volta a júnior', 'Quem competiu como sénior no ano anterior não pode entrar nos juniores.'], ['No Campeonato do Mundo', 'Há sub-19 e seniores, homens e mulheres. Os sub-15 podem entrar, mas juntam-se aos sub-19.']]], ['O atleta', [['Está pronto na tua vez', 'Quem chega depois da hora marcada não compete nessa prova.'], ['Respeita o júri e os outros', 'Mau comportamento pode dar desclassificação.'], ['Segue as indicações dos juízes', 'Atrasar ou atrapalhar a prova pode dar aviso, penalização ou desclassificação.'], ['Patins', 'Em linha ou de quatro rodas. O árbitro pode recusar os que não forem seguros ou derem vantagem.'], ['Nacionalidade', 'Para competir pelo teu país, tens de ter o passaporte dele. Quem muda de país espera três anos.'], ['Número', 'Não se altera nem se perde. Trocar por um novo custa 50 dólares.']]], ['O treinador', [['Instruções só na zona dos treinadores', 'Gritar ou dar instruções ao lado da pista é proibido. O treinador sai do recinto e o atleta pode ser desclassificado.']]], ['A pista', [['O piso', 'Liso, plano e com boa aderência.'], ['Quatro linhas de cones', 'A contar do júri: 50, 80, 120 e outra de 80 cm, para o speed. Há 2 metros entre linhas.'], ['Quantos cones', '20 nas linhas de 50 e 80 cm, 14 na de 120 cm.'], ['O cone', 'Entre 7,6 e 8 cm de altura e base de 7,2 a 7,5 cm.']]], ['Inscrições no Campeonato do Mundo', [['Quem inscreve', 'A federação do país, na plataforma da World Skate.'], ['Quantos atletas', 'Até seis por federação em cada prova e categoria. Em pares, até dois pares por categoria.'], ['Música', 'Em mp3, para o clássico e os pares. Depois do prazo perdes 10 pontos. Sem música até à reunião das equipas, não competes.']]], ['Reclamar de uma decisão', [['O que se pode contestar', 'Decisões que se contam, como penalizações, cones ou uma tentativa válida. Notas e avaliações do júri não.'], ['Quando', 'No minuto a seguir aos resultados e antes da corrida ou fase seguinte. Levanta a mão e diz "appeal" ao árbitro.'], ['Como', 'Por escrito, sobre uma só regra. Custa 100 ou 200 dólares, conforme a prova, e devolvem se tiveres razão.'], ['Vídeos', 'Só contam os da equipa de juízes.']]]];
  const PARES = [['Pares', 'As mesmas regras do clássico, entre 1:45 e 2:00. Vale até 200 pontos: técnica 60, artística 70 e sincronização 70. A técnica é a do atleta com menos nível.'], ['Battle', 'Grupos de 3 ou 4, uma pessoa de cada vez, 30 segundos por entrada. Passam os dois melhores. Não há pontos: o júri compara os atletas do grupo.'], ['Speed por equipas', 'Três do mesmo género, ou dois homens e duas mulheres.']];
  const regimento = () => X.cab('Regimento') + `<div style="padding-top:20px"><h1 tabindex="-1">Regimento de Inline Freestyle</h1><p class="sub">O que vale para todas as provas. Cada prova tem também o seu.</p></div><section class="sec"><h2>Regimento de cada prova</h2><div class="menu cx" style="margin-top:12px">${PROVAS.filter(p => p.k !== 'base').map(p => `<a class="op" href="#regimento-${p.k}">${X.ic('p' + p.k)}<span>${p.f ? p.rg.replace('Regimento de s', 'S').replace('Regimento de j', 'J') : 'Slalom clássico'}</span>${X.ic('seta')}</a>`).join('')}</div><dl class="regras cx" style="margin-top:12px">${PARES.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>${GERAL.map(([t, l]) => `<section class="sec"><h2>${t}</h2><dl class="regras cx" style="margin-top:12px">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>`).join('')}<p class="credito" style="margin-top:18px">Resumo do livro de regras de Inline Freestyle da World Skate, edição de 2027. Antes de uma prova, confirma com a organização.</p>`;
  const regras = () => X.cab('Regimento') + `<div style="padding-top:20px"><h1 tabindex="-1">Regimento de slalom clássico</h1><p class="sub">O que conta e o que tira pontos.</p></div>${REGRAS.map(([t, l]) => `<section class="sec"><h2>${t}</h2><dl class="regras cx" style="margin-top:12px">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>`).join('')}<p class="credito" style="margin-top:18px">Resumo do livro de regras de Inline Freestyle da World Skate, edição de 2027. Antes de uma prova, confirma com a organização.</p>`;
  const TURMA = ['atletas', 'aulas', 'plano', 'locais'];
  function copia() {
    const u = {
      ...X.U
    };
    delete u.treino;
    const c = {
      app: 'turma-ass',
      v: 1,
      em: new Date().toISOString(),
      nome: u.nome,
      progresso: u
    };
    if (Loja.modo === 'local' && Loja.dono) c.turma = Object.fromEntries(TURMA.map(k => [k, Loja[k]]));
    return JSON.stringify(c);
  }
  const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {},
    ID = /^[\w-]{1,60}$/,
    inteiro = (x, a, b, p) => Number.isFinite(+x) && x !== null ? Math.min(b, Math.max(a, Math.round(+x))) : p,
    data = x => typeof x === 'string' && !isNaN(new Date(x)) ? new Date(x).toISOString() : null,
    txt = (x, n) => typeof x === 'string' ? x.slice(0, n) : '';
  function le(t) {
    let c;
    try {
      c = JSON.parse(t);
    } catch {
      return null;
    }
    if (obj(c).app !== 'turma-ass' || !c.progresso) return null;
    const p = obj(c.progresso),
      POR = X.POR,
      lim = (o, f) => Object.fromEntries(Object.entries(obj(o)).filter(([k]) => POR[k]).map(([k, v]) => [k, f(v)]).filter(([, v]) => v));
    const r = {
      ap: lim(p.ap, data),
      et: lim(p.et, v => inteiro(v, 0, 4, 0)),
      notas: lim(p.notas, v => txt(v, 5000)),
      fav: (Array.isArray(p.fav) ? p.fav : []).filter(i => POR[i]),
      dias: [...new Set((Array.isArray(p.dias) ? p.dias : []).filter(d => /^\d{4}-\d\d-\d\d$/.test(d)))],
      clipes: (Array.isArray(p.clipes) ? p.clipes : []).filter(k => typeof (k === null || k === void 0 ? void 0 : k.u) === 'string' && X.eLink(k.u)).map((k, i) => ({
        id: inteiro(k.id, 1, 9e15, Date.now() + i),
        u: k.u,
        t: txt(k.t, 80) || 'Clipe',
        m: POR[k.m] ? k.m : ''
      })),
      treinos: (Array.isArray(p.treinos) ? p.treinos : []).filter(t => data(t === null || t === void 0 ? void 0 : t.q) && Array.isArray(t.l)).slice(0, 200).map(t => ({
        q: data(t.q),
        dur: inteiro(t.dur, 0, 86400, 0),
        cones: inteiro(t.cones, 3, 40, 20),
        l: t.l.filter(e => POR[e === null || e === void 0 ? void 0 : e.m]).map(e => ({
          m: e.m,
          n: inteiro(e.n, 0, 999, 0),
          alvo: inteiro(e.alvo, 1, 99, ALVO),
          q: e.q === null ? null : inteiro(e.q, 0, 2, null),
          lado: inteiro(e.lado, 0, 2, 0)
        })),
        ...(data(t.pl) ? {
          pl: t.pl
        } : {})
      }))
    };
    const turma = c.turma ? Object.fromEntries(TURMA.map(k => [k, Object.fromEntries(Object.entries(obj(c.turma[k])).filter(([i, v]) => ID.test(i) && v && typeof v === 'object'))])) : null;
    return {
      nome: txt(c.nome, 50),
      em: data(c.em),
      r,
      turma
    };
  }
  let L = null;
  const vCopia = () => X.cab('Cópia de segurança') + `<div style="padding-top:20px"><h1 tabindex="-1">Cópia de segurança</h1><p class="sub">${Loja.naNuvem ? 'O teu progresso já fica guardado na tua conta. A cópia é só para teres mais uma.' : 'Tudo fica neste telefone. Guarda uma cópia para não perderes nada se o trocares.'}</p></div>
 <section class="sec cx"><h2>Guardar</h2><p style="margin:6px 0 12px">Leva o teu progresso, as notas e os treinos${Loja.modo === 'local' && Loja.dono ? ', e também os atletas, as aulas, os locais e a lista obrigatória' : ''}. As fotos, os vídeos do telefone e a Social não vão.</p><div style="display:flex;flex-wrap:wrap;gap:10px"><button class="btn go" data-act="cguarda">Guardar ficheiro</button><button class="btn" data-act="ccopia">Copiar como texto</button></div>${Loja.modo === 'local' && Loja.dono ? '<p class="credito">A cópia tem os dados dos teus atletas. Não a envies para grupos.</p>' : ''}</section>
 <section class="sec cx"><h2>Recuperar</h2><p style="margin:6px 0 12px">Escolhe o ficheiro ou cola o texto. Vês o que lá está antes de confirmar.</p><label for="cf" class="btn">Escolher ficheiro</label><input type="file" id="cf" accept="application/json,.json" class="so-leitor"><form class="form" data-form="cola" style="margin-top:14px"><label for="ct2">Texto da cópia</label><textarea id="ct2" rows="3"></textarea><p class="err" id="cperr" role="alert"></p><button class="btn">Ler o texto</button></form></section>`;
  function mostraCopia(t) {
    L = le(t);
    const e = X.$('#cperr');
    if (!L) {
      e.textContent = 'Isto não é uma cópia desta app, ou está incompleta.';
      return;
    }
    e.textContent = '';
    const n = L.turma && Loja.modo === 'local' && Loja.dono ? Object.keys(L.turma.atletas).length : 0;
    X.folha(X.topoF('Recuperar esta cópia?') + `<p style="margin:10px 0">Cópia de ${X.esc(L.nome || 'alguém sem nome')}${L.em ? ', de ' + new Date(L.em).toLocaleDateString('pt-PT') : ''}, com ${Object.keys(L.r.ap).length} manobras aprendidas e ${L.r.treinos.length} treino${s(L.r.treinos.length)}${n ? `, e ${n} atleta${s(n)}` : ''}.</p><p style="margin-bottom:16px">Substitui o progresso que tens agora nesta conta.${n ? ' Os atletas da cópia juntam-se aos que já tens.' : ''}</p><div style="display:flex;gap:10px"><button class="btn" style="flex:1" data-act="fecha">Cancelar</button><button class="btn go" style="flex:1" data-act="crecupera">Recuperar</button></div>`);
  }
  const A = {
    degrau(v) {
      var _X$$2;
      const [id, e] = v.split('|');
      if (!poe(id, +e)) return;
      X.$('#nivel').innerHTML = nivel(X.POR[id]);
      X.botao(id);
      (_X$$2 = X.$(`[data-act=degrau][data-v="${v}"]`)) === null || _X$$2 === void 0 || _X$$2.focus({
        preventScroll: true
      });
      if (+e === 3 || +e === 4) X.aviso(`${X.POR[id].nome}: ${ETAPAS[e]}.`);
    },
    aotreino(v) {
      const n = X.POR[v].nome,
        t = T();
      if (t) {
        if (t.pl) return X.aviso('O treino do treinador não muda.', 'Ver treino', () => X.vai('treino'));
        if (doT().some(e => e.m === v)) return X.aviso(`${n} já está no treino.`, 'Ver treino', () => X.vai('treino'));
        (t.g ? Object.values(t.g) : [t]).forEach(a => a.l.push(nova(v, 0, a.pe)));
        toca();
      } else {
        const p = X.U.plano || [];
        if (p.includes(v)) return X.aviso(`${n} já está no treino.`, 'Ver treino', () => X.vai('treino'));
        X.U.plano = [...p, v];
        X.guarda();
      }
      X.aviso(`${n} está no treino.`, 'Ver treino', () => X.vai('treino'));
    },
    tcomeca() {
      const l = plano().map(m => [m, quer(m)]);
      if (!l.length) return X.aviso('Junta pelo menos uma manobra.');
      if (!comA()) return começa(l);
      const at = escolhidos();
      if (!at.length) return fichas().length ? A.tquem() : X.aviso('Regista um atleta, ou escolhe Só eu.');
      começa(l, {
        at
      });
    },
    tpfora(v) {
      const a = X.U.plano;
      X.U.plano = plano().filter(i => i !== v);
      X.guarda();
      X.manter();
      X.aviso(`${X.POR[v].nome} saiu do treino.`, 'Anular', () => {
        X.U.plano = a;
        X.guarda();
        X.manter();
      });
    },
    tmais(v) {
      const [i, d] = v.split('|').map(Number),
        e = doT()[i],
        antes = e.n;
      e.n = Math.min(999, Math.max(0, e.n + d));
      if (!e.n) e.q = null;
      toca();
      pinta(i, ['tmais', v]);
      if (antes < e.alvo && e.n >= e.alvo) X.aviso(`Objetivo cumprido em ${X.POR[e.m].nome}.`);
    },
    tqual(v) {
      const [i, k] = v.split('|').map(Number);
      doT()[i].q = k;
      toca();
      pinta(i, ['tqual', v]);
    },
    tcones(v) {
      const t = T();
      t.cones = Math.min(40, Math.max(3, t.cones + +v));
      X.U.linha = t.cones;
      toca();
      X.$('#ncones').textContent = t.cones;
    },
    tvideo(v) {
      const m = X.POR[v];
      X.cinema(m.v[0][1], m.nome, '', '', m);
    },
    ttira(v) {
      const t = T(),
        n = X.POR[doT()[v].m].nome,
        antes = JSON.stringify(t);
      if (t.g) {
        const m = doT()[v].m;
        Object.values(t.g).forEach(a => a.l = a.l.filter(e => e.m !== m));
      } else t.l.splice(v, 1);
      toca();
      X.manter();
      X.aviso(`${n} saiu do treino.`, 'Anular', () => {
        if (!T()) return;
        X.U.treino = JSON.parse(antes);
        X.guarda();
        X.manter();
      });
    },
    tver(v) {
      var _X$$3;
      T().v = v;
      X.guarda();
      X.manter();
      (_X$$3 = X.$(`[data-act=tver][data-v="${v}"]`)) === null || _X$$3 === void 0 || _X$$3.focus({
        preventScroll: true
      });
    },
    tmodo(v) {
      var _X$$4;
      X.U.tmodo = v;
      X.guarda();
      X.manter();
      (_X$$4 = X.$(`[data-act=tmodo][data-v="${v}"]`)) === null || _X$$4 === void 0 || _X$$4.focus({
        preventScroll: true
      });
    },
    tqt(v) {
      const [i, d] = v.split('|'),
        q = quer(i);
      poeQ(i, +d > 0 ? q < 5 ? 5 : q + 5 : q > 5 ? q - 5 : q - 1);
      const el = X.$(`[data-tq="${i}"]`),
        li = el.closest('li');
      el.value = quer(i);
      li.querySelectorAll('.qtd button').forEach((b, k) => b.disabled = k ? quer(i) > 98 : quer(i) < 2);
    },
    tquem() {
      if (!fichas().length) return X.vai('t-turma');
      S.sel = new Set(escolhidos().map(a => a.id));
      S.q = '';
      X.folha(X.topoF('Quem vai treinar') + `<input id="tqw" type="search" aria-label="Procurar atleta" placeholder="Procurar atleta" autocomplete="off" style="margin-top:10px"><button class="link" data-act="ttodos">Escolher todos</button><div class="pres escolhas tquemL" id="twl">${listaQ()}</div><div class="agarra"><button class="btn go cheio" id="twok" data-act="tquemok">${rotuloQ()}</button></div>`);
      Treinador.fotos();
    },
    ttodos() {
      const f = fichas(),
        t = f.every(a => S.sel.has(a.id));
      S.sel = new Set(t ? [] : f.map(a => a.id));
      X.$('#twl').innerHTML = listaQ();
      X.$('#twok').textContent = rotuloQ();
      Treinador.fotos();
    },
    tquemok() {
      X.U.comq = [...S.sel];
      X.guarda();
      X.fecha();
      X.manter();
    },
    tpedido() {
      const p = mandado();
      if (p) começa(p.l, {
        pl: p.q,
        pe: p.pe
      });
    },
    async tenvia(v, b) {
      const l = escolhidos(),
        sim = l.filter(a => Social.estado(a) === 'sim'),
        p = plano();
      if (!l.length) return A.tquem();
      if (!p.length) return X.aviso('Junta pelo menos uma manobra.');
      if (!sim.length) return X.aviso('Para receber, o atleta precisa da conta ligada.', 'Ver ligações', () => X.vai('t-ligacoes'));
      b.disabled = true;
      const pl = {
        q: new Date().toISOString(),
        l: p.slice(0, 20).map(m => [m, quer(m)])
      };
      try {
        await Promise.all(sim.map(a => Treinador.guardaFicha({
          ...a,
          pl: {
            ...pl,
            ...(a.lat ? {
              pe: a.lat
            } : {})
          }
        })));
        X.manter();
        const f = l.length - sim.length;
        X.aviso(`Enviado a ${sim.length} atleta${s(sim.length)}.${f ? ` ${f} ainda sem conta ligada.` : ''}`);
      } catch {
        b.disabled = false;
        X.aviso('Não foi enviado a todos. Vê a ligação à internet e tenta de novo.');
      }
    },
    rtodos() {
      S.todos = 1;
      X.manter();
    },
    async rsobe(v) {
      const [a, m] = v.split('|');
      await Treinador.A.avet(`${a}|${m}|3`);
      X.manter();
    },
    async rpartilha(v) {
      const r = relatos().find(x => x.id === v),
        t = textoR(r);
      if (navigator.share) try {
        return await navigator.share({
          title: 'Relatório do treino',
          text: t
        });
      } catch (e) {
        if (e.name === 'AbortError') return;
      }
      try {
        await navigator.clipboard.writeText(t);
        X.aviso('Relatório copiado. Cola numa mensagem.');
      } catch {
        X.aviso('O telefone não deixou copiar.');
      }
    },
    rrepete(v) {
      const r = relatos().find(x => x.id === v);
      if (T()) return X.aviso('Já tens um treino a decorrer.', 'Ver treino', () => X.vai('treino'));
      const at = r.at.filter(a => a.a).map(a => a.a),
        l = r.at[0].l.map(e => [e.m, e.alvo]);
      X.vai('treino');
      setTimeout(() => começa(l, at.length ? {
        at
      } : {}), 60);
    },
    rapaga(v) {
      const r = relatos().find(x => x.id === v);
      X.folha(X.topoF('Apagar este relatório?') + `<p style="margin:10px 0 16px">${diaR(r.q)}. ${r.at[0].a ? 'Sai também da ficha de cada atleta.' : 'O treino deixa de contar.'} Não dá para recuperar.</p><div style="display:flex;gap:10px"><button class="btn" style="flex:1" data-act="fecha">Ficar</button><button class="btn go" style="flex:1" data-act="rapagasim" data-v="${r.id}">Apagar</button></div>`);
    },
    async rapagasim(v, b) {
      const r = relatos().find(x => x.id === v);
      if (!r) return X.fecha();
      b.disabled = true;
      try {
        if (r.at[0].a) await Promise.all(r.at.map(a => mexeTr(a.a, v.slice(1), () => null)));else {
          X.U.treinos.splice(r.i, 1);
          X.guarda();
        }
        X.fecha();
        X.vai('treino');
        X.aviso('Relatório apagado.');
      } catch {
        b.disabled = false;
        X.aviso('Não ficou apagado. Tenta de novo.');
      }
    },
    tescolhe() {
      S.sel = new Set();
      S.q = '';
      X.folha(X.topoF('Juntar manobras') + `<input id="tq" type="search" aria-label="Procurar manobra" placeholder="Procurar manobra" autocomplete="off" style="margin-top:10px"><div class="pres escolhas" id="topc">${opcoes()}</div><div class="agarra"><button class="btn go cheio" id="tjunta" data-act="tjunta" disabled>${rotuloSel()}</button></div>`);
    },
    tjunta() {
      const l = [...S.sel];
      if (!l.length) return;
      if (T()) {
        const t = T();
        (t.g ? Object.values(t.g) : [t]).forEach(a => a.l.push(...l.map(m => nova(m, 0, a.pe))));
        toca();
      } else {
        X.U.plano = [...plano(), ...l];
        X.guarda();
      }
      X.fecha();
      X.manter();
    },
    tfim(v, b) {
      const t = T();
      if (t.g) return fimG(t, b);
      const l = t.l.filter(e => e.n || t.pl);
      if (!l.some(e => e.n)) return X.aviso('Ainda não contaste nenhuma passagem.', 'Cancelar treino', A.tcancela);
      const f = {
        q: new Date(t.ini).toISOString(),
        dur: Math.round(dura(t)),
        cones: t.cones,
        l,
        ...(t.pl ? {
          pl: t.pl
        } : {})
      };
      X.U.treinos = [f, ...hist()].slice(0, 200);
      const h = X.hoje(new Date(t.ini));
      if (!X.U.dias.includes(h)) X.U.dias.push(h);
      l.forEach(e => {
        if (e.n && !etapa(e.m) && !trava(e.m)) poe(e.m, 1);
      });
      delete X.U.treino;
      X.guarda();
      clearInterval(rel);
      S.fim = f;
      X.render(true);
      scrollTo(0, 0);
    },
    tcancela() {
      const t = T();
      if (!t) return;
      delete X.U.treino;
      X.guarda();
      X.render();
      X.aviso('Treino cancelado.', 'Anular', () => {
        X.U.treino = t;
        X.guarda();
        X.render();
      });
    },
    tsobe(v) {
      if (!poe(v, 3)) return;
      X.manter();
      X.aviso(`${X.POR[v].nome} passou a Consistente.`);
    },
    cguarda() {
      const a = document.createElement('a');
      a.download = `turma-ass-${X.hoje()}.json`;
      const b = new TextEncoder().encode(copia());
      let x = '';
      for (const c of b) x += String.fromCharCode(c);
      a.href = 'data:application/json;base64,' + btoa(x);
      document.body.append(a);
      a.click();
      a.remove();
      X.aviso('Se o ficheiro não aparecer, usa Copiar como texto.');
    },
    async ccopia() {
      try {
        await navigator.clipboard.writeText(copia());
        X.aviso('Copiado. Cola numa nota ou numa mensagem para ti.');
      } catch {
        X.aviso('O telefone não deixou copiar. Usa Guardar ficheiro.');
      }
    },
    async crecupera(_, b) {
      b.disabled = true;
      const nome = X.U.nome;
      delete X.U.treino;
      delete X.U.medalhas;
      Object.assign(X.U, L.r, {
        nome: nome || L.nome,
        plano: []
      });
      X.guarda();
      let mal = 0;
      if (L.turma && Loja.modo === 'local' && Loja.dono) for (const c of TURMA) for (const [i, d] of Object.entries(L.turma[c])) try {
        await Loja.poe(c, i, d);
      } catch {
        mal++;
      }
      X.fecha();
      X.vai('progresso');
      X.aviso(mal ? `Recuperado, mas ${mal} itens não couberam.` : 'Cópia recuperada.');
    }
  };
  return {
    pedido,
    deAtleta,
    relatosA,
    pedidoA,
    prepara,
    vRelatorio,
    trava,
    aplica,
    avaliado,
    vAval,
    A,
    etapa,
    poe,
    vale,
    daManobra,
    progresso,
    vista,
    regras,
    regimento,
    vCopia,
    aviso2,
    relogio,
    liga(x) {
      X = x;
    },
    input(t) {
      if (t.id === 'tq') {
        S.q = t.value;
        X.$('#topc').innerHTML = opcoes();
      }
      if (t.id === 'tqw') {
        S.q = t.value;
        X.$('#twl').innerHTML = listaQ();
        Treinador.fotos();
      }
    },
    muda(t) {
      if (t.dataset.ts) {
        t.checked ? S.sel.add(t.dataset.ts) : S.sel.delete(t.dataset.ts);
        const b = X.$('#tjunta');
        b.disabled = !S.sel.size;
        b.textContent = rotuloSel();
      }
      if (t.dataset.tw) {
        t.checked ? S.sel.add(t.dataset.tw) : S.sel.delete(t.dataset.tw);
        X.$('#twok').textContent = rotuloQ();
      }
      if (t.dataset.tq) {
        const n = parseInt(t.value, 10);
        if (n > 0) poeQ(t.dataset.tq, n);
        t.value = quer(t.dataset.tq);
      }
      if (t.dataset.tl) {
        doT()[t.dataset.tl].lado = +t.value;
        toca();
      }
      if (t.dataset.ta) {
        doT()[t.dataset.ta].alvo = +t.value;
        toca();
        pinta(+t.dataset.ta);
      }
      if (t.id === 'cf' && t.files[0]) {
        const f = t.files[0];
        if (f.size > 2e7) X.$('#cperr').textContent = 'O ficheiro é grande de mais para ser uma cópia desta app.';else f.text().then(mostraCopia);
        t.value = '';
      }
    },
    async envia(f, el) {
      if (f === 'cola') return mostraCopia(X.$('#ct2').value.trim());
      if (f !== 'rnota') return;
      const a = fichas().find(x => x.id === el.dataset.a),
        n = el.querySelector('textarea').value.trim(),
        b = el.querySelector('button');
      if (!a) return;
      b.disabled = true;
      try {
        await mexeTr(a, el.dataset.t, t => ({
          ...t,
          nota: n
        }));
        X.aviso(n ? 'Nota guardada.' : 'Nota apagada.');
      } catch {
        X.aviso('Não ficou guardada. Tenta de novo.');
      }
      b.disabled = false;
    },
    limpa() {
      S.fim = null;
    }
  };
})();