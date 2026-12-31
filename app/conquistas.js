const Conquistas = (() => {
  let X;
  const l = o => Array.isArray(o) ? o : [];
  function todas() {
    var _Loja$social;
    const U = X.U,
      ap = X.MN.filter(m => U.ap[m.id]),
      tag = t => ap.filter(m => X.etiquetas(m).includes(t)).length,
      niv = n => ap.filter(m => m.nv === n).length,
      tr = l(U.treinos),
      voltas = {};
    let pas = 0;
    for (const t of tr) for (const e of l(t.l)) {
      pas += e.n;
      voltas[e.m] = (voltas[e.m] || 0) + e.n;
    }
    const s = ((_Loja$social = Loja.social) === null || _Loja$social === void 0 ? void 0 : _Loja$social[Loja.uid]) || {},
      posts = l(s.posts),
      mostrou = Math.max(l(s.videos).length, l(Loja.meus).length),
      eu = Loja.uid;
    const provas = X.PROVAS.map(p => [p, X.obrig(p)]).filter(([, o]) => o.length);
    return [['Manobras', 'm1', 'meta', 'Primeira manobra', 'Marca a primeira manobra que já consegues.', ap.length, 1, 'inicio'], ['Manobras', 'm10', 'estrela', 'Dez no bolso', 'Marca dez manobras.', ap.length, 10, 'inicio'], ['Manobras', 'm50', 'estrela', 'Meia centena', 'Marca 50 manobras.', ap.length, 50, 'inicio'], ['Manobras', 'm100', 'estrela', 'Cem manobras', 'Marca 100 manobras.', ap.length, 100, 'inicio'], ['Manobras', 'n1', 'niveis', 'Subir de nível', 'Consegue uma manobra de nível Intermédio.', niv(1), 1, 'lista'], ['Manobras', 'n2', 'niveis', 'Nível Avançado', 'Consegue uma manobra de nível Avançado.', niv(2), 1, 'lista'], ['Manobras', 'costas', 'volta', 'Sem olhar para a frente', 'Consegue três manobras de costas.', tag('De costas'), 3, 'inicio'], ['Manobras', 'umpe', 'pbase', 'Num só pé', 'Consegue três manobras num só pé.', tag('Um pé'), 3, 'inicio'], ['Manobras', 'provas', 'vista', 'De tudo um pouco', 'Consegue uma manobra em cada prova.', X.PROVAS.filter(p => ap.some(m => X.provaDe(m) === p)).length, X.PROVAS.length, 'inicio'], ...provas.map(([p, o]) => ['Lista obrigatória', 'l-' + p.k, 'p' + p.k, p.t, `Consegue todas as manobras da lista de ${p.t}.`, o.filter(m => U.ap[m.id]).length, o.length, 'lista', p.k]), ['Treino', 't1', 'rel', 'Primeiro treino', 'Conta as passagens de um treino até ao fim.', tr.length, 1, 'treino'], ['Treino', 't10', 'rel', 'Dez treinos', 'Acaba dez treinos.', tr.length, 10, 'treino'], ['Treino', 'p500', 'meta', 'Quinhentas passagens', 'Conta 500 passagens nos teus treinos.', pas, 500, 'treino'], ['Treino', 'r100', 'volta', 'Insistir compensa', 'Faz 100 passagens da mesma manobra.', Math.max(0, ...Object.values(voltas)), 100, 'treino'], ['Treino', 'd7', 'agenda', 'Sete dias de patins', 'Regista sete dias em que patinaste.', U.dias.length, 7, 'perfil'], ['Treino', 's4', 'agenda', 'Um mês seguido', 'Patina quatro semanas seguidas.', X.seguidas(), 4, 'perfil'], ['Turma', 'v1', 'clipe', 'Mostrar o que sei', 'Mostra um vídeo de uma manobra tua.', mostrou, 1, 'enviar'], ['Turma', 'v10', 'clipe', 'Dez vídeos mostrados', 'Mostra dez vídeos de manobras tuas.', mostrou, 10, 'enviar'], ['Turma', 's1', 'social', 'Primeira partilha', 'Partilha um treino ou uma dúvida na Social.', posts.length, 1, 'social'], ['Turma', 'a5', 'turma', 'Boa ajuda', 'Avalia cinco vídeos de outros membros.', Object.keys(s.aval || {}).length, 5, 'social'], ['Turma', 'loc', 'local', 'Conheço um sítio', 'Junta um local de treino ao mapa.', Object.values(Loja.locais || {}).filter(o => o.por === eu || Loja.dono && !o.fora && o.nome).length, 1, 'locais'], ['Descobrir', 'g10', 'clipe', 'Colecionador', 'Guarda dez vídeos.', U.clipes.length, 10, 'clipes'], ['Descobrir', 'f10', 'estrela', 'Lista de desejos', 'Põe dez manobras na tua lista, com a estrela.', U.fav.length, 10, 'inicio'], ['Descobrir', 'nota', 'lapis', 'Caderno de treino', 'Escreve notas em cinco manobras.', Object.values(U.notas).filter(x => x && x.trim()).length, 5, 'inicio'], ['Descobrir', 'luz', 'cor', 'Luzes apagadas', 'Muda a cor da app para Escuro ou Noite.', X.cor() === 'claro' ? 0 : 1, 1, 'definicoes']].map(([g, id, i, n, d, t, q, h, p]) => ({
      g,
      id,
      i,
      n,
      d,
      t: Math.min(t, q),
      q,
      h,
      p
    }));
  }
  const tem = o => !!(X.U.medalhas && id(o) in X.U.medalhas),
    id = o => o.id;
  function ve() {
    const U = X.U,
      primeira = !U.medalhas,
      M = U.medalhas || {},
      h = X.hoje(),
      novas = [];
    let mudou = primeira;
    for (const o of todas()) {
      if (o.t >= o.q) {
        if (!(o.id in M)) {
          M[o.id] = primeira ? '' : h;
          mudou = true;
          if (!primeira) novas.push(o);
        }
      } else if (M[o.id] === h) {
        delete M[o.id];
        mudou = true;
      }
    }
    U.medalhas = M;
    return {
      novas,
      mudou
    };
  }
  const icone = (o, c = '') => `<span class="mdl ${tem(o) ? 'ganha' : ''} ${c}">${X.ic(o.i)}${tem(o) ? '' : `<i class="cad">${X.ic('cadeado')}</i>`}</span>`;
  const quando = d => d ? new Date(d + 'T12:00').toLocaleDateString('pt-PT', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }) : 'Já tens';
  const barra = o => `<span class="mbar"><i style="width:${o.t / o.q * 100}%"></i></span><small>${X.num(o.t)} de ${X.num(o.q)}</small>`;
  const ultimas = L => L.filter(tem).sort((a, b) => (X.U.medalhas[b.id] || '').localeCompare(X.U.medalhas[a.id] || ''));
  function faixa() {
    if (ve().mudou) X.grava();
    const L = todas(),
      g = ultimas(L);
    return `<a class="cx faixa-m" href="#conquistas"><span class="entre"><b>Conquistas</b><span class="sub">${g.length} de ${L.length}</span></span><span class="fila-m">${(g.length ? g : L).slice(0, 5).map(o => icone(o, 'p')).join('')}</span></a>`;
  }
  function vista() {
    if (ve().mudou) X.grava();
    const L = todas(),
      g = ultimas(L),
      falta = L.filter(o => !tem(o) && o.t).sort((a, b) => b.t / b.q - a.t / a.q)[0],
      gs = [...new Set(L.map(o => o.g))];
    return X.cab('Conquistas') + `<div class="placar-m">${g[0] ? icone(g[0], 'g') : icone(L[0], 'g')}<div><h1 tabindex="-1">${g.length} de ${L.length}</h1><p>conquistas tuas</p>${falta ? `<p class="sub">Mais perto: ${falta.n}, ${X.num(falta.t)} de ${X.num(falta.q)}</p>` : ''}</div></div>
 ${gs.map(n => {
      const l = L.filter(o => o.g === n);
      return `<section class="sec"><div class="entre"><h2>${n}</h2><span class="sub">${l.filter(tem).length} de ${l.length}</span></div><ul class="meds">${l.map(o => `<li><button data-act="medalha" data-v="${o.id}">${icone(o)}<b>${o.n}</b>${tem(o) ? `<small>${quando(X.U.medalhas[o.id])}</small>` : barra(o)}</button></li>`).join('')}</ul></section>`;
    }).join('')}`;
  }
  const A = {
    medalha(v) {
      const o = todas().find(o => o.id === v),
        t = tem(o);
      X.folha(X.topoF(o.n) + `<div class="med-f">${icone(o, 'g')}<p>${t ? `Feito: ${o.d[0].toLowerCase() + o.d.slice(1)}` : o.d}</p>${t ? `<p class="sub">${X.U.medalhas[v] ? 'Desde ' + quando(X.U.medalhas[v]) : 'Já tens esta.'}</p>` : `<p>${barra(o)}</p>`}</div>${t ? '<button class="btn go cheio" data-act="fecha">Fechar</button>' : `<button class="btn go cheio" data-act="medir" data-v="${v}">${{
        treino: 'Ir treinar',
        lista: 'Abrir a lista',
        enviar: 'Mostrar vídeo',
        social: 'Abrir a Social',
        locais: 'Abrir os locais',
        clipes: 'Vídeos guardados',
        definicoes: 'Abrir as definições',
        perfil: 'Abrir o perfil'
      }[o.h] || 'Ver as manobras'}</button>`}`);
    },
    medir(v) {
      const o = todas().find(o => o.id === v);
      if (o.p) {
        X.U.prova = o.p;
        X.grava();
      }
      X.fecha();
      X.vai(o.h);
    }
  };
  return {
    liga(x) {
      X = x;
    },
    ve,
    vista,
    faixa,
    A
  };
})();