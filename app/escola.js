const Escola = (() => {
  let X,
    F = {
      logo: null,
      tira: false
    };
  const TIPOS = ['Clube', 'Escola', 'Projeto'],
    t = (v, n) => String(v !== null && v !== void 0 ? v : '').trim().slice(0, n),
    id = () => Loja.uid,
    nuvem = () => Loja.naNuvem && Loja.modo === 'nuvem',
    chave = s => X.norm(String(s || '').trim());
  const logoOk = s => typeof s === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s) ? s : '',
    site = s => {
      try {
        const u = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s);
        return u.protocol === 'https:' && u.hostname.includes('.') ? u.href : '';
      } catch {
        return '';
      }
    },
    insta = s => /^[A-Za-z0-9._]{1,30}$/.test(s) ? s : '';
  const limpa = (d = {}) => ({
    tipo: TIPOS.includes(d.tipo) ? d.tipo : 'Clube',
    logo: logoOk(d.logo),
    sobre: t(d.sobre, 600),
    cidade: t(d.cidade, 60),
    local: t(d.local, 120),
    hora: t(d.hora, 160),
    desde: /^(19|20)\d\d$/.test(d.desde) ? String(d.desde) : '',
    tel: t(d.tel, 24),
    email: t(d.email, 80),
    insta: insta(t(d.insta, 30)),
    site: t(d.site, 120)
  });
  const lista = () => nuvem() ? Nuvem.clubes.map(c => ({
    ...limpa(c.dados),
    id: c.id,
    nome: t(c.nome, 60),
    de: t(c.de, 60),
    meu: !!c.meu
  })).filter(c => c.nome) : [];
  const sede = () => {
    var _X$eueu, _X$conta;
    return nuvem() ? ((_X$eueu = X.eueu()) === null || _X$eueu === void 0 ? void 0 : _X$eueu.clube) || '' : ((_X$conta = X.conta()) === null || _X$conta === void 0 ? void 0 : _X$conta.clube) || '';
  };
  function meu() {
    const n = sede();
    if (Loja.dono) return nuvem() ? lista().find(c => c.id === id()) || {
      ...limpa(),
      id: id(),
      nome: n,
      de: X.U.nome
    } : {
      ...limpa(X.U.clubeF),
      id: id(),
      nome: n,
      de: X.U.nome
    };
    const l = lista();
    return n ? l.find(c => c.meu && chave(c.nome) === chave(n)) || l.find(c => chave(c.nome) === chave(n)) || {
      ...limpa(),
      id: '',
      nome: n,
      de: ''
    } : l.find(c => c.meu) || {
      ...limpa(),
      id: '',
      nome: '',
      de: ''
    };
  }
  const emblema = (c, k = '') => c.logo ? `<img class="emb ${k}" src="${c.logo}" alt="">` : `<span class="emb ${k}" aria-hidden="true">${X.esc((c.nome.match(/[\p{L}\p{N}]/u) || ['?'])[0].toUpperCase())}</span>`;
  function cartao() {
    if (!X.U.nome) return '';
    const c = meu();
    return c.nome ? `<a class="cx ecl" href="#meu-clube">${emblema(c)}<span><small>${c.tipo === 'Clube' ? 'O teu clube' : c.tipo === 'Escola' ? 'A tua escola' : 'O teu projeto'}</small><b>${X.esc(c.nome)}</b><span class="sub">Ver tudo sobre ${c.tipo === 'Escola' ? 'a escola' : c.tipo === 'Projeto' ? 'o projeto' : 'o clube'}</span></span>${X.ic('seta')}</a>` : `<button class="cx ecl" data-act="${Loja.dono ? 'eclube' : 'nome'}"><span class="emb" aria-hidden="true">${X.ic('mais')}</span><span><b>Juntar o clube ou escola</b><span class="sub">Ainda não escreveste nenhum.</span></span>${X.ic('seta')}</button>`;
  }
  const linha = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '',
    e = s => X.esc(s);
  function vista(q) {
    const todos = lista(),
      c = q ? todos.find(x => x.id === q) : meu(),
      dono = !!c && Loja.dono && c.id === id(),
      cab = X.cab('Clube ou escola');
    if (!c) return cab + '<div style="padding-top:20px"><h1 tabindex="-1">Clube ou escola</h1><p class="sub" style="margin-top:8px">Esta página já não existe.</p></div>';
    if (!c.nome) return cab + `<div style="padding-top:20px"><h1 tabindex="-1">Clube ou escola</h1></div><section class="cx" style="margin-top:12px"><h2>Ainda não tens clube ou escola</h2><p style="margin:6px 0 14px">${Loja.dono ? 'Põe o nome, o emblema, o local de treino e os contactos. A turma vê tudo aqui.' : 'Escreve o nome no teu perfil. Se um treinador da turma tiver a página desse clube, ela aparece aqui.'}</p><button class="btn go" data-act="${dono ? 'eclube' : 'nome'}">${dono ? 'Criar a página' : 'Escrever o nome'}</button></section>${outros(todos, c)}`;
    const s = site(c.site),
      tel = c.tel.replace(/[^\d+]/g, ''),
      onde = [['Desde', e(c.desde)], ['Cidade', e(c.cidade)], ['Treinos em', e(c.local)], ['Horário', e(c.hora)], ['Treina com', c.de && e(c.de)]].map(x => linha(...x)).join(''),
      ct = [linha('Telefone', tel && `<a href="tel:${e(tel)}">${e(c.tel)}</a>`), linha('Email', c.email && `<a href="mailto:${e(c.email)}">${e(c.email)}</a>`), linha('Instagram', c.insta && `<a href="https://www.instagram.com/${e(c.insta)}/" target="_blank" rel="noopener">@${e(c.insta)}</a>`), linha('Site', s && `<a href="${e(s)}" target="_blank" rel="noopener">${e(new URL(s).hostname.replace(/^www\./, ''))}</a>`)].join(''),
      au = c.id ? Treinador.agendaL().filter(a => !a.treinador || a.treinador === c.id).slice(0, 3) : [],
      na = Loja.dono && dono ? Object.keys(Loja.atletas).length : 0;
    return cab + `<div class="ecab">${emblema(c, 'g')}<div><h1 tabindex="-1">${e(c.nome)}</h1><p class="sub">${[c.tipo, c.cidade].filter(Boolean).map(e).join(', ')}</p></div></div>${dono ? `<div class="acoes" style="margin:0 0 4px"><button class="btn go" data-act="eclube">Editar</button><a class="btn" href="#t-turma">${na} atleta${na === 1 ? '' : 's'}</a></div>` : ''}
 ${!c.id ? '<p class="cx" style="margin-top:12px">Nenhum treinador da turma tem ainda a página deste clube. Quando tiver, aparece aqui o local de treino, o horário e os contactos.</p>' : ''}
 ${c.sobre ? `<section class="cx ebl"><h2>Sobre</h2><p class="ptxt">${e(c.sobre)}</p></section>` : dono ? '<section class="cx ebl"><h2>Sobre</h2><p class="sub">Conta a história do clube e a quem dás aulas. Toca em Editar.</p></section>' : ''}
 ${onde ? `<section class="cx ebl"><h2>Treinos</h2><dl class="mct">${onde}</dl></section>` : ''}${ct ? `<section class="cx ebl"><h2>Contactos</h2><dl class="mct">${ct}</dl></section>` : ''}
 ${c.id ? `<section class="sec"><div class="entre"><h2>Próximas aulas e cursos</h2>${nuvem() ? '<a class="link" href="#aulas">Ver todos</a>' : ''}</div>${au.length ? Treinador.cartoes(au) : '<p class="sub">Ainda não há nada marcado.</p>'}</section>` : ''}${outros(todos, c)}`;
  }
  const outros = (l, c) => {
    const o = l.filter(x => x.id !== c.id).sort((a, b) => b.meu - a.meu || a.nome.localeCompare(b.nome));
    return o.length ? `<section class="sec"><h2>Outros clubes e escolas</h2><div class="cx elst">${o.map(x => `<a href="#k-${e(x.id)}">${emblema(x)}<span><b>${e(x.nome)}</b><small>${x.meu ? 'O clube do teu treinador' : [x.tipo, x.cidade].filter(Boolean).map(e).join(', ')}</small></span>${X.ic('seta')}</a>`).join('')}</div></section>` : '';
  };
  const campo = (i, n, v, a = '') => `<div><label for="${i}">${n}</label><input id="${i}" value="${e(v)}" ${a}></div>`;
  function editar() {
    const c = meu();
    F = {
      logo: null,
      tira: false
    };
    X.folha(X.topoF('Clube ou escola') + `<form class="form" data-form="eclube" novalidate style="margin-top:12px"><div class="pfe"><span id="elv">${emblema(c, 'g')}</span><div><label class="btn" for="elogo">${c.logo ? 'Mudar emblema' : 'Pôr emblema'}</label><button type="button" class="btn" data-act="elogot"${c.logo ? '' : ' hidden'}>Remover emblema</button></div></div><input type="file" id="elogo" accept="image/*" class="so-leitor">
 ${campo('en', 'Nome', c.nome, 'maxlength="60" autocomplete="organization"')}<div><label for="et">É um</label><select id="et">${TIPOS.map(x => `<option${x === c.tipo ? ' selected' : ''}>${x}</option>`).join('')}</select></div><div><label for="es">Sobre</label><textarea id="es" rows="4" maxlength="600" placeholder="Quando começou, a quem dá aulas, que provas treina">${e(c.sobre)}</textarea></div>
 <div class="lado2">${campo('ec', 'Cidade', c.cidade, 'maxlength="60"')}${campo('ed', 'Desde o ano', c.desde, 'inputmode="numeric" maxlength="4" placeholder="2019"')}</div>${campo('el', 'Local de treino', c.local, 'maxlength="120"')}${campo('eh', 'Horário', c.hora, 'maxlength="160" placeholder="Terça e quinta, 17:30"')}
 ${campo('ep', 'Telefone', c.tel, 'type="tel" maxlength="24"')}${campo('ee', 'Email', c.email, 'type="email" maxlength="80" autocapitalize="none"')}${campo('ei', 'Instagram', c.insta, 'maxlength="120" autocapitalize="none" spellcheck="false"')}${campo('ew', 'Site', c.site, 'type="url" maxlength="120" autocapitalize="none"')}
 <p class="sub">${nuvem() ? 'Toda a turma vê esta página, com os contactos que puseres aqui.' : 'Por agora esta página fica só neste telefone.'}</p><p class="err" id="eerr" role="alert"></p><button class="btn go">Guardar</button></form>`);
  }
  async function guarda(f) {
    const g = i => X.$('#' + i).value.trim(),
      er = (m, i) => {
        X.$('#eerr').textContent = m;
        if (i) X.$('#' + i).focus();
      },
      n = g('en').replace(/\s+/g, ' '),
      c = meu(),
      ig = g('ei').replace(/^.*instagram\.com\//i, '').replace(/^@/, '').replace(/[/?].*$/, ''),
      b = X.$('.go', f);
    if (!n) return er('Falta o nome.', 'en');
    if (g('ed') && !(/^(19|20)\d\d$/.test(g('ed')) && +g('ed') <= new Date().getFullYear())) return er('Escreve o ano com quatro números.', 'ed');
    if (g('ep') && !/^\+?[\d ]{6,20}$/.test(g('ep'))) return er('O telefone só leva números.', 'ep');
    if (g('ee') && !/^\S+@\S+\.\S+$/.test(g('ee'))) return er('O email não está completo.', 'ee');
    if (ig && !insta(ig)) return er('Escreve só o nome do Instagram.', 'ei');
    if (g('ew') && !site(g('ew'))) return er('O endereço do site não está certo.', 'ew');
    const d = limpa({
      tipo: g('et'),
      logo: F.tira ? '' : F.logo || c.logo,
      sobre: g('es'),
      cidade: g('ec'),
      local: g('el'),
      hora: g('eh'),
      desde: g('ed'),
      tel: g('ep'),
      email: g('ee'),
      insta: ig,
      site: g('ew')
    });
    b.disabled = true;
    X.$('#eerr').textContent = '';
    try {
      await poe(n, d);
      X.fecha();
      X.manter();
      X.aviso('Página guardada.');
    } catch {
      b.disabled = false;
      er('Não ficou guardada. Vê a ligação à internet e tenta de novo.');
    }
  }
  async function poe(n, d = null) {
    if (nuvem()) await Nuvem.guardaClube(n, d);else {
      const c = X.conta();
      if (c) {
        c.clube = n;
        X.guardaCT();
      }
      if (d) {
        X.U.clubeF = d;
        X.guarda();
      }
    }
  }
  document.addEventListener('change', async ev => {
    if (ev.target.id !== 'elogo') return;
    const f = ev.target.files[0];
    ev.target.value = '';
    if (!f) return;
    try {
      const u = URL.createObjectURL(f),
        i = new Image();
      i.src = u;
      try {
        await i.decode();
      } finally {
        URL.revokeObjectURL(u);
      }
      const c = document.createElement('canvas'),
        x = c.getContext('2d'),
        k = Math.min(200 / i.naturalWidth, 200 / i.naturalHeight);
      c.width = c.height = 200;
      x.fillStyle = '#fff';
      x.fillRect(0, 0, 200, 200);
      x.drawImage(i, 100 - i.naturalWidth * k / 2, 100 - i.naturalHeight * k / 2, i.naturalWidth * k, i.naturalHeight * k);
      let s = c.toDataURL('image/jpeg', .82);
      if (s.length > 28000) s = c.toDataURL('image/jpeg', .6);
      F = {
        logo: s,
        tira: false
      };
      const v = X.$('#elv');
      if (v) {
        v.innerHTML = `<img class="emb g" src="${s}" alt="">`;
        X.$('[data-act=elogot]').hidden = false;
      }
    } catch {
      const er = X.$('#eerr');
      if (er) er.textContent = 'Essa imagem não abre. Escolhe uma fotografia ou um PNG.';
    }
  });
  return {
    liga(x) {
      X = x;
    },
    cartao,
    vista,
    sede,
    poe,
    nomes: () => [...new Set(lista().map(c => c.nome))],
    de: u => lista().find(c => c.id === u),
    envia(f, el) {
      if (f !== 'eclube') return false;
      guarda(el);
      return true;
    },
    A: {
      eclube: editar,
      elogot(v, b) {
        F = {
          logo: null,
          tira: true
        };
        X.$('#elv').innerHTML = emblema({
          nome: X.$('#en').value || '?'
        }, 'g');
        b.hidden = true;
      }
    }
  };
})();