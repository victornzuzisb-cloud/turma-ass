const Clube = (() => {
  let X,
    V = {
      mes: '',
      f: 'todos',
      g: '',
      sel: null,
      n: 0,
      aulas: []
    },
    N = null,
    P = [],
    parado = false;
  const CP = 'turma-patrocinios';
  const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    ym = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  const agora = () => ym(new Date()),
    ano = () => agora().slice(0, 4),
    soma = (m, n) => {
      const [a, b] = m.split('-').map(Number);
      return ym(new Date(a, b - 1 + n, 1));
    },
    nomeM = (m, cheio) => MESES[+m.slice(5) - 1] + (cheio || m.slice(0, 4) !== ano() ? ' de ' + m.slice(0, 4) : ''),
    eMes = m => /^20\d\d-\d\d$/.test(m),
    mai = t => t.charAt(0).toUpperCase() + t.slice(1);
  const kz = n => X.num(Math.round(+n || 0)) + ' Kz',
    na = () => Loja.naNuvem && Loja.modo === 'nuvem',
    adm = () => na() && Loja.admin,
    cand = () => Loja.naNuvem && Loja.modo === 'sem' && (m => !!m && !m.aceite && m.pede === 'treinador')(Nuvem.membros.find(m => m.id === Loja.uid)),
    ve = () => na() || cand(),
    dados = () => ve() && Nuvem.clube('pagamento') || null,
    linhas = () => ve() ? Nuvem.mensalidades : [],
    linha = (u, m) => linhas().find(x => x.atleta === u && x.mes === m);
  const membros = t => Nuvem.membros.filter(m => !m.admin && (m.aceite ? m.tipo === t : t === 'treinador' && m.pede === t && Nuvem.registados.some(r => r.treinador === m.id))).sort((a, b) => a.nome.localeCompare(b.nome)),
    membro = u => Nuvem.membros.find(m => m.id === u),
    eTr = () => cand() || na() && !Loja.admin && Loja.dono,
    eAt = () => na() && !Loja.admin && !Loja.dono,
    taxa = () => {
      var _dados;
      return +((_dados = dados()) === null || _dados === void 0 ? void 0 : _dados.treinador) || 0;
    };
  const plano = u => Nuvem.planos.find(p => p.atleta === u) || {},
    fechado = x => (x === null || x === void 0 ? void 0 : x.estado) === 'pago' || (x === null || x === void 0 ? void 0 : x.estado) === 'isento';
  function preco(u, m) {
    var _find;
    const d = dados();
    if (!d) return 0;
    if (m.startsWith('reg-')) return taxa();
    if (m === 'pro') return Pro.valor();
    if (m === 'inscricao') return +d.inscricao || 0;
    if (m.startsWith('aula-')) return +d.avulsa || 0;
    const p = plano(u);
    if (p.plano === 'avulsa') return 0;
    return p.valor || +((_find = (d.planos || []).find(x => x.id === p.plano)) === null || _find === void 0 ? void 0 : _find.valor) || +d.valor || 0;
  }
  const registos = u => u === Loja.uid ? cand() ? Nuvem.meusAtletas : Object.entries(Loja.atletas).map(([id, a]) => ({
      id,
      nome: a.nome
    })) : Nuvem.registados.filter(x => x.treinador === u),
    chave = (i, a = ano()) => `reg-${a}-${i}`;
  function nomeI(u, m) {
    var _registos$find;
    if (eMes(m)) return mai(nomeM(m));
    if (m === 'pro') return 'Turma Pro, uma vez';
    if (m === 'inscricao') return 'Inscrição';
    if (m.startsWith('aula-')) return 'Aula de ' + +m.slice(13) + ' de ' + MESES[+m.slice(10, 12) - 1];
    return (((_registos$find = registos(u).find(a => a.id === m.slice(9))) === null || _registos$find === void 0 ? void 0 : _registos$find.nome) || 'Atleta que já saiu') + (m.slice(4, 8) === ano() ? '' : ', ' + m.slice(4, 8));
  }
  const grupo = (u, r) => r ? linhas().filter(x => x.atleta === u && x.recibo === r) : [],
    pend = () => [...new Set(linhas().filter(x => x.estado === 'enviado').map(x => x.atleta + '|' + x.recibo))],
    porVer = () => adm() ? pend().length : 0;
  function meses(u) {
    var _membro;
    const a = agora(),
      d = dados().desde || a,
      e = String(((_membro = membro(u)) === null || _membro === void 0 ? void 0 : _membro.criado) || '').slice(0, 7) || a;
    let m = e > d ? e : d;
    if (m > a) m = a;
    if (m < soma(a, -11)) m = soma(a, -11);
    const l = [];
    for (; m <= a; m = soma(m, 1)) l.push(m);
    return l;
  }
  const tranca = i => eTr() && taxa() > 0 && !fechado(linha(Loja.uid, chave(i))) && !(new Date().getMonth() === 0 && fechado(linha(Loja.uid, chave(i, ano() - 1))));
  function deve(u, tr) {
    const d = dados();
    if (!d) return [];
    return (tr ? taxa() ? registos(u).map(a => chave(a.id)) : [] : [...(+d.inscricao ? ['inscricao'] : []), ...meses(u)]).filter(m => preco(u, m) > 0 && (!linha(u, m) || linha(u, m).estado === 'recusado'));
  }
  const ET = {
      pago: ['Pago', 'p'],
      isento: ['Isento', 'p'],
      enviado: ['Por confirmar', 'e'],
      recusado: ['Não confirmado', 'r']
    },
    tg = (t, c = '') => `<span class="est ${c}">${t}</span>`,
    tag = x => x ? tg(...ET[x.estado]) : tg('Por pagar', 'r');
  const ibanV = n => n.replace(/(.{4})(?=.)/g, '$1 '),
    expV = n => n.replace(/(\d{3})(?=\d)/g, '$1 '),
    comoPagar = d => `${(d.contas || []).map(c => `<div class="pg"><span><small>${X.esc(c.b || (c.t === 'iban' ? 'IBAN' : 'Multicaixa Express'))}${c.b ? c.t === 'iban' ? ', IBAN' : ', Multicaixa Express' : ''}</small><b>${c.t === 'iban' ? ibanV(X.esc(c.n)) : expV(X.esc(c.n))}</b></span><button class="btn" data-act="pcopia" data-v="${X.esc(c.n)}">Copiar</button></div>`).join('')}${d.titular ? `<p class="sub" style="margin-top:10px">Em nome de ${X.esc(d.titular)}.</p>` : ''}${d.dinheiro ? '<p class="sub" style="margin-top:6px">Também podes pagar em dinheiro, na aula. Fica marcado aqui.</p>' : ''}`;
  function minhas() {
    const d = dados(),
      tr = eTr(),
      u = Loja.uid;
    if (!d || tr && !taxa()) return '<div class="cx" style="margin-top:12px"><h2>Ainda não há nada para pagar</h2><p class="sub" style="margin-top:4px">Quando o administrador da turma puser os valores e as contas, aparecem aqui. Depois pagas e envias o comprovativo neste ecrã.</p></div>';
    const p = plano(u),
      pl = (d.planos || []).find(x => x.id === p.plano),
      av = p.plano === 'avulsa',
      v = preco(u, agora()),
      dv = deve(u, tr),
      l = [...dv];
    if (!tr) {
      V.aulas.forEach(a => {
        const x = linha(u, a);
        if (!x || x.estado === 'recusado') l.push(a);
      });
      linhas().forEach(x => {
        if (x.atleta === u && x.estado === 'recusado' && !l.includes(x.mes)) l.push(x.mes);
      });
      if (V.pro && Pro.valor() && !linha(u, 'pro') && !l.includes('pro')) l.unshift('pro');
      if (v) for (let i = 1; i <= (V.n || 1); i++) {
        const m = soma(agora(), i);
        if (!linha(u, m)) l.push(m);
      }
    }
    V.sel || (V.sel = new Set(dv));
    V.aulas.forEach(a => l.includes(a) && V.sel.add(a));
    const s = l.filter(m => V.sel.has(m)),
      f = linhas().filter(x => x.atleta === u && x.estado !== 'recusado').sort((a, b) => String(b.em || '').localeCompare(String(a.em || '')) || b.mes.localeCompare(a.mes)),
      n = registos(u).length;
    const soma$ = s.reduce((a, m) => a + preco(u, m), 0);
    return `<p class="sub" style="margin-top:4px">${tr ? n ? `${kz(taxa())} por ano, por cada atleta que registaste.` : 'Ainda não registaste atletas.' : av ? `${kz(d.avulsa)} por aula.` : v ? `${kz(v)} por mês${d.dia ? `, até ao dia ${d.dia}` : ''}${pl ? `. ${X.esc(pl.nome)}${p.valor ? ', com preço especial' : ''}` : p.valor ? ', com preço especial' : ''}.` : ''}</p>
 ${l.length ? `<section class="cx pps"><h2>${tr ? 'Atletas por pagar' : 'O que vais pagar'}</h2><ul class="itens">${l.map(m => {
      const x = linha(u, m);
      return `<li><label><input type="checkbox" data-item="${X.esc(m)}" data-p="${preco(u, m)}"${V.sel.has(m) ? ' checked' : ''}><span>${X.esc(nomeI(u, m))}${x ? `<small>Não confirmado: ${X.esc(x.motivo || 'envia outro comprovativo.')}</small>` : m > agora() && eMes(m) ? '<small>Adiantado</small>' : tr ? `<small>Registo de ${X.esc(m.slice(4, 8))}</small>` : ''}</span><b>${kz(preco(u, m))}</b></label></li>`;
    }).join('')}</ul><div class="tot"><span>Total</span><b id="ptot">${kz(soma$)}</b></div></section>
 <section class="cx pps"><h2>Paga este valor</h2><p class="sub">Na app do teu banco ou no Multicaixa Express.</p>${comoPagar(d)}</section>
 <section class="cx pps"><h2>Envia o comprovativo</h2><p class="sub">Uma captura de ecrã do pagamento.${tr ? ' O perfil destes atletas abre quando for validado.' : ' Se tens menos de 18 anos, pede a quem é responsável por ti.'}</p><label class="btn go largo" id="penv"${s.length ? '' : ' aria-disabled="true"'}>Enviar comprovativo<input type="file" accept="image/*" class="so-leitor" data-recibo="1"${s.length ? '' : ' disabled'}></label></section>` : `<section class="cx pps"><h2>${tr && !n ? 'Nada para pagar' : 'Tens tudo em dia'}</h2>${tr ? `<a class="btn" style="margin-top:10px" href="#t-turma">${n ? 'Ver atletas' : 'Registar atleta'}</a>` : comoPagar(d)}</section>`}
 ${tr ? '' : `<div class="acoes" style="margin-top:12px">${v && (V.n || 1) < 11 ? '<button class="btn" data-act="pmais">Mais meses</button>' : ''}${+d.avulsa ? '<button class="btn" data-act="paula">Juntar uma aula</button>' : ''}</div>`}
 ${f.length ? `<section class="sec"><h2>Já enviado</h2><ul class="mss">${f.map(x => `<li class="um"><span class="nm"><b>${X.esc(nomeI(u, x.mes))}</b>${x.valor ? `<small>${kz(x.valor)}</small>` : ''}</span>${tag(x)}${x.estado === 'pago' ? `<button class="btn" data-act="precibo" data-v="${X.esc(u + '|' + x.mes)}">Recibo</button>` : ''}</li>`).join('')}</ul></section>` : ''}`;
  }
  function total() {
    const l = [...document.querySelectorAll('[data-item]')].filter(i => i.checked),
      t = X.$('#ptot'),
      e = X.$('#penv');
    if (t) t.textContent = kz(l.reduce((a, i) => a + +i.dataset.p, 0));
    if (e) {
      e.toggleAttribute('aria-disabled', !l.length);
      e.querySelector('input').disabled = !l.length;
    }
  }
  const foto = u => `<span class="retrato mini" data-ret="${u}"></span>`,
    temEnv = u => linhas().some(x => x.atleta === u && x.estado === 'enviado');
  function lA(a, m) {
    var _linha;
    const x = linha(a.id, m),
      p = plano(a.id),
      av = p.plano === 'avulsa',
      v = preco(a.id, m),
      pl = (dados().planos || []).find(y => y.id === p.plano),
      i = +dados().inscricao && !fechado(linha(a.id, 'inscricao'));
    return {
      id: a.id,
      nome: a.nome,
      env: temEnv(a.id),
      falta: !av && v > 0 && !fechado(x) && (x === null || x === void 0 ? void 0 : x.estado) !== 'enviado' || !!i && ((_linha = linha(a.id, 'inscricao')) === null || _linha === void 0 ? void 0 : _linha.estado) !== 'enviado',
      sub: [av ? 'Aula a aula' : v ? kz(v) : 'Sem mensalidade', pl === null || pl === void 0 ? void 0 : pl.nome, i ? 'falta a inscrição' : ''].filter(Boolean).join(', '),
      t: temEnv(a.id) ? tg('Por confirmar', 'e') : av || !v && !x ? '' : tag(x)
    };
  }
  function lT(a) {
    var _membro2;
    const r = registos(a.id),
      f = deve(a.id, 1).length;
    return {
      id: a.id,
      nome: a.nome,
      env: temEnv(a.id),
      falta: f > 0,
      sub: ((_membro2 = membro(a.id)) !== null && _membro2 !== void 0 && _membro2.aceite ? '' : 'À espera de entrar. ') + (r.length ? `${r.length} atleta${r.length === 1 ? '' : 's'}, ${kz(r.length * taxa())} por ano` : 'Ainda não registou atletas'),
      nomes: r.map(x => x.nome).join(', '),
      t: temEnv(a.id) ? tg('Por confirmar', 'e') : f ? tg(f === r.length ? 'Por pagar' : `Falta${f === 1 ? '' : 'm'} ${f}`, 'r') : r.length ? tg('Pago', 'p') : ''
    };
  }
  function gestao() {
    const d = dados();
    if (!d) {
      const r = Nuvem.registados,
        T = [...new Set(r.map(x => x.treinador))].filter(u => {
          var _membro3;
          return !((_membro3 = membro(u)) !== null && _membro3 !== void 0 && _membro3.admin);
        });
      return `<section class="cx pps"><h2>Falta dizer para onde se paga</h2><p class="sub" style="margin:4px 0 12px">O preço por atleta já está sugerido: ${kz(5000)} por ano. Só falta o número do Express ou o IBAN.</p><button class="btn go cheio" data-act="pdados">Preparar os pagamentos</button></section>${T.length ? `<section class="cx pps"><h2>Atletas já registados</h2><ul class="itens">${T.map(u => {
        var _membro4;
        return `<li><span>${X.esc(r.filter(x => x.treinador === u).map(x => x.nome).join(', '))}<small>Registo feito por ${X.esc(((_membro4 = membro(u)) === null || _membro4 === void 0 ? void 0 : _membro4.nome) || 'um treinador')}</small></span></li>`;
      }).join('')}</ul></section>` : ''}`;
    }
    const m = V.mes || (V.mes = agora()),
      tr = taxa() > 0 && (V.g || (+d.valor || +d.inscricao || +d.avulsa || (d.planos || []).length ? 'a' : 't')) === 't',
      T = tr ? membros('treinador').map(lT) : membros('atleta').map(a => lA(a, m)),
      l = T.filter(a => V.f === 'falta' ? a.falta : V.f === 'env' ? a.env : true),
      c = T.filter(a => !a.falta && !a.env).length,
      rec = linhas().filter(x => x.estado === 'pago' && (tr ? x.mes.startsWith('reg-' + ano()) : x.mes === m || x.mes.startsWith('aula-' + m) || (x.mes === 'inscricao' || x.mes === 'pro') && String(x.em || '').startsWith(m))).reduce((a, x) => a + x.valor, 0),
      fi = (k, t, n) => `<button data-act="pf" data-v="${k}" aria-pressed="${V.f === k}">${t}${n ? ` (${n})` : ''}</button>`;
    return `${taxa() ? `<div class="fil" role="group" aria-label="Quem paga"><button data-act="pg" data-v="a" aria-pressed="${!tr}">Atletas</button><button data-act="pg" data-v="t" aria-pressed="${tr}">Treinadores</button></div>` : ''}
 <div class="mes">${tr ? `<h2>${ano()}</h2>` : `<button class="ico" data-act="pmes" data-v="-1" aria-label="Mês anterior">${X.ic('volta')}</button><h2>${mai(nomeM(m, 1))}</h2><button class="ico vira" data-act="pmes" data-v="1" aria-label="Mês seguinte"${m >= soma(agora(), 12) ? ' disabled' : ''}>${X.ic('volta')}</button>`}</div>
 <p class="sub" style="text-align:center">${T.length ? `${c} de ${T.length} em dia. ` : ''}Recebido: ${kz(rec)}.</p>
 <div class="fil" role="group" aria-label="Mostrar">${fi('todos', 'Todos')}${fi('falta', 'Por pagar', T.filter(a => a.falta).length)}${fi('env', 'Por confirmar', T.filter(a => a.env).length)}</div>
 ${l.length ? `<ul class="mss">${l.map(a => `<li><button class="um" data-act="pficha" data-v="${a.id}|${tr ? 't' : 'a'}">${foto(a.id)}<span class="nm"><b>${X.esc(a.nome || 'Sem nome')}</b><small>${X.esc(a.sub)}</small>${a.nomes ? `<small class="nat">${X.esc(a.nomes)}</small>` : ''}</span>${a.t}</button></li>`).join('')}</ul>` : `<p class="sub" style="margin-top:12px">${T.length ? 'Ninguém nesta lista.' : tr ? 'Ainda não há treinadores aceites na turma.' : 'Ainda não há atletas aceites na turma. Aparecem aqui quando criarem conta.'}</p>`}
 <div class="acoes" style="margin-top:16px"><button class="btn" data-act="pdados">Valores e dados para pagar</button></div>`;
  }
  function ficha(u, g) {
    const a = membro(u);
    if (!a) return X.fecha();
    const d = dados(),
      tr = g === 't',
      m = V.mes || agora(),
      p = plano(u),
      it = tr ? [...new Set([...registos(u).map(r => chave(r.id)), ...linhas().filter(x => x.atleta === u && x.mes.startsWith('reg-')).map(x => x.mes)])] : [...new Set([...(preco(u, m) || linha(u, m) ? [m] : []), ...(+d.inscricao ? ['inscricao'] : []), ...(Pro.valor() || linha(u, 'pro') ? ['pro'] : []), ...linhas().filter(x => x.atleta === u && (x.mes.startsWith('aula-' + m) || x.estado === 'enviado')).map(x => x.mes)])],
      ab = it.filter(i => !linha(u, i) || linha(u, i).estado === 'recusado'),
      rs = [...new Set(linhas().filter(x => x.atleta === u && x.estado === 'enviado').map(x => x.recibo))],
      hoje = new Date().toLocaleDateString('sv');
    X.folha(X.topoF(X.esc(a.nome || 'Sem nome')) + rs.map(r => {
      const G = grupo(u, r).filter(x => x.estado === 'enviado');
      return `<button class="btn go largo" data-act="pver" data-v="${X.esc(u + '|' + G[0].mes + '|' + g)}">Ver comprovativo de ${kz(G.reduce((s, x) => s + x.valor, 0))}</button>`;
    }).join('') + `${it.length ? `<ul class="itens fi">${it.map(i => {
      const x = linha(u, i),
        k = X.esc(`${u}|${i}|${g}`);
      return `<li><span>${X.esc(nomeI(u, i))}<small>${kz((x === null || x === void 0 ? void 0 : x.estado) === 'isento' ? 0 : (x === null || x === void 0 ? void 0 : x.valor) || preco(u, i))}</small></span>${tag(x)}${fechado(x) ? `<button class="btn" data-act="pmarca" data-v="${k}|nada">Anular</button>` : (x === null || x === void 0 ? void 0 : x.estado) === 'enviado' ? '' : `<button class="btn" data-act="pmarca" data-v="${k}|pago">Pagou</button><button class="btn" data-act="pmarca" data-v="${k}|isento">Isentar</button>`}</li>`;
    }).join('')}</ul>` : `<p class="sub" style="margin-top:10px">${tr ? 'Ainda não registou atletas.' : 'Nada para pagar neste mês.'}</p>`}
 ${tr && ab.length > 1 ? `<div class="acoes"><button class="btn" data-act="ptudo" data-v="${u}">Pagou tudo, ${kz(ab.length * taxa())}</button></div>` : ''}
 ${tr ? '' : `${+d.avulsa ? `<form class="form linhaf" data-form="paula" data-v="${u}" novalidate><div><label for="pad">Pagou uma aula</label><input type="date" id="pad" value="${hoje}"></div><button class="btn">Juntar</button></form>` : ''}<form class="form" data-form="pplano" data-v="${u}" novalidate style="margin-top:14px"><div><label for="ppl">Plano</label><select id="ppl"><option value="">Valor normal${+d.valor ? ', ' + kz(d.valor) : ''}</option>${(d.planos || []).map(x => `<option value="${X.esc(x.id)}"${p.plano === x.id ? ' selected' : ''}>${X.esc(x.nome)}, ${kz(x.valor)}</option>`).join('')}${+d.avulsa ? `<option value="avulsa"${p.plano === 'avulsa' ? ' selected' : ''}>Aula a aula, ${kz(d.avulsa)}</option>` : ''}</select></div><div><label for="ppv">Preço especial por mês (opcional)</label><input id="ppv" inputmode="numeric" maxlength="12" autocomplete="off" value="${p.valor || ''}"></div><p class="err" id="pperr" role="alert"></p><button class="btn go">Guardar plano</button></form>`}`);
  }
  const vMens = () => {
    setTimeout(X.fotos);
    if (adm()) Nuvem.buscaRegistados().then(m => {
      if (m && X.rota() === 'mensalidades' && !X.$('dialog[open]')) X.manter();
    }).catch(() => {});
    return X.cab(nomeP()) + `<div style="padding-top:20px"><h1 tabindex="-1">${nomeP()}</h1></div>${adm() ? gestao() : eAt() || eTr() ? minhas() : '<p class="sub" style="margin-top:10px">Só para quem já está na turma.</p>'}`;
  };
  const tem = () => adm() || eAt() || !!dados() && eTr() && taxa() > 0,
    nomeP = () => adm() ? 'Mensalidades' : 'Pagamentos';
  function faixa() {
    const n = porVer(),
      nota = t => `<a class="nota-l espera" href="#mensalidades">${t}</a>`;
    if (adm() && !dados()) return nota('Os atletas ainda não podem pagar. Toca para pores os valores e as tuas contas.');
    if (n) return nota(`${n === 1 ? 'Um comprovativo' : n + ' comprovativos'} por confirmar`);
    if (adm() || !tem() || !membro(Loja.uid)) return '';
    const u = Loja.uid;
    if (linhas().some(x => x.atleta === u && x.estado === 'recusado')) return nota('Um comprovativo não deu para confirmar. Toca para ver.');
    if (cand() && !registos(u).length) return `<a class="nota-l espera" href="#registo">Regista os teus atletas e paga para entrares na turma</a>`;
    const l = deve(u, eTr());
    if (!l.length) return '';
    const t = kz(l.reduce((a, m) => a + preco(u, m), 0));
    return nota(eTr() ? `${l.length === 1 ? 'Um atleta registado' : l.length + ' atletas registados'} por pagar em ${ano()}: ${t}` : l.length === 1 ? `${eMes(l[0]) ? 'Mensalidade de ' + nomeM(l[0]) : 'Inscrição'} por pagar: ${t}` : `Tens ${t} por pagar`);
  }
  const iban = v => {
    const s = v.replace(/[\s.-]/g, '').toUpperCase();
    if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(s) || s.startsWith('AO') && s.length !== 25) return '';
    let r = 0;
    for (const c of (s.slice(4) + s.slice(0, 4)).replace(/[A-Z]/g, c => c.charCodeAt(0) - 55)) r = (r * 10 + +c) % 97;
    return r === 1 ? s : '';
  };
  const LP = (p = {}) => `<div class="par2" data-pl="${X.esc(p.id || '')}"><input aria-label="Nome do plano" placeholder="2 vezes por semana" maxlength="40" autocomplete="off" value="${X.esc(p.nome || '')}"><input aria-label="Valor do plano" placeholder="Valor" inputmode="numeric" maxlength="12" autocomplete="off" value="${p.valor || ''}"></div>`,
    LC = (c = {}) => `<div class="ct"><input aria-label="Número do Express ou IBAN" placeholder="Número do Express ou IBAN" maxlength="45" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${c.t === 'iban' ? ibanV(X.esc(c.n)) : X.esc(c.n || '')}"><div class="ctb"${c.n ? '' : ' hidden'}><span>${c.n ? c.t === 'iban' ? 'IBAN' : 'Multicaixa Express' : ''}</span><input aria-label="Banco" placeholder="Banco (opcional)" maxlength="30" autocomplete="off" value="${X.esc(c.b || '')}"></div></div>`;
  const BANCOS = {
      '0006': 'BFA',
      '0040': 'BAI',
      '0051': 'BIC',
      '0055': 'Millennium Atlântico'
    },
    reconhece = v => {
      const x = v.replace(/\D/g, '').replace(/^(00)?244(?=\d{9}$)/, ''),
        i = iban(v);
      return i ? {
        t: 'IBAN',
        b: BANCOS[i.slice(4, 8)] || ''
      } : !/[a-z]/i.test(v) && /^9\d{8}$/.test(x) ? {
        t: 'Multicaixa Express',
        b: ''
      } : null;
    };
  function lê(el) {
    const l = el.closest('.ct'),
      r = reconhece(el.value),
      x = l.querySelector('.ctb'),
      b = x.querySelector('input');
    x.hidden = !r;
    if (r) {
      x.querySelector('span').textContent = r.t;
      if (r.b && (!b.value || b.dataset.auto)) {
        b.value = r.b;
        b.dataset.auto = 1;
      }
    }
  }
  function fDados() {
    var _d$treinador, _d$contas;
    const d = Nuvem.clube('pagamento') || {},
      c = (i, t, v, a = '') => `<div><label for="${i}">${t}</label><input id="${i}" ${a || 'inputmode="numeric" maxlength="12"'} autocomplete="off" value="${X.esc(String(v || ''))}"></div>`;
    const mais = +d.valor || +d.inscricao || +d.avulsa || (d.planos || []).length,
      $ = v => v ? X.num(+v) : '';
    X.folha(X.topoF('Preparar os pagamentos') + `<form class="form fpag" data-form="pdados" novalidate style="margin-top:12px"><div>${c('ptr', 'Cada treinador paga, por atleta e por ano (Kz)', $((_d$treinador = d.treinador) !== null && _d$treinador !== void 0 ? _d$treinador : 5000))}<p class="sub" id="pconta"></p></div>
 <div><span class="rot">Para onde se paga</span><div id="lct">${(d.contas || []).map(LC).join('') + ((_d$contas = d.contas) !== null && _d$contas !== void 0 && _d$contas.length ? '' : LC())}</div><button type="button" class="link" data-act="pmaisc">Juntar outra conta</button></div>${c('ptit', 'Nome do dono da conta', d.titular || X.U.nome, 'maxlength="60"')}<label class="ck"><input type="checkbox" id="pdin"${d.dinheiro ? ' checked' : ''}> Aceito dinheiro na aula</label>
 <details class="pmx"${mais ? ' open' : ''}><summary><b>Cobrar também aos atletas</b><span class="sub">Mensalidade, inscrição, aulas e planos</span></summary><p class="sub">Deixa vazio o que não cobras.</p><div class="par3">${c('pvalor', 'Por mês (Kz)', $(d.valor))}${c('pdia', 'Até ao dia', d.dia, 'inputmode="numeric" maxlength="2"')}${c('pinsc', 'Inscrição (Kz)', $(d.inscricao))}${c('pavu', 'Uma aula (Kz)', $(d.avulsa))}</div>
 <div style="margin-top:12px"><span class="rot">Planos por mês</span><div id="lpl">${(d.planos || []).map(LP).join('') + LP()}</div><button type="button" class="link" data-act="pmaisp">Juntar outro plano</button></div></details>
 <p class="sub">Não ponhas aqui códigos nem palavras-passe do banco.</p><p class="err" id="perr" role="alert"></p><button class="btn go">Guardar</button></form>`);
    contaF();
  }
  function contaF() {
    var _X$$;
    const e = X.$('#pconta'),
      v = nkz(((_X$$ = X.$('#ptr')) === null || _X$$ === void 0 ? void 0 : _X$$.value) || '');
    if (!e) return;
    const r = Nuvem.registados.filter(x => {
      var _membro5;
      return !((_membro5 = membro(x.treinador)) !== null && _membro5 !== void 0 && _membro5.admin);
    });
    e.textContent = !v ? 'Sem valor, os treinadores não pagam.' : r.length ? `${r.length === 1 ? `${r[0].nome} já está na lista` : `Já há ${r.length} atletas na lista`}: ${kz(v * r.length)} este ano.` : `Com 3 atletas, um treinador paga ${kz(v * 3)} por ano. Os nomes aparecem sozinhos quando ele os regista.`;
  }
  document.addEventListener('input', e => {
    var _t$closest, _t$closest2;
    const t = e.target;
    if ((_t$closest = t.closest) !== null && _t$closest !== void 0 && _t$closest.call(t, '[data-form=pdados]')) X.$('#perr').textContent = '';
    if (t.id === 'ptr') setTimeout(contaF);else if ((_t$closest2 = t.closest) !== null && _t$closest2 !== void 0 && _t$closest2.call(t, '.ct')) {
      if (t.closest('.ctb')) delete t.dataset.auto;else lê(t);
    }
  });
  const nkz = v => {
    const t = v.replace(/[\s.]|kz/gi, '').replace(/,\d{1,2}$/, '');
    return t === '' ? 0 : /^\d{1,9}$/.test(t) && +t <= 1e8 ? +t : NaN;
  };
  async function gDados(f) {
    const g = i => X.$('#' + i).value.trim(),
      e = (t, i) => {
        var _c$closest;
        const p = X.$('#perr'),
          c = i.focus ? i : X.$(i);
        p.textContent = t;
        (_c$closest = c.closest('details')) === null || _c$closest === void 0 || _c$closest.setAttribute('open', '');
        c.parentElement.after(p);
        c.focus();
      },
      r = {};
    for (const [i, k] of [['pvalor', 'valor'], ['pinsc', 'inscricao'], ['pavu', 'avulsa'], ['ptr', 'treinador']]) if (isNaN(r[k] = nkz(g(i)))) return e('Escreve os valores só com algarismos, por exemplo 15000.', '#' + i);
    const dia = g('pdia');
    if (dia && !(+dia >= 1 && +dia <= 31)) return e('O dia é um número de 1 a 31.', '#pdia');
    const planos = [],
      contas = [];
    for (const l of f.querySelectorAll('[data-pl]')) {
      const [a, b] = l.querySelectorAll('input'),
        n = a.value.trim(),
        v = nkz(b.value);
      if (!n && !b.value.trim()) continue;
      if (!n) return e('Falta o nome de um plano.', a);
      if (!v) return e(`Falta o valor do plano ${n}.`, b);
      planos.push({
        id: l.dataset.pl || 'p' + Date.now().toString(36) + planos.length,
        nome: n,
        valor: v
      });
    }
    for (const l of f.querySelectorAll('.ct')) {
      const [b, a] = l.querySelectorAll('input'),
        v = b.value.trim();
      if (!v) continue;
      const x = v.replace(/\D/g, '').replace(/^(00)?244(?=\d{9}$)/, ''),
        ib = iban(v);
      if (/[a-z]/i.test(v) || x.length > 12) {
        if (!ib) return e('Este IBAN não está certo. Vê se falta ou se trocaste algum número.', b);
        contas.push({
          b: a.value.trim(),
          t: 'iban',
          n: ib
        });
      } else if (!/^9\d{8}$/.test(x)) return e('O número do Multicaixa Express tem 9 algarismos e começa por 9. Se for IBAN, começa por AO06.', b);else contas.push({
        b: a.value.trim(),
        t: 'express',
        n: x
      });
    }
    if (!r.valor && !r.inscricao && !r.avulsa && !r.treinador && !planos.length) return e('Falta pelo menos um valor.', '#pvalor');
    const din = X.$('#pdin').checked;
    if (!contas.length && !din) return e('Falta dizer para onde se paga.', f.querySelector('.ct input'));
    const b = X.$('.go', f);
    b.disabled = true;
    try {
      const a = Nuvem.clube('pagamento') || {};
      await Nuvem.poeClube('pagamento', {
        ...r,
        dia: +dia || 0,
        planos,
        contas,
        titular: g('ptit'),
        dinheiro: din,
        desde: a.desde || agora()
      });
      X.fecha();
      X.manter();
      X.aviso('Dados guardados.');
    } catch {
      b.disabled = false;
      X.$('#perr').textContent = 'Não ficou guardado. Vê a ligação à internet e tenta de novo.';
    }
  }
  const reduz = (f, w, h, cheio) => new Promise((ok, er) => {
    const u = URL.createObjectURL(f),
      i = new Image();
    i.onerror = () => {
      URL.revokeObjectURL(u);
      er({
        code: 'imagem'
      });
    };
    i.onload = () => {
      const k = Math.min(1, w / i.naturalWidth, h / i.naturalHeight),
        a = Math.max(1, Math.round(i.naturalWidth * k)),
        b = Math.max(1, Math.round(i.naturalHeight * k)),
        c = document.createElement('canvas');
      c.width = cheio ? w : a;
      c.height = cheio ? h : b;
      const g = c.getContext('2d');
      g.fillStyle = '#fff';
      g.fillRect(0, 0, c.width, c.height);
      g.drawImage(i, (c.width - a) / 2, (c.height - b) / 2, a, b);
      URL.revokeObjectURL(u);
      ok(c);
    };
    i.src = u;
  });
  const blob = (c, q = .82) => new Promise((ok, er) => c.toBlob(b => b ? ok(b) : er({}), 'image/jpeg', q));
  async function envia(t) {
    const f = t.files[0],
      it = [...document.querySelectorAll('[data-item]')].filter(i => i.checked).map(i => i.dataset.item);
    if (!f || !it.length) return;
    const l = t.closest('label');
    l.classList.add('espera-b');
    t.disabled = true;
    X.aviso('A enviar o comprovativo');
    try {
      const c = await reduz(f, 1600, 2200);
      await Nuvem.enviaRecibo(it.map(m => ({
        mes: m,
        valor: preco(Loja.uid, m)
      })), await blob(c));
      V.sel = null;
      V.aulas = [];
      V.n = 0;
      X.manter();
      X.aviso('Comprovativo enviado. Falta ser confirmado.');
    } catch (x) {
      l.classList.remove('espera-b');
      t.disabled = false;
      t.value = '';
      X.aviso((x === null || x === void 0 ? void 0 : x.code) === 'imagem' ? 'Esse ficheiro não é uma imagem. Envia uma captura de ecrã.' : 'Não foi enviado. Vê a ligação à internet e tenta de novo.');
    }
  }
  const marca = async (u, it, estado, motivo = '') => {
    if (estado === 'nada') return Nuvem.mensTira(u, it);
    await Nuvem.mens(it.map(m => {
      const a = linha(u, m);
      return {
        atleta: u,
        mes: m,
        estado,
        valor: estado === 'isento' ? 0 : (a === null || a === void 0 ? void 0 : a.estado) === 'enviado' && a.valor || preco(u, m),
        recibo: (a === null || a === void 0 ? void 0 : a.estado) === 'enviado' ? a.recibo : '',
        motivo
      };
    }));
    const m = membro(u);
    if (estado === 'pago' && m && !m.aceite && m.pede === 'treinador') await Nuvem.muda(u, {
      aceite: true,
      tipo: 'treinador'
    });
  };
  const MAL = 'Não ficou guardado. Vê a ligação à internet.';
  async function recibo(u, m) {
    var _membro6;
    const x = linha(u, m);
    if (!x) return;
    const G = x.recibo ? grupo(u, x.recibo).filter(y => y.estado === 'pago') : [x],
      nome = ((_membro6 = membro(u)) === null || _membro6 === void 0 ? void 0 : _membro6.nome) || '',
      h = 430 + G.length * 52 + 130,
      c = document.createElement('canvas');
    c.width = 720;
    c.height = h;
    const g = c.getContext('2d'),
      F = (t, a) => g.font = `${a || 400} ${t}px Sofia, "Sofia Sans", system-ui, sans-serif`,
      corta = (t, w) => {
        if (g.measureText(t).width <= w) return t;
        while (t && g.measureText(t + '…').width > w) t = t.slice(0, -1);
        return t + '…';
      };
    g.fillStyle = '#fff';
    g.fillRect(0, 0, 720, h);
    g.fillStyle = '#c8102e';
    g.fillRect(0, 0, 720, 132);
    try {
      const i = new Image();
      i.src = 'img/icone.png';
      await i.decode();
      g.drawImage(i, 36, 26, 80, 80);
    } catch {}
    g.fillStyle = '#fff';
    F(34, 700);
    g.fillText('Turma Skating ASS', 136, 64);
    F(24);
    g.fillText('Recibo de pagamento', 136, 98);
    let y = 196;
    g.fillStyle = '#5b5f6b';
    F(22);
    g.fillText('Recebido de', 40, y);
    g.fillStyle = '#1c1e23';
    F(32, 700);
    g.fillText(corta(nome, 640), 40, y += 42);
    g.fillStyle = '#5b5f6b';
    F(22);
    g.fillText('Confirmado em ' + new Date(x.em || Date.now()).toLocaleDateString('pt-PT'), 40, y += 40);
    y += 36;
    g.fillStyle = '#dfe1e6';
    g.fillRect(40, y, 640, 2);
    y += 46;
    G.sort((a, b) => a.mes.localeCompare(b.mes)).forEach(r => {
      g.fillStyle = '#1c1e23';
      F(26);
      g.fillText(corta(eMes(r.mes) ? 'Mensalidade de ' + nomeM(r.mes, 1) : r.mes.startsWith('reg-') ? 'Registo de ' + nomeI(u, r.mes) + (r.mes.slice(4, 8) === ano() ? ', ' + ano() : '') : nomeI(u, r.mes), 450), 40, y);
      g.textAlign = 'right';
      g.fillText(kz(r.valor), 680, y);
      g.textAlign = 'left';
      y += 52;
    });
    g.fillStyle = '#dfe1e6';
    g.fillRect(40, y - 18, 640, 2);
    y += 36;
    g.fillStyle = '#1c1e23';
    F(32, 700);
    g.fillText('Total', 40, y);
    g.textAlign = 'right';
    g.fillText(kz(G.reduce((a, r) => a + r.valor, 0)), 680, y);
    g.textAlign = 'left';
    g.fillStyle = '#5b5f6b';
    F(20);
    g.fillText('Recibo da turma. Não substitui uma fatura.', 40, h - 44);
    const d = c.toDataURL('image/jpeg', .9);
    X.folha(X.topoF('Recibo') + `<div class="prv"><img src="${d}" alt="Recibo de ${X.esc(nome)}, ${kz(G.reduce((a, r) => a + r.valor, 0))}"></div><div class="acoes"><button class="btn go" data-act="pguardar">Guardar ou partilhar</button></div>`);
  }
  const CAD = '<svg class="cdd" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    est = i => tag(linha(Loja.uid, chave(i)));
  const botoes = () => {
    const n = deve(Loja.uid, 1).length;
    return `<div class="dois">${n ? `<button class="btn go" data-act="pagora">Pagar agora, ${kz(n * taxa())}</button>` : ''}<button class="btn ${n ? '' : 'go'}" data-act="pmaisa">${registos(Loja.uid).length ? 'Registar mais atletas' : 'Registar atleta'}</button></div>`;
  };
  function registado(nome, r) {
    V.sel = null;
    const f = () => X.folha(X.topoF(X.esc(nome) + ' está na lista') + `<p class="sub" style="margin-top:6px">O perfil fica trancado até o pagamento ser validado.</p>${botoes()}`);
    X.fecha();
    if (X.rota() === r) {
      X.manter();
      f();
    } else {
      addEventListener('hashchange', () => setTimeout(f, 60), {
        once: true
      });
      X.vai(r);
    }
  }
  function fechadoV(a) {
    const x = linha(Loja.uid, chave(a.id)),
      e = (x === null || x === void 0 ? void 0 : x.estado) === 'enviado';
    return `<div class="trv">${CAD}<h1 tabindex="-1">${X.esc(a.nome)}</h1><p class="sub">${e ? 'Perfil trancado. O comprovativo foi enviado e o perfil abre quando for validado.' : `Perfil trancado. Falta pagar ${kz(taxa())} deste ano.`}</p>${(x === null || x === void 0 ? void 0 : x.estado) === 'recusado' ? `<p class="sub">${X.esc(x.motivo || 'O comprovativo não deu para confirmar. Envia outro.')}</p>` : ''}<div class="dois">${e ? '' : '<button class="btn go" data-act="pagora">Pagar agora</button>'}<a class="btn" href="#t-turma">Ver atletas</a>${e ? '' : `<button class="btn" data-act="removeatleta" data-v="${X.esc(a.id)}">Tirar da lista</button>`}</div></div>`;
  }
  function vReg() {
    const l = cand() ? registos(Loja.uid) : [];
    return X.cab('Os teus atletas') + `<div style="padding-top:20px"><h1 tabindex="-1">Os teus atletas</h1>${!cand() ? `<p class="sub">${Loja.dono ? 'Já estás na turma.' : 'Só para treinadores que estão a entrar.'}</p>${Loja.dono ? '<a class="btn go" style="margin-top:14px" href="#t-turma">Ver atletas</a>' : ''}</div>` : !taxa() ? '<p class="sub">O administrador confirma primeiro que és treinador. Depois registas aqui os teus atletas.</p></div>' : `<p class="sub">Cada atleta paga ${kz(taxa())} por ano. Entras na turma quando o primeiro pagamento for validado.</p></div>${l.length ? `<ul class="mss">${l.map(a => {
      const x = linha(Loja.uid, chave(a.id));
      return `<li><div class="um">${CAD}<span class="nm"><b>${X.esc(a.nome)}</b><small>Perfil trancado</small></span>${tag(x)}${!x || x.estado === 'recusado' ? `<button class="ico" data-act="ptiraa" data-v="${X.esc(a.id)}" aria-label="Tirar ${X.esc(a.nome)}">${X.ic('x')}</button>` : ''}</div></li>`;
    }).join('')}</ul>` : ''}${botoes()}`}`;
  }
  function fReg() {
    X.folha(X.topoF('Registar atleta') + `<form class="form" data-form="pregista" novalidate style="margin-top:12px"><div><label for="rgn">Nome e apelido</label><input id="rgn" maxlength="60" autocomplete="off"></div><div><label for="rgv">Nível</label><select id="rgv"><option value="0">Iniciação</option><option value="1">Intermédio</option><option value="2">Avançado</option></select></div><p class="sub">A fotografia e o resto juntas depois, no perfil.</p><p class="err" id="rgerr" role="alert"></p><button class="btn go">Registar</button></form>`);
  }
  const bom = p => p && typeof p.nome === 'string' && /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(p.logo || ''),
    lista = () => P.filter(bom),
    logo = (p, a = p.nome) => `<img src="${p.logo}" width="160" height="80" alt="${X.esc(a)}">`;
  const cartao = (p, x) => `<a class="ptc" href="#marca-${X.esc(p.id)}"${x ? ' tabindex="-1" aria-hidden="true"' : ''}>${logo(p, '')}<b>${X.esc(p.nome)}</b></a>`;
  function patros() {
    const l = lista();
    if (!l.length || Pro.pago() && !Loja.dono) return '';
    const a = l.length > 3;
    return `<section class="sec pats"><div class="entre"><h2>Patrocinadores</h2>${a ? `<button class="liga" data-act="ptpara">${parado ? 'Andar' : 'Parar'}</button>` : ''}</div>${a ? `<div class="passa${parado ? ' para' : ''}"><div style="--t:${l.length * 5}s">${l.map(p => cartao(p)).join('')}${l.map(p => cartao(p, 1)).join('')}</div></div>` : `<div class="patr">${l.map(p => cartao(p)).join('')}</div>`}</section>`;
  }
  const tel = c => /^\+?[\d\s()-]{9,20}$/.test(c || '') ? c.replace(/[^\d+]/g, '') : '';
  function vMarca(i) {
    const p = lista().find(x => x.id === i);
    return X.cab('Patrocinador') + (p ? `<div class="marcap"><span class="plogo">${logo(p, '')}</span><h1 tabindex="-1">${X.esc(p.nome)}</h1></div>${p.texto ? `<p class="tx">${X.esc(p.texto)}</p>` : ''}${p.contacto ? `<div class="cx" style="margin-top:14px"><div class="pg sem"><span><small>Contacto</small><b>${tel(p.contacto) ? `<a href="tel:${tel(p.contacto)}">${X.esc(p.contacto)}</a>` : X.esc(p.contacto)}</b></span><button class="btn" data-act="pcopia" data-v="${X.esc(p.contacto)}">Copiar</button></div></div>` : ''}${X.eLink(p.link || '') ? `<a class="btn go largo" href="${X.esc(p.link)}" target="_blank" rel="noopener sponsored">Abrir a página da marca</a>` : ''}<p class="sub" style="margin-top:14px">Patrocinador da turma.</p>` : '<div style="padding-top:20px"><h1 tabindex="-1">Esta marca já não está aqui</h1></div>');
  }
  const vPatr = () => X.cab('Patrocinadores') + `<div style="padding-top:20px"><h1 tabindex="-1">Patrocinadores</h1><p class="sub">Aparecem no Início, para toda a gente que abre a app.</p></div><button class="btn go" style="margin-top:14px" data-act="ptnovo"${P.length >= 12 ? ' disabled' : ''}>Juntar patrocinador</button>${P.length ? `<ul class="mss patl">${P.map((p, i) => `<li><button class="um" data-act="ptnovo" data-v="${i}" aria-label="Editar ${X.esc(p.nome)}"><span class="plogo">${bom(p) ? logo(p, '') : ''}</span><span class="nm"><b>${X.esc(p.nome)}</b><small>Editar</small></span></button><button class="ico" data-act="ptcima" data-v="${i}" aria-label="Subir ${X.esc(p.nome)}"${i ? '' : ' disabled'}>${X.ic('cima')}</button><button class="ico" data-act="pttira" data-v="${i}" aria-label="Tirar ${X.esc(p.nome)}">${X.ic('x')}</button></li>`).join('')}</ul>` : '<p class="sub" style="margin-top:12px">Ainda não há nenhum.</p>'}`;
  const verL = () => `<span class="plogo"><img src="${N}" width="160" height="80" alt="O logótipo escolhido"></span>`;
  function fPatr(v) {
    const p = P[v] || {},
      c = (i, t, x, a) => `<div><label for="${i}">${t}</label><input id="${i}" ${a} autocomplete="off" value="${X.esc(x || '')}"></div>`;
    N = p.logo || null;
    X.folha(X.topoF(p.nome ? 'Editar patrocinador' : 'Juntar patrocinador') + `<form class="form" data-form="patr" data-v="${p.id || ''}" novalidate style="margin-top:12px">${c('ptn', 'Nome da marca ou loja', p.nome, 'maxlength="40"')}<div><span class="rot">Logótipo</span><div id="ptv">${N ? verL() : ''}</div><label class="btn" style="margin-top:8px">Escolher imagem<input type="file" id="ptf" accept="image/*" class="so-leitor"></label></div><div><label for="ptx">O que faz (opcional)</label><textarea id="ptx" rows="3" maxlength="400">${X.esc(p.texto || '')}</textarea></div>${c('ptc', 'Telefone ou email (opcional)', p.contacto, 'maxlength="80"')}${c('ptl', 'Página ou Instagram (opcional)', p.link, 'type="url" inputmode="url" maxlength="300" autocapitalize="none" placeholder="https://"')}<p class="sub">Junta só marcas que te deram autorização.</p><p class="err" id="pterr" role="alert"></p><button class="btn go">${p.nome ? 'Guardar' : 'Juntar'}</button></form>`);
  }
  const poeP = async l => {
    await Nuvem.poeClube('patrocinios', {
      l
    });
    P = l;
    try {
      localStorage.setItem(CP, JSON.stringify({
        l,
        em: ''
      }));
    } catch {}
  };
  async function gPatr(f) {
    const g = i => X.$(i).value.trim(),
      n = g('#ptn'),
      i = f.dataset.v;
    let k = g('#ptl');
    const e = (t, i) => {
      X.$('#pterr').textContent = t;
      X.$(i).focus();
    };
    if (!n) return e('Falta o nome.', '#ptn');
    if (!N) return e('Falta o logótipo.', '#ptf');
    if (k && !/^https?:/i.test(k)) k = 'https://' + k;
    if (k && (!X.eLink(k) || !/\.\w{2,}/.test(k))) return e('O endereço não está certo.', '#ptl');
    const b = X.$('.go', f),
      p = {
        id: i || 'm' + Date.now().toString(36),
        nome: n,
        link: k,
        logo: N,
        texto: g('#ptx'),
        contacto: g('#ptc')
      };
    b.disabled = true;
    try {
      await poeP(i ? P.map(x => x.id === i ? p : x) : [...P, p]);
      X.fecha();
      X.manter();
      X.aviso(i ? 'Guardado.' : 'Patrocinador no Início.');
    } catch {
      b.disabled = false;
      X.$('#pterr').textContent = MAL;
    }
  }
  async function busca() {
    if (!Loja.fora) return;
    try {
      var _d$dados;
      const c = JSON.parse(localStorage.getItem(CP) || '{}'),
        d = await Nuvem.publico('patrocinios', c.em);
      if (d === undefined) return;
      P = Array.isArray(d === null || d === void 0 || (_d$dados = d.dados) === null || _d$dados === void 0 ? void 0 : _d$dados.l) ? d.dados.l : [];
      localStorage.setItem(CP, JSON.stringify({
        l: P,
        em: (d === null || d === void 0 ? void 0 : d.em) || ''
      }));
      if (X.rota() === 'inicio' && !X.$('dialog[open]')) X.manter();
    } catch {}
  }
  const faz = async (b, f, t, depois) => {
    if (b) b.disabled = true;
    try {
      await f();
      X.manter();
      depois === null || depois === void 0 || depois();
      X.aviso(t);
    } catch {
      if (b) b.disabled = false;
      X.aviso(MAL);
    }
  };
  const A = {
    pagora() {
      X.fecha();
      X.vai('mensalidades');
    },
    pmaisa() {
      cand() ? fReg() : X.novoAtleta();
    },
    async ptiraa(v, b) {
      b.disabled = true;
      try {
        await Nuvem.tiraAtleta(v);
        V.sel = null;
        X.manter();
        X.aviso('Saiu da lista.');
      } catch {
        b.disabled = false;
        X.aviso(MAL);
      }
    },
    pdados: fDados,
    pmes(v) {
      V.mes = soma(V.mes || agora(), +v);
      X.manter();
    },
    pf(v) {
      V.f = v;
      X.manter();
    },
    pg(v) {
      V.g = v;
      V.f = 'todos';
      X.manter();
    },
    pficha(v) {
      const [u, g] = v.split('|');
      ficha(u, g);
      X.fotos();
    },
    pmaisp() {
      X.$('#lpl').insertAdjacentHTML('beforeend', LP());
      X.$('#lpl .par2:last-child input').focus();
    },
    pmaisc() {
      X.$('#lct').insertAdjacentHTML('beforeend', LC());
      X.$('#lct .ct:last-child input').focus();
    },
    pmais() {
      V.n = Math.min(11, (V.n || 1) + 3);
      X.manter();
    },
    paula() {
      X.folha(X.topoF('Juntar uma aula') + `<form class="form" data-form="paulam" novalidate style="margin-top:12px"><div><label for="pad">Dia da aula</label><input type="date" id="pad" value="${new Date().toLocaleDateString('sv')}"></div><p class="err" id="paerr" role="alert"></p><button class="btn go">Juntar</button></form>`);
    },
    async pcopia(v) {
      try {
        await navigator.clipboard.writeText(v);
        X.aviso('Copiado.');
      } catch {
        X.aviso('O telefone não deixou copiar.');
      }
    },
    pmarca(v, b) {
      const [u, m, g, e] = v.split('|');
      return faz(b, () => marca(u, [m], e), e === 'pago' ? 'Marcado como pago.' : e === 'isento' ? 'Fica sem pagar.' : 'Anulado.', () => ficha(u, g));
    },
    ptudo(u, b) {
      return faz(b, () => marca(u, deve(u, 1), 'pago'), 'Marcado como pago.', () => ficha(u, 't'));
    },
    async pver(v) {
      var _membro7, _membro8;
      const [u, m, g] = v.split('|'),
        x = linha(u, m);
      if (!x) return;
      const G = grupo(u, x.recibo).filter(y => y.estado === 'enviado'),
        n = ((_membro7 = membro(u)) === null || _membro7 === void 0 ? void 0 : _membro7.nome) || '',
        k = X.esc(v);
      X.folha(X.topoF('Comprovativo') + `<p class="sub" style="margin-top:6px">${X.esc(n)}: ${X.esc(G.map(y => nomeI(u, y.mes)).join(', '))}. Total ${kz(G.reduce((s, y) => s + y.valor, 0))}.</p>${(_membro8 = membro(u)) !== null && _membro8 !== void 0 && _membro8.aceite ? '' : `<p class="sub">Ao confirmar, ${X.esc(n)} entra também na turma como treinador.</p>`}<div id="prv" class="prv"><p class="sub">A abrir</p></div><div class="acoes"><button class="btn go" data-act="pconf" data-v="${k}">Confirmar</button><button class="btn" data-act="prec" data-v="${k}">Não está certo</button></div>`);
      const mal = () => {
        const p = X.$('#prv');
        if (p) p.textContent = 'Não foi possível abrir a imagem. Vê a ligação à internet.';
      };
      try {
        const s = await Nuvem.url(x.recibo),
          i = new Image();
        i.alt = 'Comprovativo de ' + n;
        i.onload = () => {
          var _X$$2;
          return (_X$$2 = X.$('#prv')) === null || _X$$2 === void 0 ? void 0 : _X$$2.replaceChildren(i);
        };
        i.onerror = mal;
        if (!s) throw 0;
        i.src = s;
      } catch {
        mal();
      }
    },
    pconf(v, b) {
      const [u, m] = v.split('|'),
        x = linha(u, m);
      return faz(b, () => marca(u, grupo(u, x.recibo).filter(y => y.estado === 'enviado').map(y => y.mes), 'pago'), 'Marcado como pago.', X.fecha);
    },
    prec(v) {
      X.folha(X.topoF('Não está certo') + `<form class="form" data-form="prec" data-v="${X.esc(v)}" novalidate style="margin-top:12px"><div><label for="prm">O que falta? Quem pagou vê este texto.</label><textarea id="prm" rows="3" maxlength="200" placeholder="Por exemplo: o valor não é o certo."></textarea></div><p class="err" id="prerr" role="alert"></p><button class="btn go">Devolver</button></form>`);
    },
    precibo(v) {
      const i = v.indexOf('|');
      return recibo(v.slice(0, i), v.slice(i + 1));
    },
    async pguardar() {
      var _X$$3;
      const s = (_X$$3 = X.$('#folha .prv img')) === null || _X$$3 === void 0 ? void 0 : _X$$3.src;
      if (!s) return;
      try {
        var _navigator$canShare, _navigator;
        const b = await (await fetch(s)).blob(),
          f = new File([b], 'recibo-turma-ass.jpg', {
            type: 'image/jpeg'
          });
        if ((_navigator$canShare = (_navigator = navigator).canShare) !== null && _navigator$canShare !== void 0 && _navigator$canShare.call(_navigator, {
          files: [f]
        })) return await navigator.share({
          files: [f]
        });
      } catch (e) {
        if (e.name === 'AbortError') return;
      }
      const a = document.createElement('a');
      a.href = s;
      a.download = 'recibo-turma-ass.jpg';
      document.body.append(a);
      a.click();
      a.remove();
    },
    ptpara(v, b) {
      var _document$querySelect;
      parado = !parado;
      b.textContent = parado ? 'Andar' : 'Parar';
      (_document$querySelect = document.querySelector('.passa')) === null || _document$querySelect === void 0 || _document$querySelect.classList.toggle('para', parado);
    },
    ptnovo: fPatr,
    async ptcima(v) {
      const l = [...P],
        i = +v;
      if (!i) return;
      [l[i - 1], l[i]] = [l[i], l[i - 1]];
      try {
        await poeP(l);
        X.manter();
      } catch {
        X.aviso(MAL);
      }
    },
    async pttira(v) {
      const a = [...P],
        p = a[+v];
      try {
        await poeP(a.filter((_, i) => i !== +v));
        X.manter();
        X.aviso(p.nome + ' saiu do Início.', 'Anular', async () => {
          try {
            await poeP(a);
            X.manter();
          } catch {}
        });
      } catch {
        X.aviso(MAL);
      }
    }
  };
  const F = {
    async pregista(e) {
      const n = X.$('#rgn').value.trim().replace(/\s+/g, ' '),
        er = t => {
          X.$('#rgerr').textContent = t;
          X.$('#rgn').focus();
        },
        l = registos(Loja.uid);
      if (!n) return er('Falta o nome do atleta.');
      if (l.some(a => a.nome.toLowerCase() === n.toLowerCase())) return er('Já tens um atleta com este nome. Junta outro apelido.');
      const b = X.$('.go', e);
      b.disabled = true;
      try {
        await Nuvem.registaAtleta('a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), {
          nome: n,
          nv: +X.$('#rgv').value,
          et: {},
          hist: [],
          obs: [],
          desde: new Date().toLocaleDateString('sv'),
          ano: null,
          local: '',
          conta: null
        });
        registado(n, 'registo');
      } catch {
        b.disabled = false;
        X.$('#rgerr').textContent = MAL;
      }
    },
    pdados: gDados,
    patr: gPatr,
    prec(e) {
      const [u, m] = e.dataset.v.split('|'),
        b = X.$('.go', e),
        x = linha(u, m);
      b.disabled = true;
      marca(u, grupo(u, x.recibo).filter(y => y.estado === 'enviado').map(y => y.mes), 'recusado', X.$('#prm').value.trim()).then(() => {
        X.fecha();
        X.manter();
        X.aviso('Devolvido.');
      }, () => {
        b.disabled = false;
        X.$('#prerr').textContent = MAL;
      });
    },
    paula(e) {
      const u = e.dataset.v,
        d = X.$('#pad').value;
      if (!/^20\d\d-\d\d-\d\d$/.test(d)) return X.aviso('Escolhe o dia da aula.');
      return faz(X.$('.btn', e), () => marca(u, ['aula-' + d], 'pago'), 'Aula marcada como paga.', () => ficha(u, 'a'));
    },
    paulam() {
      const d = X.$('#pad').value,
        t = new Date(d + 'T12:00'),
        n = (Date.now() - t) / 864e5;
      if (!/^20\d\d-\d\d-\d\d$/.test(d) || Math.abs(n) > 60) return X.$('#paerr').textContent = 'Escolhe um dia dos últimos ou próximos 60 dias.';
      const k = 'aula-' + d,
        x = linha(Loja.uid, k);
      if (x && x.estado !== 'recusado') return X.$('#paerr').textContent = 'Já enviaste essa aula.';
      if (!V.aulas.includes(k)) V.aulas.push(k);
      X.fecha();
      X.manter();
    },
    async pplano(e) {
      const u = e.dataset.v,
        v = nkz(X.$('#ppv').value),
        b = X.$('.go', e);
      if (isNaN(v)) return X.$('#pperr').textContent = 'Escreve o preço só com algarismos.';
      b.disabled = true;
      try {
        await Nuvem.poePlano(u, {
          plano: X.$('#ppl').value,
          valor: v || null
        });
        X.fecha();
        X.manter();
        X.aviso('Plano guardado.');
      } catch {
        b.disabled = false;
        X.$('#pperr').textContent = MAL;
      }
    }
  };
  return {
    A,
    compra(m) {
      V.pro = 1;
      V.sel = new Set([m]);
      X.vai('mensalidades');
    },
    vReg,
    tranca,
    fechadoV,
    registado,
    cadeado: CAD,
    est,
    async comeca() {
      if (!Loja.naNuvem) return;
      await Nuvem.vê().catch(() => {});
      if (cand() && taxa() && X.rota() === 'inicio' && !X.$('dialog[open]')) X.vai('registo');
    },
    vMens,
    vPatr,
    vMarca,
    faixa,
    patros,
    porVer,
    tem,
    nomeP,
    nota: () => eTr() && taxa() ? `<p class="sub">Cada atleta registado paga ${kz(taxa())} por ano. O perfil abre quando o pagamento for validado.</p>` : '',
    menu: lk => (cand() && taxa() ? lk('registo', 'certo', 'Os teus atletas') : '') + (tem() ? lk('mensalidades', 'certo', `${nomeP()}${porVer() ? ` (${porVer()} por confirmar)` : ''}`) : '') + (adm() ? lk('patrocinios', 'estrela', 'Patrocinadores') : ''),
    envia(f, e) {
      if (!Object.hasOwn(F, f)) return false;
      F[f](e);
      return true;
    },
    muda(t) {
      if (t.dataset.recibo) envia(t);else if (t.dataset.item) {
        V.sel || (V.sel = new Set());
        V.sel[t.checked ? 'add' : 'delete'](t.dataset.item);
        if (!t.checked) V.aulas = V.aulas.filter(a => a !== t.dataset.item);
        total();
      } else if (t.id === 'ptf' && t.files[0]) reduz(t.files[0], 320, 160, true).then(c => {
        N = c.toDataURL('image/jpeg', .86);
        X.$('#ptv').innerHTML = verL();
        X.$('#pterr').textContent = '';
      }, () => {
        X.$('#pterr').textContent = 'Essa imagem não abre. Escolhe outra.';
      });
    },
    liga(x) {
      X = x;
      try {
        P = JSON.parse(localStorage.getItem(CP) || '{}').l || [];
      } catch {}
      busca();
      addEventListener('online', busca);
    }
  };
})();