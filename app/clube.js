const Clube = (() => {
  let X,
    V = {
      mes: ''
    },
    N = null,
    P = [];
  const CP = 'turma-patrocinios';
  const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const agora = () => {
      const d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    },
    soma = (m, n) => {
      const [a, b] = m.split('-').map(Number),
        d = new Date(a, b - 1 + n, 1);
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    },
    nomeM = (m, ano) => MESES[+m.slice(5) - 1] + (ano || m.slice(0, 4) !== agora().slice(0, 4) ? ' de ' + m.slice(0, 4) : '');
  const kz = n => X.num(Math.round(+n || 0)) + ' Kz',
    na = () => Loja.naNuvem && Loja.modo === 'nuvem',
    adm = () => na() && Loja.admin;
  const dados = () => {
      const d = na() && Nuvem.clube('pagamento');
      return d && +d.valor > 0 ? d : null;
    },
    linhas = () => na() ? Nuvem.mensalidades : [],
    linha = (u, m) => linhas().find(x => x.atleta === u && x.mes === m);
  const atletas = () => Nuvem.membros.filter(m => m.aceite && m.tipo === 'atleta').sort((a, b) => a.nome.localeCompare(b.nome)),
    porVer = () => adm() ? linhas().filter(x => x.estado === 'enviado').length : 0;
  const eu = () => Nuvem.membros.find(m => m.id === Loja.uid),
    souA = () => na() && !Loja.admin && !Loja.dono;
  function meses() {
    var _eu, _dados;
    const a = agora(),
      e = String(((_eu = eu()) === null || _eu === void 0 ? void 0 : _eu.criado) || '').slice(0, 7) || a,
      d = ((_dados = dados()) === null || _dados === void 0 ? void 0 : _dados.desde) || a;
    let m = e > d ? e : d;
    if (m > a) m = a;
    if (m < soma(a, -11)) m = soma(a, -11);
    const l = [];
    for (; m <= soma(a, 1); m = soma(m, 1)) l.push(m);
    linhas().forEach(x => {
      if (x.atleta === Loja.uid && !l.includes(x.mes)) l.push(x.mes);
    });
    return l.sort().reverse();
  }
  const ET = {
      pago: ['Pago', 'p'],
      isento: ['Isento', 'p'],
      enviado: ['Por confirmar', 'e'],
      recusado: ['Não confirmado', 'r']
    },
    tag = (x, m) => {
      const [t, c] = ET[x === null || x === void 0 ? void 0 : x.estado] || [m > agora() ? 'Podes adiantar' : 'Por pagar', m > agora() ? '' : 'r'];
      return `<span class="est ${c}">${t}</span>`;
    };
  const copia = (t, v, n) => v ? `<div class="pg"><span><small>${t}</small><b>${X.esc(v)}</b></span><button class="btn" data-act="pcopia" data-v="${X.esc(n || v)}">Copiar</button></div>` : '';
  const comoPagar = d => {
    var _d$express, _d$iban;
    return `<div class="cx" style="margin-top:14px"><p class="grande" style="font-size:34px">${kz(d.valor)}</p><p class="sub">Por mês${d.dia ? `, até ao dia ${d.dia}` : ''}.</p>${copia('Multicaixa Express', d.express, (_d$express = d.express) === null || _d$express === void 0 ? void 0 : _d$express.replace(/\D/g, ''))}${copia('IBAN', (_d$iban = d.iban) === null || _d$iban === void 0 ? void 0 : _d$iban.replace(/(.{4})(?=.)/g, '$1 '), d.iban)}${d.titular ? `<p class="sub" style="margin-top:10px">Em nome de ${X.esc(d.titular)}.</p>` : ''}</div>`;
  };
  function minhas() {
    const d = dados();
    return d ? `${comoPagar(d)}<p class="sub" style="margin-top:12px">Paga na tua app do banco e envia aqui uma captura de ecrã do comprovativo. Se tens menos de 18 anos, pede a quem é responsável por ti.</p>
 <section class="sec"><h2>Os teus meses</h2><ul class="mss">${meses().map(m => {
      const x = linha(Loja.uid, m),
        q = !x || x.estado === 'recusado' || x.estado === 'enviado';
      return `<li><div><b>${nomeM(m)}</b>${tag(x, m)}</div>${(x === null || x === void 0 ? void 0 : x.estado) === 'recusado' ? `<p class="sub">${X.esc(x.motivo || 'O comprovativo não deu para confirmar. Envia outro.')}</p>` : ''}${q ? `<label class="btn ${(x === null || x === void 0 ? void 0 : x.estado) === 'enviado' || m > agora() ? '' : 'go'}">${(x === null || x === void 0 ? void 0 : x.estado) === 'enviado' ? 'Trocar comprovativo' : 'Enviar comprovativo'}<input type="file" accept="image/*" class="so-leitor" data-recibo="${m}" aria-label="Comprovativo de ${nomeM(m)}"></label>` : ''}</li>`;
    }).join('')}</ul></section>` : '<p class="sub" style="margin-top:10px">O treinador ainda não pôs aqui os dados para pagar.</p>';
  }
  function gestao() {
    const d = dados(),
      m = V.mes || (V.mes = agora()),
      l = atletas(),
      c = l.filter(a => {
        var _linha;
        return ['pago', 'isento'].includes((_linha = linha(a.id, m)) === null || _linha === void 0 ? void 0 : _linha.estado);
      }).length,
      total = linhas().filter(x => x.mes === m && x.estado === 'pago').reduce((a, x) => a + x.valor, 0),
      outros = [...new Set(linhas().filter(x => x.estado === 'enviado' && x.mes !== m).map(x => x.mes))].sort();
    return d ? `<div class="acoes" style="margin-top:12px"><button class="btn" data-act="pdados">Mudar valor e dados</button></div>
 <div class="mes"><button class="ico" data-act="pmes" data-v="-1" aria-label="Mês anterior">${X.ic('volta')}</button><h2>${nomeM(m, 1)}</h2><button class="ico vira" data-act="pmes" data-v="1" aria-label="Mês seguinte"${m > agora() ? ' disabled' : ''}>${X.ic('volta')}</button></div>
 <p class="sub" style="text-align:center">${l.length ? `${c} de ${l.length} em dia. Recebido: ${kz(total)}.` : ''}</p>${outros.length ? `<p class="nota-l">Há comprovativos por confirmar em ${outros.map(o => `<button class="liga" data-act="pmesx" data-v="${o}">${nomeM(o)}</button>`).join(', ')}.</p>` : ''}
 ${l.length ? `<ul class="mss">${l.map(a => {
      const x = linha(a.id, m),
        k = a.id + '|' + m,
        b = (t, e, g) => `<button class="btn ${g ? 'go' : ''}" data-act="pmarca" data-v="${k}|${e}">${t}</button>`;
      return `<li><div><b>${X.esc(a.nome || 'Sem nome')}</b>${tag(x, m)}</div><div class="acoes">${x !== null && x !== void 0 && x.recibo ? `<button class="btn" data-act="pver" data-v="${k}">Ver comprovativo</button>` : ''}${(x === null || x === void 0 ? void 0 : x.estado) === 'enviado' ? b('Confirmar', 'pago', 1) + `<button class="btn" data-act="prec" data-v="${k}">Não está certo</button>` : ['pago', 'isento'].includes(x === null || x === void 0 ? void 0 : x.estado) ? b('Anular', 'nada') : b('Já pagou', 'pago') + b('Isentar', 'isento')}</div></li>`;
    }).join('')}</ul>` : '<p class="sub" style="margin-top:12px">Ainda não há atletas aceites na turma. Aparecem aqui quando criarem conta e os aceitares.</p>'}` : '<p class="sub" style="margin-top:8px">Diz quanto custa e para onde se paga. Só quem aceitaste na turma vê estes dados.</p><button class="btn go" style="margin-top:14px" data-act="pdados">Pôr o valor e os dados</button>';
  }
  const vMens = () => X.cab('Mensalidades') + `<div style="padding-top:20px"><h1 tabindex="-1">Mensalidades</h1></div>${Loja.admin ? gestao() : souA() ? minhas() : '<p class="sub" style="margin-top:10px">Só para os atletas da turma.</p>'}`;
  function faixa() {
    const n = porVer();
    if (n) return `<a class="nota-l espera" href="#mensalidades">${n === 1 ? 'Um comprovativo' : n + ' comprovativos'} por confirmar</a>`;
    if (!souA() || !dados() || !eu()) return '';
    const m = agora(),
      x = linha(Loja.uid, m);
    if (x && x.estado !== 'recusado') return '';
    return `<a class="nota-l espera" href="#mensalidades">${x ? `O comprovativo de ${nomeM(m)} não deu para confirmar` : `Mensalidade de ${nomeM(m)} por pagar${dados().dia ? `, até ao dia ${dados().dia}` : ''}`}</a>`;
  }
  const iban = v => {
    const s = v.replace(/[\s.-]/g, '').toUpperCase();
    if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(s) || s.startsWith('AO') && s.length !== 25) return '';
    let r = 0;
    for (const c of (s.slice(4) + s.slice(0, 4)).replace(/[A-Z]/g, c => c.charCodeAt(0) - 55)) r = (r * 10 + +c) % 97;
    return r === 1 ? s : '';
  };
  function fDados() {
    const d = Nuvem.clube('pagamento') || {};
    X.folha(X.topoF('Valor e dados para pagar') + `<form class="form" data-form="pdados" novalidate style="margin-top:12px"><div><label for="pvalor">Valor por mês, em kwanzas</label><input id="pvalor" inputmode="numeric" maxlength="12" autocomplete="off" value="${d.valor || ''}"></div><div><label for="pdia">Pagar até ao dia (opcional)</label><input id="pdia" inputmode="numeric" maxlength="2" autocomplete="off" value="${d.dia || ''}"></div><div><label for="pexp">Número do Multicaixa Express</label><input id="pexp" type="tel" inputmode="tel" maxlength="20" autocomplete="off" value="${X.esc(d.express || '')}"></div><div><label for="piban">IBAN</label><input id="piban" maxlength="45" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${X.esc(d.iban || '')}"></div><div><label for="ptit">Nome do dono da conta</label><input id="ptit" maxlength="60" autocomplete="off" value="${X.esc(d.titular || '')}"></div><p class="sub">Basta o Multicaixa Express ou o IBAN. Não ponhas aqui códigos nem palavras-passe do banco.</p><p class="err" id="perr" role="alert"></p><button class="btn go">Guardar</button></form>`);
  }
  async function gDados(f) {
    const g = i => X.$('#' + i).value.trim(),
      e = (t, i) => {
        X.$('#perr').textContent = t;
        X.$(i).focus();
      },
      valor = +g('pvalor').replace(/[\s.]/g, '').replace(/,\d*$/, ''),
      dia = g('pdia'),
      ex = g('pexp').replace(/\D/g, '').replace(/^(00)?244(?=\d{9}$)/, ''),
      ib = g('piban');
    if (!Number.isInteger(valor) || valor < 1 || valor > 1e8) return e('Escreve o valor só com algarismos, por exemplo 15000.', '#pvalor');
    if (dia && !(+dia >= 1 && +dia <= 31)) return e('O dia é um número de 1 a 31.', '#pdia');
    if (ex && !/^9\d{8}$/.test(ex)) return e('O número do Multicaixa Express tem 9 algarismos e começa por 9.', '#pexp');
    if (ib && !iban(ib)) return e('Este IBAN não está certo. Vê se falta ou se trocaste algum número.', '#piban');
    if (!ex && !ib) return e('Falta o Multicaixa Express ou o IBAN.', '#pexp');
    const b = X.$('.go', f);
    b.disabled = true;
    try {
      const a = Nuvem.clube('pagamento') || {};
      await Nuvem.poeClube('pagamento', {
        valor,
        dia: +dia || 0,
        express: ex.replace(/(\d{3})(?=\d)/g, '$1 '),
        iban: iban(ib),
        titular: g('ptit'),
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
  async function envia(t) {
    const f = t.files[0],
      m = t.dataset.recibo;
    if (!f) return;
    const l = t.closest('label');
    l.classList.add('espera-b');
    t.disabled = true;
    X.aviso('A enviar o comprovativo');
    try {
      const c = await reduz(f, 1600, 2200),
        b = await new Promise((ok, er) => c.toBlob(b => b ? ok(b) : er({}), 'image/jpeg', .82));
      await Nuvem.enviaRecibo(m, b);
      X.manter();
      X.aviso('Comprovativo enviado. Falta o treinador confirmar.');
    } catch (x) {
      l.classList.remove('espera-b');
      t.disabled = false;
      t.value = '';
      X.aviso((x === null || x === void 0 ? void 0 : x.code) === 'imagem' ? 'Esse ficheiro não é uma imagem. Envia uma captura de ecrã.' : 'Não foi enviado. Vê a ligação à internet e tenta de novo.');
    }
  }
  const marca = async (u, m, estado, motivo = '') => {
    const a = linha(u, m);
    if (estado === 'nada') await Nuvem.mens(u, m, null);else await Nuvem.mens(u, m, {
      estado,
      valor: estado === 'pago' ? (a === null || a === void 0 ? void 0 : a.estado) === 'enviado' && a.valor || dados().valor : 0,
      recibo: (a === null || a === void 0 ? void 0 : a.recibo) || '',
      motivo
    });
  };
  const bom = p => p && typeof p.nome === 'string' && /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(p.logo || ''),
    lista = () => P.filter(bom);
  const logo = p => `<img src="${p.logo}" width="160" height="80" alt="${X.esc(p.nome)}" title="${X.esc(p.nome)}">`;
  const patros = () => lista().length ? `<section class="sec"><h2>Patrocinadores</h2><div class="patr">${lista().map(p => X.eLink(p.link || '') ? `<a href="${X.esc(p.link)}" target="_blank" rel="noopener sponsored">${logo(p)}</a>` : `<span>${logo(p)}</span>`).join('')}</div></section>` : '';
  const vPatr = () => X.cab('Patrocinadores') + `<div style="padding-top:20px"><h1 tabindex="-1">Patrocinadores</h1><p class="sub">Aparecem no Início, para toda a gente que abre a app.</p></div><button class="btn go" style="margin-top:14px" data-act="ptnovo"${P.length >= 12 ? ' disabled' : ''}>Juntar patrocinador</button>${P.length ? `<ul class="mss patl">${P.map((p, i) => `<li><span class="plogo">${bom(p) ? logo(p) : ''}</span><b>${X.esc(p.nome)}</b><button class="ico" data-act="ptcima" data-v="${i}" aria-label="Subir ${X.esc(p.nome)}"${i ? '' : ' disabled'}>${X.ic('cima')}</button><button class="ico" data-act="pttira" data-v="${i}" aria-label="Tirar ${X.esc(p.nome)}">${X.ic('x')}</button></li>`).join('')}</ul>` : '<p class="sub" style="margin-top:12px">Ainda não há nenhum.</p>'}`;
  function fPatr() {
    N = null;
    X.folha(X.topoF('Juntar patrocinador') + '<form class="form" data-form="patr" novalidate style="margin-top:12px"><div><label for="ptn">Nome da marca ou loja</label><input id="ptn" maxlength="40" autocomplete="off"></div><div><label for="ptl">Página ou Instagram (opcional)</label><input id="ptl" type="url" inputmode="url" maxlength="300" autocomplete="off" autocapitalize="none" placeholder="https://"></div><div><span class="rot">Logótipo</span><div id="ptv"></div><label class="btn" style="margin-top:8px">Escolher imagem<input type="file" id="ptf" accept="image/*" class="so-leitor"></label></div><p class="sub">Junta só marcas que te deram autorização.</p><p class="err" id="pterr" role="alert"></p><button class="btn go">Juntar</button></form>');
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
    const n = X.$('#ptn').value.trim();
    let k = X.$('#ptl').value.trim();
    const e = (t, i) => {
      X.$('#pterr').textContent = t;
      X.$(i).focus();
    };
    if (!n) return e('Falta o nome.', '#ptn');
    if (k && !/^https?:/i.test(k)) k = 'https://' + k;
    if (k && (!X.eLink(k) || !/\.\w{2,}/.test(k))) return e('O endereço não está certo.', '#ptl');
    if (!N) return e('Falta o logótipo.', '#ptf');
    const b = X.$('.go', f);
    b.disabled = true;
    try {
      await poeP([...P, {
        nome: n,
        link: k,
        logo: N
      }]);
      X.fecha();
      X.manter();
      X.aviso('Patrocinador no Início.');
    } catch {
      b.disabled = false;
      X.$('#pterr').textContent = 'Não ficou guardado. Vê a ligação à internet e tenta de novo.';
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
  const A = {
    pdados: fDados,
    pmes(v) {
      V.mes = soma(V.mes || agora(), +v);
      X.manter();
    },
    pmesx(v) {
      V.mes = v;
      X.manter();
    },
    async pcopia(v) {
      try {
        await navigator.clipboard.writeText(v);
        X.aviso('Copiado.');
      } catch {
        X.aviso('O telefone não deixou copiar.');
      }
    },
    async pmarca(v, b) {
      const [u, m, e] = v.split('|');
      b.disabled = true;
      try {
        await marca(u, m, e);
        X.manter();
        X.aviso(e === 'pago' ? 'Marcado como pago.' : e === 'isento' ? 'Este mês não paga.' : 'Anulado.');
      } catch {
        b.disabled = false;
        X.aviso('Não ficou guardado. Vê a ligação à internet.');
      }
    },
    async pver(v) {
      var _atletas$find;
      const [u, m] = v.split('|'),
        x = linha(u, m),
        n = ((_atletas$find = atletas().find(a => a.id === u)) === null || _atletas$find === void 0 ? void 0 : _atletas$find.nome) || '';
      X.folha(X.topoF('Comprovativo') + `<p class="sub" style="margin-top:6px">${X.esc(n)}, ${nomeM(m, 1)}, ${kz(x.valor)}</p><div id="prv" class="prv"><p class="sub">A abrir</p></div>${x.estado === 'enviado' ? `<div class="acoes"><button class="btn go" data-act="pconf" data-v="${v}">Confirmar</button><button class="btn" data-act="prec" data-v="${v}">Não está certo</button></div>` : ''}`);
      try {
        const s = await Nuvem.url(x.recibo),
          i = new Image();
        i.alt = 'Comprovativo de ' + n;
        i.onload = () => {
          var _X$$;
          return (_X$$ = X.$('#prv')) === null || _X$$ === void 0 ? void 0 : _X$$.replaceChildren(i);
        };
        i.onerror = () => {
          const p = X.$('#prv');
          if (p) p.textContent = 'Não foi possível abrir a imagem.';
        };
        if (!s) throw 0;
        i.src = s;
      } catch {
        const p = X.$('#prv');
        if (p) p.textContent = 'Não foi possível abrir a imagem. Vê a ligação à internet.';
      }
    },
    async pconf(v, b) {
      const [u, m] = v.split('|');
      b.disabled = true;
      try {
        await marca(u, m, 'pago');
        X.fecha();
        X.manter();
        X.aviso('Marcado como pago.');
      } catch {
        b.disabled = false;
        X.aviso('Não ficou guardado. Vê a ligação à internet.');
      }
    },
    prec(v) {
      X.folha(X.topoF('Não está certo') + `<form class="form" data-form="prec" data-v="${X.esc(v)}" novalidate style="margin-top:12px"><div><label for="prm">O que falta? O atleta vê este texto.</label><textarea id="prm" rows="3" maxlength="200" placeholder="Por exemplo: o valor não é o certo."></textarea></div><p class="err" id="prerr" role="alert"></p><button class="btn go">Devolver ao atleta</button></form>`);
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
        X.aviso('Não ficou guardado. Vê a ligação à internet.');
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
        X.aviso('Não ficou guardado. Vê a ligação à internet.');
      }
    }
  };
  return {
    A,
    vMens,
    vPatr,
    faixa,
    patros,
    porVer,
    menu: lk => adm() ? lk('mensalidades', 'certo', `Mensalidades${porVer() ? ` (${porVer()} por confirmar)` : ''}`) + lk('patrocinios', 'estrela', 'Patrocinadores') : souA() && dados() ? lk('mensalidades', 'certo', 'Mensalidades') : '',
    envia(f, e) {
      if (f === 'pdados') gDados(e);else if (f === 'patr') gPatr(e);else if (f === 'prec') {
        const [u, m] = e.dataset.v.split('|'),
          b = X.$('.go', e);
        b.disabled = true;
        marca(u, m, 'recusado', X.$('#prm').value.trim()).then(() => {
          X.fecha();
          X.manter();
          X.aviso('Devolvido ao atleta.');
        }, () => {
          b.disabled = false;
          X.$('#prerr').textContent = 'Não ficou guardado. Vê a ligação à internet.';
        });
      } else return false;
      return true;
    },
    muda(t) {
      if (t.dataset.recibo) envia(t);else if (t.id === 'ptf' && t.files[0]) reduz(t.files[0], 320, 160, true).then(c => {
        N = c.toDataURL('image/jpeg', .86);
        X.$('#ptv').innerHTML = `<span class="plogo"><img src="${N}" width="160" height="80" alt="O logótipo escolhido"></span>`;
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