const Avisos = (() => {
  let X,
    est = '',
    ult = '',
    tm,
    S = {};
  const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'],
    L = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'],
    ORDEM = [1, 2, 3, 4, 5, 6, 0];
  const nativa = / TurmaASS\//.test(navigator.userAgent) && location.hostname === 'appassets.androidplatform.net';
  const def = () => {
    const a = X.U.av || {};
    return {
      on: a.on !== false,
      t: a.t !== false,
      d: Array.isArray(a.d) ? a.d.filter(x => Number.isInteger(x) && x >= 0 && x < 7) : [1, 3, 5, 6],
      h: /^([01]\d|2[0-3]):[0-5]\d$/.test(a.h) ? a.h : '17:00'
    };
  };
  const poe = m => {
    X.U.av = {
      ...def(),
      ...m
    };
    X.guarda();
    manda();
  };
  const kA = () => 'turma-ass-aviso-' + Loja.uid,
    chave = () => {
      try {
        return JSON.parse(localStorage.getItem(kA()));
      } catch {
        return null;
      }
    };
  async function diz(o) {
    if (!nativa) return;
    try {
      const r = await fetch('/_avisos', {
          headers: {
            'x-turma': encodeURIComponent(JSON.stringify(o))
          }
        }),
        d = await r.json();
      if (d.estado && d.estado !== est) {
        est = d.estado;
        if (['avisos', 'inicio'].includes(X.rota())) X.manter();
      }
    } catch {}
  }
  const s = n => n === 1 ? '' : 's',
    e2 = l => l.length < 2 ? l[0] || '' : l.slice(0, -1).join(', ') + ' e ' + l.at(-1),
    prim = n => String(n || '').trim().split(/\s+/)[0];
  const dicaT = m => String(DICAS[m.nome.toLowerCase()] || DICA_GRUPO[m.fam] || '').replace(/<[^>]*>/g, ''),
    mais = (d, n) => {
      const x = new Date(d);
      x.setDate(x.getDate() + n);
      return x;
    },
    entre = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
  function manobras() {
    const f = X.seguintes(),
      a = X.obrig().filter(m => X.U.ap[m.id]);
    return {
      f,
      a
    };
  }
  function atletas() {
    if (!Loja.dono) return [];
    return Object.values(Loja.atletas || {}).map(a => ({
      n: prim(a.nome),
      d: Social.dados(a)
    }));
  }
  function lembrete(i, dia) {
    const {
        f,
        a
      } = manobras(),
      U = X.U,
      n = prim(U.nome),
      ola = n ? n + ', ' : '',
      treinou = (U.dias || []).at(-1),
      par = treinou ? entre(treinou, dia) : 0,
      tot = X.obrig().length,
      m = f.length ? f[i % Math.min(f.length, 5)] : X.obrig()[i % tot],
      r = a.length ? a[i * 7 % a.length] : null,
      g = f.length > 1 ? f[(i + 1) % Math.min(f.length, 6)] : null;
    const au = (Loja.naNuvem ? Nuvem.agenda : Object.values(Loja.aulas || {})).find(x => x.dia === dia && (Loja.dono ? !Loja.naNuvem || x.treinador === Loja.uid : x.vai !== false));
    if (au) return {
      t: `${ola}hoje há ${au.c === 'curso' ? 'curso' : 'aula'}${au.h ? ' às ' + au.h : ''}`,
      x: [au.t, au.onde].filter(Boolean).join(', ') + (Loja.dono ? '. Vê quem confirmou.' : au.vai ? '. Leva capacete e água.' : '. Diz ao treinador se vais.'),
      h: Loja.dono ? 't-aulas' : 'aulas'
    };
    const p = Treino.pedido();
    if (p && !p.feito && entre(X.hoje(new Date(p.q)), dia) < 8 && i % 2 === 0) return {
      t: ola + 'tens um treino do treinador',
      x: p.l.slice(0, 3).map(([k, q]) => `${X.POR[k].nome}, ${q} passagens`).join('; ') + '.',
      h: 'treino'
    };
    if (Loja.dono && i % 2 === 0) {
      const l = atletas(),
        pc = Loja.porCorrigir().length;
      if (pc) return {
        t: `${ola}${pc === 1 ? 'há 1 vídeo' : `há ${pc} vídeos`} por corrigir`,
        x: 'Uma correção curta chega para o atleta saber o que mudar.',
        h: 't-corrigir'
      };
      const c = l.filter(x => x.d),
        par2 = c.filter(x => {
          var _x$d$dias;
          return !((_x$d$dias = x.d.dias) !== null && _x$d$dias !== void 0 && _x$d$dias.length) || entre(x.d.dias.at(-1), dia) > 7;
        }).map(x => x.n);
      if (par2.length && i % 4 === 0) return {
        t: `${e2(par2.slice(0, 3))} ${par2.length > 1 ? 'estão' : 'está'} sem treinar há uma semana`,
        x: 'Envia um treino com poucas manobras para voltar ao ritmo.',
        h: 'treino'
      };
      if (l.length) {
        const ta = c.reduce((z, x) => z + Object.values(x.d.et || {}).filter(v => v >= 3).length, 0);
        return i % 4 === 0 ? {
          t: `${ola}prepara o treino da turma`,
          x: `Tens ${l.length} atleta${s(l.length)}. Ideia para hoje: ${m.nome}. ${dicaT(m)}`,
          h: 'treino'
        } : ta ? {
          t: `A turma já tem ${ta} manobra${s(ta)} consistente${s(ta)}`,
          x: 'Vê quem avançou e escolhe o que vem a seguir.',
          h: 't-resultados'
        } : {
          t: `${ola}marca o próximo treino`,
          x: `Diz à turma o dia e o lugar. Podes começar por ${m.nome}.`,
          h: 't-aulas'
        };
      }
    }
    if (par >= 5 && i % 3 === 1) return {
      t: `${ola}há ${par} dias sem patins`,
      x: `Volta com calma: dez minutos de ${r ? r.nome : m.nome}${f.length ? ' e depois ' + m.nome : ''}.`,
      h: 'treino'
    };
    if (!f.length) return {
      t: `${ola}lista completa: ${tot} de ${tot}`,
      x: `Mantém a forma com ${m.nome}. ${dicaT(m)}`,
      h: 'm-' + m.id
    };
    return [() => ({
      t: `${ola}hoje treina ${m.nome}`,
      x: `${dicaT(m)} Faz 10 passagens.`,
      h: 'm-' + m.id
    }), () => ({
      t: `${ola}já tens ${a.length} de ${tot} manobras`,
      x: `A seguir: ${e2(f.slice(0, 3).map(z => z.nome))}.`,
      h: 'progresso'
    }), () => ({
      t: `${ola}treino de 20 minutos`,
      x: `Aquece com ${r ? r.nome : 'passos entre os cones'}, repete ${m.nome}${g && g !== m ? ' e acaba com ' + g.nome : ''}.`,
      h: 'treino'
    }), () => ({
      t: `Dica para ${m.nome}`,
      x: dicaT(m),
      h: 'm-' + m.id
    })][i % 4]();
  }
  function plano() {
    const a = def(),
      [h, m] = a.h.split(':').map(Number),
      hj = X.hoje(),
      l = [],
      ordem = q => {
        const n = Math.floor(Date.parse(q + 'T12:00Z') / 864e5),
          w = new Date(q + 'T12:00Z').getUTCDay();
        return Math.floor((n + 4) / 7) * a.d.length + a.d.filter(x => x < w).length;
      };
    for (let n = 0; n < 21; n++) {
      const d = mais(new Date(), n),
        q = X.hoje(d);
      if (!a.d.includes(d.getDay())) continue;
      l.push(n === 0 && (X.U.dias || []).includes(hj) ? {
        d: q,
        t: ''
      } : {
        d: q,
        ...lembrete(ordem(q), q)
      });
    }
    const ob = X.obrig(),
      sempre = ob.slice(0, 40).map(z => ({
        t: `Dica para ${z.nome}`,
        x: dicaT(z),
        h: 'm-' + z.id
      }));
    const c = Loja.naNuvem && a.t ? chave() : null;
    return {
      lembra: a.on,
      h,
      m,
      dias: a.d,
      lista: l,
      sempre,
      ...(c ? {
        chave: c.chave,
        desde: c.desde,
        url: Nuvem.servidor.url,
        publica: Nuvem.servidor.chave
      } : {})
    };
  }
  async function envia() {
    if (!nativa || !X) return;
    if (!X.conta()) {
      if (ult !== '-') {
        ult = '-';
        diz({
          a: 'apaga'
        });
      }
      return;
    }
    const a = def(),
      i = Loja.uid;
    if (Loja.naNuvem && a.t && !chave() && Nuvem.aceite) {
      try {
        const c = await Nuvem.avisosChave();
        if (i !== Loja.uid) return;
        if (c !== null && c !== void 0 && c.chave) localStorage.setItem(kA(), JSON.stringify(c));
      } catch {}
    }
    if (est === 'pedir' && (a.on || a.t) && !localStorage.getItem('turma-ass-avisos-pedido')) {
      localStorage.setItem('turma-ass-avisos-pedido', '1');
      diz({
        a: 'pedir'
      });
    }
    const p = plano(),
      j = JSON.stringify(p);
    if (j === ult) return;
    ult = j;
    await diz({
      a: 'plano',
      p
    });
  }
  const manda = () => {
    if (!nativa) return;
    clearTimeout(tm);
    tm = setTimeout(() => envia().catch(() => {}), 1200);
  };
  function larga(i) {
    const k = 'turma-ass-aviso-' + i;
    try {
      const c = JSON.parse(localStorage.getItem(k));
      localStorage.removeItem(k);
      if (c !== null && c !== void 0 && c.chave) Nuvem.avisosLarga(c.chave);
    } catch {}
    ult = '';
    if (nativa) diz({
      a: 'apaga'
    }).then(manda);
  }
  const meus = () => Loja.naNuvem ? Nuvem.avisos : [],
    porVer = () => meus().filter(a => a.id > (X.U.avv || 0)).length;
  const sino = () => {
    if (!Loja.naNuvem && !nativa) return '';
    const n = porVer();
    return `<a class="ico sino" href="#avisos" aria-label="Avisos${n ? `, ${n} por ver` : ''}">${X.ic('sino')}${n ? `<i>${n > 9 ? '9+' : n}</i>` : ''}</a>`;
  };
  const hora = q => new Date(q).toLocaleTimeString('pt-PT', {
      hour: '2-digit',
      minute: '2-digit'
    }),
    dia = q => {
      const d = X.hoje(new Date(q));
      return d === X.hoje() ? 'Hoje' : d === X.hoje(mais(new Date(), -1)) ? 'Ontem' : new Date(d + 'T12:00').toLocaleDateString('pt-PT', {
        day: 'numeric',
        month: 'long'
      });
    };
  const rotaOk = h => /^[A-Za-z0-9_-]{1,80}$/.test(h || '') ? h : 'avisos';
  function lista() {
    var _S$v;
    const l = meus(),
      v = (_S$v = S.v) !== null && _S$v !== void 0 ? _S$v : 0;
    if (!l.length) return `<p class="sub">${Loja.dono ? 'Quando um atleta marcar uma manobra, treinar ou enviar um vídeo, aparece aqui.' : 'Quando o treinador te avaliar, pedir um treino ou marcar uma aula, aparece aqui.'}</p>`;
    let d = '',
      h = '';
    for (const a of l.slice(0, S.todos ? 80 : 20)) {
      const k = dia(a.q);
      if (k !== d) {
        h += (d ? '</div>' : '') + `<h3>${k}</h3><div class="cx avl">`;
        d = k;
      }
      h += `<a href="#${rotaOk(a.h)}"${a.id > v ? ' class="nv"' : ''}><span><b>${X.esc(a.t)}</b>${a.x ? `<small>${X.esc(a.x)}</small>` : ''}</span><time>${hora(a.q)}</time></a>`;
    }
    return h + '</div>' + (l.length > 20 && !S.todos ? `<button class="link" data-act="avtodos">Ver todos (${l.length})</button>` : '');
  }
  const liga2 = (k, on, t, x) => `<button class="lig" role="switch" aria-checked="${on}" data-act="avliga" data-v="${k}"><span><b>${t}</b><small>${x}</small></span><i aria-hidden="true"></i></button>`;
  function proximo() {
    const a = def(),
      p = plano().lista,
      ag = new Date(),
      hm = String(ag.getHours()).padStart(2, '0') + ':' + String(ag.getMinutes()).padStart(2, '0');
    return p.find(x => x.t && (x.d > X.hoje() || a.h > hm));
  }
  function vista() {
    const a = def(),
      b = new Date(),
      sug = lembrete(Math.floor(b / 864e5), X.hoje()),
      px = nativa && a.on ? proximo() : null;
    if (S.r !== Loja.uid || !S.aqui) {
      S.v = X.U.avv || 0;
      S.r = Loja.uid;
      S.aqui = true;
      S.todos = false;
    }
    const mx = Math.max(0, ...meus().map(x => x.id));
    if (mx > (X.U.avv || 0)) setTimeout(() => {
      if (X.rota() !== 'avisos') return;
      X.U.avv = mx;
      X.guarda();
      diz({
        a: 'lidos',
        v: mx
      });
    }, 900);
    return X.cab('Avisos') + `<div style="padding-top:20px"><h1 tabindex="-1">Avisos</h1></div>
 ${nativa && (est === 'pedir' || est === 'nao') ? `<section class="cx avp"><h2>Os avisos estão desligados no telefone</h2><p class="sub">Liga-os para receberes os lembretes e o que acontece na turma.</p><button class="btn" data-act="avpedir">Ligar avisos</button></section>` : ''}
 ${Loja.naNuvem ? `<section class="sec avs"><h2>Na turma</h2>${lista()}</section>` : ''}
 ${nativa ? `<section class="sec"><h2>O que queres receber</h2><div class="cx avc">${Loja.naNuvem ? liga2('t', a.t, 'Avisos da turma', Loja.dono ? 'Sempre que um atleta marca, treina ou envia' : 'Avaliações, treinos, aulas e pagamentos') : ''}${liga2('on', a.on, 'Lembretes de treino', 'Manobras e dicas escolhidas para ti')}
 ${a.on ? `<div class="avd"><span id="avdl">Dias</span><div role="group" aria-labelledby="avdl">${ORDEM.map(d => `<button data-act="avdia" data-v="${d}" aria-pressed="${a.d.includes(d)}" aria-label="${DIAS[d]}">${L[d]}</button>`).join('')}</div><label for="avh">Hora</label><input id="avh" type="time" value="${a.h}" data-avh></div>` : ''}</div>
 ${a.on ? px ? `<div class="cx avx"><p class="sub">Próximo lembrete: ${px.d === X.hoje() ? 'hoje' : px.d === X.hoje(mais(new Date(), 1)) ? 'amanhã' : DIAS[new Date(px.d + 'T12:00').getDay()]} às ${a.h}</p><b>${X.esc(px.t)}</b><p>${X.esc(px.x)}</p></div>` : '<p class="sub" style="margin-top:12px">Escolhe pelo menos um dia.</p>' : ''}
 <button class="btn sec2" data-act="avteste" style="margin-top:12px">Enviar um aviso de teste</button></section>` : `<section class="sec"><h2>Para treinar hoje</h2><a class="cx avx" href="#${rotaOk(sug.h)}"><b>${X.esc(sug.t)}</b><p>${X.esc(sug.x)}</p></a><p class="sub" style="margin-top:12px">Na app Android, os lembretes e os avisos da turma chegam também à barra do telefone. Aqui, vês tudo nesta página.</p></section>`}`;
  }
  function chegou(l) {
    manda();
    if (nativa) diz({
      a: 'agora'
    });
    const a = l[0];
    if (a && X.rota() !== 'avisos' && !document.hidden && !X.$('dialog[open]')) X.aviso(l.length > 1 ? `${l.length} avisos novos da turma.` : a.t + '.', 'Ver', () => X.vai(l.length > 1 ? 'avisos' : rotaOk(a.h)));
  }
  const A = {
    avliga(v) {
      const a = def();
      poe({
        [v]: !a[v]
      });
      if (v === 't' && a.t) {
        const c = chave();
        if (c) {
          localStorage.removeItem(kA());
          Nuvem.avisosLarga(c.chave);
        }
      }
      X.manter();
    },
    avdia(v) {
      var _X$$;
      const a = def(),
        n = +v;
      poe({
        d: a.d.includes(n) ? a.d.filter(x => x !== n) : [...a.d, n].sort()
      });
      X.manter();
      (_X$$ = X.$(`[data-act=avdia][data-v="${v}"]`)) === null || _X$$ === void 0 || _X$$.focus();
    },
    avpedir() {
      diz({
        a: 'pedir',
        abre: true
      });
    },
    avtodos() {
      S.todos = true;
      X.manter();
    },
    avteste() {
      const p = proximo() || lembrete(0, X.hoje());
      if (est && est !== 'sim') return A.avpedir();
      diz({
        a: 'teste',
        t: p.t,
        x: p.x,
        h: p.h
      });
      X.aviso('Aviso enviado. Vê a barra do telefone.');
    }
  };
  function liga(x) {
    X = x;
    self.avisosMudou = () => diz({
      a: 'estado'
    });
    addEventListener('hashchange', () => {
      if (X.rota() !== 'avisos') S.aqui = false;
    });
    document.addEventListener('change', e => {
      var _e$target$matches, _e$target;
      if ((_e$target$matches = (_e$target = e.target).matches) !== null && _e$target$matches !== void 0 && _e$target$matches.call(_e$target, '[data-avh]')) {
        if (e.target.value) poe({
          h: e.target.value
        });
        X.manter();
      }
    });
    if (nativa) diz({
      a: 'estado'
    }).then(manda);
  }
  return {
    liga,
    vista,
    sino,
    manda,
    larga,
    chegou,
    A,
    plano: () => plano(),
    get nativa() {
      return nativa;
    }
  };
})();