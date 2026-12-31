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
  function poe(id, e) {
    var _U$et, _U$ap, _U$ap$id;
    const U = X.U;
    ((_U$et = U.et) !== null && _U$et !== void 0 ? _U$et : U.et = {})[id] = e;
    if (!e) delete U.et[id];
    if (e >= 3) (_U$ap$id = (_U$ap = U.ap)[id]) !== null && _U$ap$id !== void 0 ? _U$ap$id : _U$ap[id] = new Date().toISOString();else delete U.ap[id];
    X.guarda();
  }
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
    return `<h2>Como te sai?</h2><div class="cx" style="margin-top:12px"><div class="degraus" role="radiogroup" aria-label="Como te sai">${[1, 2, 3, 4].map(i => `<button role="radio" aria-checked="${i === e}" class="${i <= e ? 'cheia' : ''}" data-act="degrau" data-v="${m.id}|${i}" aria-label="${ETAPAS[i]}. ${DIZ[i]}"></button>`).join('')}</div><p style="margin-top:10px"><b>${ETAPAS[e]}.</b> ${DIZ[e]}</p>${v ? `<p class="sub">${Math.round(v * e / 4)} de ${v} pontos</p>` : ''}${e ? `<button class="link" data-act="degrau" data-v="${m.id}|0">Voltar ao início</button>` : ''}</div>`;
  }
  const daManobra = m => `${factos(m)}<section class="sec" id="nivel">${nivel(m)}</section><button class="btn cheio" style="margin-top:12px" data-act="aotreino" data-v="${m.id}">${X.ic('mais')}Juntar ao treino</button>`;
  function progresso() {
    const l = X.obrig(),
      c = [0, 0, 0, 0, 0];
    l.forEach(m => c[etapa(m.id)]++);
    const max = X.MN.reduce((t, m) => t + vale(m), 0);
    return `${X.prova().f ? '' : `<section class="sec"><h2>Pontos de manobra</h2><p class="sub">Contados pela tabela da World Skate.</p><div class="cx" style="margin-top:12px"><span class="grande">${Math.round(ganhos())}</span> <span class="sub">de ${X.num(max)} possíveis</span></div></section>`}
 <section class="sec"><h2>Mapa da lista obrigatória</h2><p class="sub">Cada quadrado é uma manobra. Enche à medida que a dominas.</p>${X.NIVEIS.map((t, n) => `<h3 style="margin:16px 0 8px">${t}</h3><div class="mapa m${n}">${X.lista(n).map((m, i) => `<a href="#m-${m.id}" aria-label="${X.esc(m.nome)}, ${ETAPAS[etapa(m.id)]}" title="${X.esc(m.nome)}" style="--p:${etapa(m.id) * 25}%"><span>${i + 1}</span></a>`).join('')}</div>`).join('')}</section>
 <section class="sec"><h2>Em que ponto estás</h2><ul>${ETAPAS.map((e, i) => `<li class="item"><div><b>${e}</b><div class="sub">${DIZ[i]}</div></div><b style="font-size:22px">${c[i]}</b></li>`).join('')}</ul></section>`;
  }
  const T = () => X.U.treino,
    hist = () => X.U.treinos || [],
    total = t => t.l.reduce((a, e) => a + e.n, 0),
    nova = m => ({
      m,
      n: 0,
      alvo: ALVO,
      q: null,
      lado: 0
    });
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
  function começa(ids) {
    X.U.treino = {
      ini: Date.now(),
      ult: Date.now(),
      cones: X.U.linha || 20,
      l: ids.map(nova)
    };
    X.U.plano = [];
    S.fim = null;
    X.guarda();
    X.render();
    scrollTo(0, 0);
  }
  const toca = () => {
    T().ult = Date.now();
    X.guarda();
  };
  const dura = t => (Math.min(Date.now(), t.ult + 6e5) - t.ini) / 1000;
  const cartaoT = (e, i) => {
    const m = X.POR[e.m],
      ok = e.n >= e.alvo;
    return `<article class="cx ex" data-i="${i}"><div class="entre"><h3>${X.esc(m.nome)}</h3><span class="mexe"><button class="ico" data-act="tvideo" data-v="${m.id}" aria-label="Ver o vídeo de ${X.esc(m.nome)}">${X.ic('clipe')}</button><button class="ico" data-act="ttira" data-v="${i}" aria-label="Tirar ${X.esc(m.nome)}">${X.ic('x')}</button></span></div>
 <div class="conta"><button class="btn" data-act="tmais" data-v="${i}|-1" aria-label="Menos uma passagem"${e.n ? '' : ' disabled'}>−1</button><p aria-live="polite" class="${ok ? 'cumpriu' : ''}"><b>${e.n}</b> de ${e.alvo}</p><button class="btn go" data-act="tmais" data-v="${i}|1" aria-label="Mais uma passagem">+1</button><button class="btn go" data-act="tmais" data-v="${i}|5" aria-label="Mais cinco passagens">+5</button></div>
 ${e.n ? `<div class="segm" role="group" aria-label="Como saiu">${QUAL.map((t, k) => `<button data-act="tqual" data-v="${i}|${k}" aria-pressed="${e.q === k}">${t}</button>`).join('')}</div>` : ''}
 <div class="opcoes"><label>Lado<select data-tl="${i}">${LADOS.map((t, k) => `<option value="${k}"${k === e.lado ? ' selected' : ''}>${t}</option>`).join('')}</select></label><label>Objetivo<select data-ta="${i}">${[5, 10, 15, 20, 30].map(k => `<option value="${k}"${k === e.alvo ? ' selected' : ''}>${k} passagens</option>`).join('')}</select></label></div></article>`;
  };
  const comCones = t => !t.l.length || t.l.some(e => {
    var _X$POR$e$m;
    const f = (_X$POR$e$m = X.POR[e.m]) === null || _X$POR$e$m === void 0 ? void 0 : _X$POR$e$m.fam;
    return f < 7 || f > 18 && f < 30;
  });
  function aDecorrer() {
    const t = T(),
      f = t.l.filter(e => e.n >= e.alvo).length;
    return `<div class="placar"><div class="entre"><div><h1 tabindex="-1">Treino a decorrer</h1><p><span id="relogio">${mmss(dura(t))}</span>, <span id="feitos">${f} de ${t.l.length} objetivos</span></p></div><button class="btn claro" data-act="tfim">Terminar</button></div>${comCones(t) ? `<div class="entre" style="margin-top:12px"><b>Cones na linha</b><span class="passos2"><button class="ico" data-act="tcones" data-v="-1" aria-label="Menos um cone">−</button><b id="ncones">${t.cones}</b><button class="ico" data-act="tcones" data-v="1" aria-label="Mais um cone">+</button></span></div>` : ''}</div>
 <div id="exs">${t.l.map(cartaoT).join('') || '<div class="cx"><h2>Escolhe o que vais treinar</h2><p class="sub">Junta uma manobra para começares a contar.</p></div>'}</div><button class="largar cheio" style="margin-top:14px" data-act="tescolhe">${X.ic('mais')}<b>Juntar manobra</b></button><button class="link" data-act="tcancela" style="margin-top:8px">Cancelar este treino</button>`;
  }
  function resumo(t) {
    const sobe = t.l.filter(e => e.q === 2 && e.n >= 10 && etapa(e.m) < 3),
      cones = total(t) * t.cones;
    return `<section class="cx" style="margin-top:20px"><h2>Treino guardado</h2><div class="cartoes"><div class="dado"><b>${mmss(t.dur)}</b><span>de treino</span></div><div class="dado"><b>${total(t)}</b><span>passage${total(t) === 1 ? 'm' : 'ns'}</span></div>${comCones(t) ? `<div class="dado"><b>${X.num(cones)}</b><span>cones passados</span></div>` : ''}</div>${sobe.map(e => `<div class="item"><div><b>${X.esc(X.POR[e.m].nome)}</b><div class="sub">Saiu quase sempre limpo em ${passagens(e.n)}.</div></div><button class="btn go" data-act="tsobe" data-v="${e.m}">Passar a Consistente</button></div>`).join('')}</section>`;
  }
  function vista() {
    if (T()) return X.cab('Treino') + aDecorrer();
    const p = plano(),
      meu = (X.U.plano || []).length,
      h = hist(),
      d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    const sem = h.filter(t => new Date(t.q) >= d);
    return X.cab('Treino') + (S.fim ? resumo(S.fim) : '') + `<div style="padding-top:20px"><h1 tabindex="-1">${S.fim ? 'O próximo treino' : 'Treino'}</h1><p class="sub">${meu ? 'As manobras que escolheste.' : 'Escolhidas pelo teu nível.'} Conta cada passagem e diz como saiu.</p></div>
 <ol class="passos">${p.map((i, k) => {
      const m = X.POR[i];
      return `<li><span class="num">${k + 1}</span><a href="#m-${i}">${X.foto(m.v[0][1], 0)}<span><b>${X.esc(m.nome)}</b><small>${ETAPAS[etapa(i)]}</small></span></a><button class="ico" data-act="tpfora" data-v="${i}" aria-label="Tirar ${X.esc(m.nome)}">${X.ic('x')}</button></li>`;
    }).join('')}</ol>
 <div class="acoes"><button class="btn go" style="flex:1 1 170px" data-act="tcomeca">Começar treino</button><button class="btn" style="flex:1 1 130px" data-act="tescolhe">${X.ic('mais')}Juntar manobra</button></div>
 <section class="sec"><h2>Esta semana</h2><div class="cartoes"><div class="dado"><b>${sem.length}</b><span>treino${s(sem.length)}</span></div><div class="dado"><b>${mmss(sem.reduce((a, t) => a + t.dur, 0))}</b><span>de treino</span></div><div class="dado"><b>${sem.reduce((a, t) => a + total(t), 0)}</b><span>passagens</span></div></div></section>
 ${h.length ? `<section class="sec"><h2>Treinos anteriores</h2>${h.slice(0, 15).map((t, i) => `<details class="cx"><summary><b>${new Date(t.q).toLocaleDateString('pt-PT', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    })}</b><span class="sub">${mmss(t.dur)}, ${passagens(total(t))}</span></summary><ul>${t.l.map(e => `<li class="item"><div><b>${X.esc(X.POR[e.m].nome)}</b><div class="sub">${e.q === null ? '' : QUAL[e.q] + '. '}${e.lado ? 'Lado ' + LADOS[e.lado].toLowerCase() : 'Os dois lados'}</div></div><span>${e.n} de ${e.alvo}</span></li>`).join('')}</ul><div style="display:flex;gap:10px;margin-top:12px"><button class="btn" data-act="trepete" data-v="${i}">Repetir</button><button class="btn" data-act="tapaga" data-v="${i}">Apagar</button></div></details>`).join('')}</section>` : ''}`;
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
    a.outerHTML = cartaoT(T().l[i], i);
    X.$('#feitos').textContent = `${T().l.filter(e => e.n >= e.alvo).length} de ${T().l.length} objetivos`;
    if (foco) (_X$$ = X.$(`.ex[data-i="${i}"] [data-act="${foco[0]}"][data-v="${foco[1]}"]`)) === null || _X$$ === void 0 || _X$$.focus({
      preventScroll: true
    });
  }
  function opcoes() {
    const q = X.norm(S.q.trim()),
      ja = new Set(T() ? T().l.map(e => e.m) : plano()),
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
  const regras = () => X.cab('Regras') + `<div style="padding-top:20px"><h1 tabindex="-1">Regras do slalom clássico</h1><p class="sub">O que conta e o que tira pontos.</p></div>${REGRAS.map(([t, l]) => `<section class="sec"><h2>${t}</h2><dl class="regras cx" style="margin-top:12px">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>`).join('')}<p class="credito" style="margin-top:18px">Resumo do livro de regras de Inline Freestyle da World Skate, edição de 2027. Antes de uma prova, confirma com a organização.</p>`;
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
        }))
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
      poe(id, +e);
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
        if (t.l.some(e => e.m === v)) return X.aviso(`${n} já está no treino.`, 'Ver treino', () => X.vai('treino'));
        t.l.push(nova(v));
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
      começa(plano());
      relogio();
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
        e = T().l[i],
        antes = e.n;
      e.n = Math.min(999, Math.max(0, e.n + d));
      if (!e.n) e.q = null;
      toca();
      pinta(i, ['tmais', v]);
      if (antes < e.alvo && e.n >= e.alvo) X.aviso(`Objetivo cumprido em ${X.POR[e.m].nome}.`);
    },
    tqual(v) {
      const [i, k] = v.split('|').map(Number);
      T().l[i].q = k;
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
        e = t.l[v];
      t.l.splice(v, 1);
      toca();
      X.manter();
      X.aviso(`${X.POR[e.m].nome} saiu do treino.`, 'Anular', () => {
        var _T;
        (_T = T()) === null || _T === void 0 || _T.l.splice(v, 0, e);
        X.guarda();
        X.manter();
      });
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
        T().l.push(...l.map(nova));
        toca();
      } else {
        X.U.plano = [...plano(), ...l];
        X.guarda();
      }
      X.fecha();
      X.manter();
    },
    tfim() {
      const t = T(),
        l = t.l.filter(e => e.n);
      if (!l.length) return X.aviso('Ainda não contaste nenhuma passagem.', 'Cancelar treino', A.tcancela);
      const f = {
        q: new Date(t.ini).toISOString(),
        dur: Math.round(dura(t)),
        cones: t.cones,
        l
      };
      X.U.treinos = [f, ...hist()].slice(0, 200);
      const h = X.hoje(new Date(t.ini));
      if (!X.U.dias.includes(h)) X.U.dias.push(h);
      l.forEach(e => {
        if (!etapa(e.m)) poe(e.m, 1);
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
      poe(v, 3);
      X.manter();
      X.aviso(`${X.POR[v].nome} passou a Consistente.`);
    },
    trepete(v) {
      começa(hist()[v].l.map(e => e.m));
      relogio();
    },
    tapaga(v) {
      const t = hist()[v];
      X.U.treinos.splice(v, 1);
      if (S.fim === t) S.fim = null;
      X.guarda();
      X.manter();
      X.aviso('Treino apagado.', 'Anular', () => {
        X.U.treinos.splice(v, 0, t);
        X.guarda();
        X.manter();
      });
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
    A,
    etapa,
    poe,
    vale,
    daManobra,
    progresso,
    vista,
    regras,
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
    },
    muda(t) {
      if (t.dataset.ts) {
        t.checked ? S.sel.add(t.dataset.ts) : S.sel.delete(t.dataset.ts);
        const b = X.$('#tjunta');
        b.disabled = !S.sel.size;
        b.textContent = rotuloSel();
      }
      if (t.dataset.tl) {
        T().l[t.dataset.tl].lado = +t.value;
        toca();
      }
      if (t.dataset.ta) {
        T().l[t.dataset.ta].alvo = +t.value;
        toca();
        pinta(+t.dataset.ta);
      }
      if (t.id === 'cf' && t.files[0]) {
        const f = t.files[0];
        if (f.size > 2e7) X.$('#cperr').textContent = 'O ficheiro é grande de mais para ser uma cópia desta app.';else f.text().then(mostraCopia);
        t.value = '';
      }
    },
    envia(f) {
      if (f === 'cola') mostraCopia(X.$('#ct2').value.trim());
    },
    limpa() {
      S.fim = null;
    }
  };
})();