const Pro = (() => {
  let X,
    D = {
      v: 0,
      em: ''
    };
  const CP = 'turma-pro',
    MF = 10,
    VF = 5;
  const valor = () => +D.v || 0,
    eu = () => Loja.naNuvem ? Loja.uid : '',
    linha = () => eu() ? Nuvem.mensalidades.find(x => x.atleta === eu() && x.mes === 'pro') : null,
    pago = () => {
      var _linha;
      return /^(pago|isento)$/.test(((_linha = linha()) === null || _linha === void 0 ? void 0 : _linha.estado) || '');
    },
    adm = () => Loja.naNuvem && Loja.admin;
  const entra = () => {
      var _Nuvem$membros$find;
      return Loja.naNuvem && ((_Nuvem$membros$find = Nuvem.membros.find(m => m.id === eu())) === null || _Nuvem$membros$find === void 0 ? void 0 : _Nuvem$membros$find.pede) === 'treinador' && Loja.modo === 'sem';
    },
    incl = () => !!(Loja.dono || adm() || entra());
  const limita = () => Loja.fora && valor() > 0 && !incl() && !pago(),
    play = () => / Loja\b/.test(navigator.userAgent);
  let ob = null,
    obK = '';
  const obr = () => {
    const k = JSON.stringify(Loja.plano);
    if (k !== obK || !ob) {
      obK = k;
      ob = new Set(X.PROVAS.flatMap(p => X.obrig(p)));
    }
    return ob;
  };
  const livre = m => m.nv === 0 || m.nv === 1 || obr().has(m),
    fechada = m => !!m && limita() && !livre(m) && !X.U.ap[m.id];
  const nota = () => {
    const x = linha();
    return (x === null || x === void 0 ? void 0 : x.estado) === 'enviado' ? 'O comprovativo foi enviado. O Pro abre quando for confirmado.' : (x === null || x === void 0 ? void 0 : x.estado) === 'recusado' ? X.esc(x.motivo || 'O comprovativo não deu para confirmar. Envia outro.') : '';
  };
  const S = '<svg class="sim" viewBox="0 0 24 24" role="img" aria-label="Sim"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    N = '<svg class="nao" viewBox="0 0 24 24" role="img" aria-label="Não"><path d="m7 7 10 10M17 7 7 17"/></svg>';
  function tabela() {
    const t = X.MN.length,
      l = X.MN.filter(livre).length,
      f = [['Manobras', X.num(l), X.num(t)], ['Manobras na tua lista', MF, 'Sem limite'], ['Vídeos guardados', VF, 'Sem limite'], ['Sugestões de treino', 'Pela ordem', 'Feitas para ti'], ['Sem patrocinadores', N, S], ['Apoias a turma', N, S]];
    return `<table class="ptab"><thead><tr><td></td><th scope="col">Grátis</th><th scope="col">Pro</th></tr></thead><tbody>${f.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table>`;
  }
  function acao() {
    const x = linha(),
      n = nota();
    if (adm()) return `<form class="form cx ppre" data-form="ppro" novalidate><div><label for="ppro">Preço do Pro, pago uma vez (Kz)</label><input id="ppro" inputmode="numeric" maxlength="12" autocomplete="off" value="${X.num(valor() || (D.em ? '' : SUG))}"></div><p class="sub">${valor() ? 'Os limites estão ligados. Deixa vazio para os desligar.' : D.em ? 'Os limites só começam quando guardares um preço.' : 'Pus um preço sugerido. Muda-o se quiseres: nada começa antes de tocares em Guardar.'} Treinadores têm tudo incluído.</p><p class="err" id="pproerr" role="alert"></p><button class="btn go">Guardar</button></form>`;
    if (pago()) return '<p class="pok">Já tens o Turma Pro. Fica na tua conta para sempre.</p>';
    if (incl()) return '<p class="pok">Como treinador, já tens tudo incluído.</p>';
    if (!Loja.fora || !valor()) return '<p class="pok">Por agora está tudo aberto para toda a gente.</p>';
    if (n && x.estado === 'enviado') return `<p class="pok">${n}</p>`;
    if (play()) return '<p class="pok">Nesta versão da app não dá para comprar o Pro. Se já o tens, entra com a tua conta.</p>';
    if (!Loja.naNuvem) return '<a class="btn go largo" href="#conta">Entrar ou criar conta</a>';
    if (Loja.modo === 'sem') return '<p class="pok">A tua conta está fora da turma. Fala com o administrador.</p>';
    return `${n ? `<p class="pok">${n}</p>` : ''}<button class="btn go largo pbt" data-act="procompra"><b>Ter o Pro por ${X.num(valor())} Kz</b><small>Pagas uma vez, é teu para sempre</small></button><p class="sub pct">Pagas por Multicaixa Express ou transferência e envias o comprovativo. Sem mensalidade. Se tens menos de 18 anos, pede a quem é responsável por ti.</p>`;
  }
  const botao = () => Loja.fora ? `<a class="bpro" href="#pro" aria-label="Turma Pro${pago() ? ', ativo' : ''}"><span>Pro</span></a>` : '';
  const SUG = 5000;
  const vista = () => `<div class="pro"><div class="ptopo"><button class="ico" data-act="voltar" aria-label="Voltar">${X.ic('x')}</button><div><h1 tabindex="-1">Turma Pro</h1><p class="pg1">${X.num(X.MN.length)} manobras, todas abertas</p><p>Pagas uma vez e patinas para sempre.</p></div></div>${tabela()}${acao()}<p class="sub pct">O Pro fica na tua conta. Se mudares de telefone, entra com o mesmo email.</p><p class="pct"><a class="link" href="#regras-uso">Regras de uso</a> <a class="link" href="#privacidade">Privacidade</a></p></div>`;
  const ficha = (m, diz, foto) => `<div class="ficha-m">${X.cab(m.nome, '')}<div class="pfec">${foto}${Clube.cadeado}</div><h1 tabindex="-1" style="margin-top:14px">${X.esc(m.nome)}</h1>${diz ? `<p style="margin-top:6px;font-size:18px">${X.esc(diz)}</p>` : ''}<div class="cx" style="margin-top:16px"><h2>Faz parte do Turma Pro</h2><p class="sub" style="margin-top:4px">${nota() || 'A lista obrigatória, a Iniciação e o Intermédio continuam grátis.'}</p><a class="btn go largo" style="margin-top:12px" href="#pro">Ver o Turma Pro</a></div></div>`;
  const cheio = t => X.folha(X.topoF(t) + `<p class="sub" style="margin-top:6px">Tira um dos que lá estão, ou passa para o Pro e guarda sem limite.</p><div class="dois"><button class="btn go" data-act="prover">Ver o Turma Pro</button></div>`);
  const cabe = (q, n) => {
    if (!limita() || n < (q === 'fav' ? MF : VF)) return true;
    cheio(q === 'fav' ? `A tua lista já tem ${n} manobras` : `Já guardaste ${n} vídeos`);
    return false;
  };
  function sugere(P) {
    if (!Loja.fora || !valor() || !(pago() || incl()) || Loja.dono) return '';
    const U = X.U,
      s = X.manobrasDe(P),
      ja = s.filter(m => U.ap[m.id]).sort((a, b) => String(U.ap[b.id]).localeCompare(String(U.ap[a.id]))),
      r = ja.slice(0, 5),
      pr = X.seguintes(P).slice(0, 3);
    if (!ja.length) return '';
    const l = s.filter(m => !U.ap[m.id] && !pr.includes(m)).map(m => {
      var _m$tx;
      const b = ((_m$tx = m.tx) === null || _m$tx === void 0 ? void 0 : _m$tx.antes) && X.pega(m.tx.antes),
        f = r.find(x => x.fam === m.fam),
        e = X.etiquetas(m),
        c = r.find(x => X.etiquetas(x).some(t => e.includes(t)));
      return {
        m,
        p: (b && U.ap[b.id] ? 4 : 0) + (f ? 2 : 0) + (c ? 1 : 0) + (m.tx ? .5 : 0) - (m.nv === 2 && ja.length < 15 ? 3 : 0),
        x: b && U.ap[b.id] ? 'Já tens a base: ' + b.nome : f ? 'Do mesmo grupo de ' + f.nome : c ? 'Parecida com ' + c.nome : ''
      };
    }).filter(a => a.x).sort((a, b) => b.p - a.p).slice(0, 4);
    return l.length ? `<section class="sec"><h2>Escolhidas para ti</h2><ol class="passos" style="margin:0">${l.map(({
      m,
      x
    }) => `<li><a href="#m-${m.id}">${X.foto(m.v[0][1], 0)}<span><b>${X.esc(m.nome)}</b><small>${X.esc(x)}</small></span></a></li>`).join('')}</ol></section>` : '';
  }
  async function busca() {
    if (!Loja.fora) return;
    try {
      var _d$dados;
      const d = await Nuvem.publico('pro', D.em);
      if (d === undefined) return;
      const a = valor();
      D = {
        v: +(d === null || d === void 0 || (_d$dados = d.dados) === null || _d$dados === void 0 ? void 0 : _d$dados.valor) || 0,
        em: (d === null || d === void 0 ? void 0 : d.em) || ''
      };
      localStorage.setItem(CP, JSON.stringify(D));
      if (a !== valor() && !X.$('dialog[open]') && /^(inicio|perfil|prova|c-|pro$)/.test(X.rota())) X.manter();
    } catch {}
  }
  async function guarda(f) {
    const t = X.$('#ppro').value.replace(/[\s.]|kz/gi, '').replace(/,\d{1,2}$/, ''),
      e = x => {
        X.$('#pproerr').textContent = x;
        X.$('#ppro').focus();
      };
    if (t && !(/^\d{1,9}$/.test(t) && +t > 0 && +t <= 1e8)) return e('Escreve o preço só com algarismos, por exemplo 9000.');
    if (t && !Nuvem.clube('pagamento')) return e('Primeiro põe para onde se paga, em Mensalidades.');
    const b = X.$('.go', f);
    b.disabled = true;
    try {
      await Nuvem.poeClube('pro', {
        valor: +t || 0
      });
      D = {
        v: +t || 0,
        em: ''
      };
      localStorage.setItem(CP, JSON.stringify(D));
      X.manter();
      X.aviso(t ? 'Preço guardado. Os limites estão ligados.' : 'Limites desligados.');
    } catch {
      b.disabled = false;
      X.$('#pproerr').textContent = 'Não ficou guardado. Vê a ligação à internet.';
    }
  }
  return {
    botao,
    vista,
    ficha,
    fechada,
    limita,
    cabe,
    sugere,
    valor,
    pago,
    busca,
    guarda,
    play,
    menu: lk => Loja.fora && (adm() || valor() && !Loja.dono) ? lk('pro', 'estrela', pago() ? 'Turma Pro, ativo' : 'Turma Pro') : '',
    A: {
      procompra() {
        Clube.compra('pro');
      },
      prover() {
        X.fecha();
        X.vai('pro');
      }
    },
    liga(x) {
      X = x;
      try {
        D = {
          ...D,
          ...JSON.parse(localStorage.getItem(CP) || '{}')
        };
      } catch {}
      busca();
      addEventListener('online', busca);
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) busca();
      });
    }
  };
})();