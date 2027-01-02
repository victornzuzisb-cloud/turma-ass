const Nuvem = (() => {
  const {
    url: B,
    chave: K
  } = self.TURMA_NUVEM || {
    url: 'https://iinsscolpjdujryppuje.supabase.co',
    chave: 'sb_publishable_RJQbGWQQXyjIkb8ie_2ZLw_sv2GVhzs'
  };
  const lê = (k, p) => {
      try {
        var _JSON$parse;
        return (_JSON$parse = JSON.parse(localStorage.getItem(k))) !== null && _JSON$parse !== void 0 ? _JSON$parse : p;
      } catch {
        return p;
      }
    },
    põe = (k, v) => {
      try {
        v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v));
        return true;
      } catch {
        return false;
      }
    };
  const TIPOS = ['atletas', 'aulas', 'plano'],
    vazio = () => ({
      membros: {},
      social: {},
      convites: {},
      partilha: {},
      envios: {},
      correcoes: {},
      mensalidades: [],
      clube: {},
      atletas: {},
      aulas: {},
      plano: {},
      locais: {},
      bloqueios: {}
    });
  let nomes = {},
    id = '',
    ses = null,
    eu = {
      aceite: false,
      admin: false,
      tipo: 'atleta'
    },
    T = vazio(),
    sinal = {},
    subs = [],
    fila = {},
    aut = {},
    fotos = {},
    relogio,
    vez = 0,
    naSaida = () => {},
    noProgresso = () => {},
    noAval = () => {},
    aRenovar = null;
  const kS = i => 'turma-ass-sessao-' + i,
    kC = i => 'turma-ass-nuvem-' + i,
    kF = i => 'turma-ass-fila-' + i,
    kP = i => 'turma-ass-sinc-' + i;
  async function pede(m, c, o = {}) {
    var _o$cab;
    const pode = /grant_type=password|\/auth\/v1\/user$/.test(c) || !c.startsWith('/auth/') && !o.cru && (m !== 'POST' || /\/sign\/|\/list\//.test(c) || /merge-duplicates/.test(((_o$cab = o.cab) === null || _o$cab === void 0 ? void 0 : _o$cab.Prefer) || ''));
    for (let n = 0;; n++) try {
      return await umPedido(m, c, o);
    } catch (x) {
      if (!pode || !x.rede || x.lento || n > 1 || !navigator.onLine) throw x;
      await new Promise(f => setTimeout(f, 600 * (n + 1)));
    }
  }
  async function umPedido(m, c, {
    corpo,
    sem,
    cab = {},
    tempo = 20000,
    cru
  } = {}) {
    const t = sem ? null : await passe(),
      ab = new AbortController(),
      r1 = setTimeout(() => ab.abort(), tempo);
    let r;
    try {
      r = await fetch(B + c, {
        method: m,
        signal: ab.signal,
        headers: {
          apikey: K,
          ...(t ? {
            Authorization: 'Bearer ' + t
          } : {}),
          ...(corpo !== undefined && !cru ? {
            'Content-Type': 'application/json'
          } : {}),
          ...cab
        },
        body: corpo === undefined ? undefined : cru ? corpo : JSON.stringify(corpo)
      });
    } catch {
      throw {
        code: 'unavailable',
        rede: true,
        lento: ab.signal.aborted
      };
    } finally {
      clearTimeout(r1);
    }
    const x = await r.text();
    let d = null;
    try {
      d = x ? JSON.parse(x) : null;
    } catch {}
    if (r.ok) return {
      d,
      r
    };
    const e = String((d === null || d === void 0 ? void 0 : d.error_code) || (d === null || d === void 0 ? void 0 : d.code) || (d === null || d === void 0 ? void 0 : d.error) || ''),
      s = +((d === null || d === void 0 ? void 0 : d.statusCode) || r.status);
    throw {
      code: s === 413 || /too.?large/i.test(e + (d === null || d === void 0 ? void 0 : d.message)) ? 'too_large' : s === 415 || /mime/i.test((d === null || d === void 0 ? void 0 : d.message) || '') ? 'unsupported_type' : r.status === 429 ? 'rate_limited' : r.status === 401 || s === 403 || e === '42501' ? 'not_granted' : r.status >= 500 ? 'unavailable' : 'falhou',
      estado: r.status,
      e,
      m: String((d === null || d === void 0 ? void 0 : d.msg) || (d === null || d === void 0 ? void 0 : d.message) || (d === null || d === void 0 ? void 0 : d.error_description) || '')
    };
  }
  function guardaS(d) {
    ses = {
      a: d.access_token,
      r: d.refresh_token,
      ate: Date.now() + (d.expires_in || 3600) * 1000
    };
    põe(kS(id), ses);
  }
  async function passe() {
    if (!ses) throw {
      code: 'not_granted'
    };
    if (ses.ate - Date.now() > 60000) return ses.a;
    const dono = id;
    aRenovar !== null && aRenovar !== void 0 ? aRenovar : aRenovar = pede('POST', '/auth/v1/token?grant_type=refresh_token', {
      sem: true,
      corpo: {
        refresh_token: ses.r
      }
    }).then(({
      d
    }) => {
      if (id === dono) guardaS(d);
    }, x => {
      if (!x.rede && [400, 401, 403].includes(x.estado) && id === dono) {
        ses = null;
        põe(kS(id), null);
        naSaida();
      }
      throw x;
    }).finally(() => aRenovar = null);
    await aRenovar;
    if (!ses || id !== dono) throw {
      code: 'not_granted'
    };
    return ses.a;
  }
  const correio = n => {
    if (n.includes('@')) return n.trim().toLowerCase();
    const s = n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '').slice(0, 60);
    return s ? s + '@turma-ass.invalid' : '';
  };
  const ERROS = {
    invalid_credentials: 'O email ou a palavra-passe não estão certos.',
    invalid_grant: 'O email ou a palavra-passe não estão certos.',
    email_not_confirmed: 'A criação de contas está parada. Avisa o administrador da turma.',
    user_already_exists: 'Já existe uma conta com este email. Toca em Entrar, em cima.',
    weak_password: 'Escolhe outra palavra-passe, com oito letras ou mais.',
    email_address_invalid: 'Este email não é aceite. Vê se está bem escrito.',
    signup_disabled: 'A criação de contas está fechada. Fala com o treinador.',
    over_email_send_rate_limit: 'A criação de contas está parada. Avisa o administrador da turma.',
    over_request_rate_limit: 'Muitas tentativas. Espera um minuto.'
  };
  ERROS.email_exists = ERROS.user_already_exists;
  ERROS.validation_failed = ERROS.email_address_invalid;
  ERROS.por_confirmar = ERROS.email_not_confirmed;
  const erroE = x => ERROS[x === null || x === void 0 ? void 0 : x.e] || (x !== null && x !== void 0 && x.rede ? 'Não há ligação à internet. Precisas dela para entrar.' : (x === null || x === void 0 ? void 0 : x.code) === 'rate_limited' ? ERROS.over_request_rate_limit : 'Não foi possível entrar agora. Tenta de novo.');
  const pessoa = d => {
    var _d$user$user_metadata, _d$user$user_metadata2, _d$user$user_metadata3;
    id = d.user.id;
    guardaS(d);
    return {
      id,
      nome: String(((_d$user$user_metadata = d.user.user_metadata) === null || _d$user$user_metadata === void 0 ? void 0 : _d$user$user_metadata.nome) || ((_d$user$user_metadata2 = d.user.user_metadata) === null || _d$user$user_metadata2 === void 0 ? void 0 : _d$user$user_metadata2.full_name) || ((_d$user$user_metadata3 = d.user.user_metadata) === null || _d$user$user_metadata3 === void 0 ? void 0 : _d$user$user_metadata3.name) || '').slice(0, 50),
      email: String(d.user.email || '')
    };
  };
  const isola = async f => {
    const a = [id, ses];
    try {
      return await f();
    } finally {
      [id, ses] = a;
    }
  };
  const entra = (nome, passe) => isola(async () => pessoa((await pede('POST', '/auth/v1/token?grant_type=password', {
    sem: true,
    corpo: {
      email: correio(nome),
      password: passe
    }
  })).d));
  const regista = ({
    nome,
    email,
    pais,
    telefone,
    provincia,
    clube,
    escalao,
    pede: sou,
    regras
  }, passe) => isola(async () => {
    email = correio(email);
    const o = {
      sem: true,
      corpo: {
        email,
        password: passe,
        data: {
          nome,
          pais,
          telefone,
          provincia,
          clube,
          escalao,
          pede: sou,
          ...(regras ? {
            regras: 'sim'
          } : {})
        }
      }
    };
    let d;
    for (let n = 0;; n++) try {
      ({
        d
      } = await pede('POST', '/auth/v1/signup', o));
      break;
    } catch (x) {
      if (n && x.e === 'user_already_exists') return pessoa((await pede('POST', '/auth/v1/token?grant_type=password', {
        sem: true,
        corpo: {
          email,
          password: passe
        }
      }).catch(() => {
        throw x;
      })).d);
      if (!x.rede || n > 1 || !navigator.onLine) throw x;
      await new Promise(f => setTimeout(f, 800 * (n + 1)));
    }
    if (d !== null && d !== void 0 && d.access_token) return pessoa(d);
    throw {
      e: d !== null && d !== void 0 && d.identities && !d.identities.length ? 'user_already_exists' : 'por_confirmar'
    };
  });
  const kG = 'turma-ass-google',
    kV = 'turma-ass-google-volta';
  let temG = lê(kG, false),
    temA = lê(kG + '-apple', false);
  const google = {
    get tem() {
      return temG;
    },
    get apple() {
      return temA;
    },
    get nome() {
      var _lê;
      return ((_lê = lê(kV, null)) === null || _lê === void 0 ? void 0 : _lê.p) === 'apple' ? 'a Apple' : 'o Google';
    },
    async ve() {
      const {
          d
        } = await pede('GET', '/auth/v1/settings', {
          sem: true
        }),
        anda = async p => {
          var _d$external;
          return !!(d !== null && d !== void 0 && (_d$external = d.external) !== null && _d$external !== void 0 && _d$external[p]) && (await fetch(B + '/auth/v1/authorize?provider=' + p + '&redirect_to=' + encodeURIComponent(location.origin + location.pathname), {
            redirect: 'manual'
          })).type === 'opaqueredirect';
        },
        [n, a] = await Promise.all([anda('google'), anda('apple')]),
        m = n !== temG || a !== temA;
      temG = n;
      temA = a;
      põe(kG, n);
      põe(kG + '-apple', a);
      return m;
    },
    async vai(p = 'google') {
      const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
        v = b64(crypto.getRandomValues(new Uint8Array(48))),
        c = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)));
      if (!põe(kV, {
        v,
        p,
        em: Date.now()
      })) throw {
        code: 'falhou'
      };
      location.href = B + '/auth/v1/authorize?' + new URLSearchParams({
        provider: p,
        redirect_to: self.TURMA_VERSAO ? 'ao.turma.ass://entrada' : location.origin + location.pathname,
        code_challenge: c,
        code_challenge_method: 's256',
        ...(p === 'google' ? {
          prompt: 'select_account'
        } : {})
      });
    },
    volta: code => isola(async () => {
      const g = lê(kV, null);
      põe(kV, null);
      if (!g || Date.now() - g.em > 9e5) throw {
        velho: true
      };
      return pessoa((await pede('POST', '/auth/v1/token?grant_type=pkce', {
        sem: true,
        corpo: {
          auth_code: code,
          code_verifier: g.v
        }
      })).d);
    })
  };
  const q = encodeURIComponent,
    rest = (m, c, o) => pede(m, '/rest/v1/' + c, o),
    soUm = (k, i) => Object.fromEntries(Object.entries(T[k]).filter(([u]) => u === i));
  let meuT = '';
  function põeT(t, l) {
    if (t === 'membros') {
      T.membros = Object.fromEntries(l.map(x => [x.id, x]));
      const m = T.membros[id];
      if (m) eu = {
        aceite: m.aceite,
        admin: m.admin && m.aceite,
        tipo: m.tipo,
        visto: true
      };
    } else if (t === 'social') l.forEach(x => T.social[x.id] = x.dados);else if (t === 'locais') {
      aut = {};
      T.locais = Object.fromEntries(l.map(x => (aut[x.id] = x.autor, [x.id, x.dados])));
    } else if (t === 'convites' || t === 'partilha') T['_' + t] = l;else if (t === 'envios') T.envios = Object.fromEntries(l.map(x => [x.atleta, x.dados]));else if (t === 'correcoes') {
      T.correcoes = {};
      l.forEach(x => T.correcoes[x.atleta] = {
        ...T.correcoes[x.atleta],
        ...x.dados
      });
    } else if (t === 'turma') T._turma = l;else if (t === 'denuncias') T._denuncias = l;else if (t === 'mensalidades' || t === 'planos') T[t] = l;else if (t === 'clube') T.clube = Object.fromEntries(l.map(x => [x.id, x.dados]));else if (t === 'bloqueios') T.bloqueios = Object.fromEntries(l.map(x => [x.alvo, nomes[x.alvo] || T.bloqueios[x.alvo] || '']));
    arruma();
  }
  function arruma() {
    const c = T._convites || [],
      p = T._partilha || [],
      tr = eu.tipo === 'treinador';
    {
      const m = p.find(x => x.atleta === id),
        l = c.filter(x => x.atleta === id).sort((a, b) => a.em < b.em ? 1 : -1),
        v = l.find(x => (m === null || m === void 0 ? void 0 : m.dados.aceite) && m.treinador === x.treinador && m.dados.conv === x.dados.q) || l[0];
      meuT = (v === null || v === void 0 ? void 0 : v.treinador) || '';
      T.convites = v ? {
        [id]: v.dados
      } : {};
      T.partilha = m ? {
        [id]: m.dados
      } : {};
    }
    if (tr) {
      for (const x of c) if (x.treinador === id) T.convites[x.atleta] = x.dados;
      for (const x of p) if (x.treinador === id) T.partilha[x.atleta] = x.dados;
    }
    for (const k of TIPOS) T[k] = Object.fromEntries((T._turma || []).filter(x => x.tipo === k && x.treinador === (tr ? id : meuT)).map(x => [x.id, x.dados]));
    for (const k in fila) {
      const [t, i] = k.split('/');
      if (fila[k]) T[t][i] = fila[k];else delete T[t][i];
    }
  }
  const TAB = {
    membros: 'id,aceite,admin,nome,tipo,pede,email,pais,telefone,provincia,clube,escalao,criado,regras',
    bloqueios: 'alvo,em',
    denuncias: '*',
    social: 'id,dados,em',
    convites: '*',
    partilha: '*',
    envios: '*',
    correcoes: '*',
    turma: '*',
    locais: '*',
    mensalidades: '*',
    planos: '*',
    clube: '*'
  };
  const conta = async t => {
    const c = t === 'membros' ? 'criado' : 'em',
      {
        d,
        r
      } = await rest('GET', `${t}?select=${t === 'membros' ? 'id,aceite,tipo,email,pais,telefone,provincia,clube,escalao,criado,regras' : c}&order=${c}.desc&limit=${t === 'membros' ? 500 : 1}`, {
        cab: {
          Prefer: 'count=exact'
        }
      });
    return JSON.stringify(d) + (r.headers.get('content-range') || '').split('/')[1];
  };
  async function tudo(t) {
    let l = [],
      n = 0;
    for (;;) {
      const {
        d
      } = await rest('GET', `${t}?select=${TAB[t]}${t === 'clube' ? '&id=eq.pagamento' : ''}&order=${t === 'membros' ? 'criado' : 'em'}.asc&limit=500&offset=${n}`, {
        tempo: 45000
      });
      l.push(...d);
      if (d.length < 500) return l;
      n += 500;
    }
  }
  const avisaS = ts => subs.forEach(s => ts.includes(s.t) && s.f());
  let aVer = null,
    projEm = 0,
    agEm = 0;
  async function avisos(v = vez) {
    var _a$, _l$;
    const {
      d
    } = await rest('POST', 'rpc/avisos_meus', {
      corpo: {}
    });
    if (v !== vez) return;
    const l = (Array.isArray(d) ? d : []).filter(a => a && Number.isInteger(a.id)),
      a = T.avisos,
      mx = (a === null || a === void 0 || (_a$ = a[0]) === null || _a$ === void 0 ? void 0 : _a$.id) || 0;
    if (!a || (((_l$ = l[0]) === null || _l$ === void 0 ? void 0 : _l$.id) || 0) !== mx || l.length !== a.length) {
      T.avisos = l;
      guardaC();
      avisaS(['avisos']);
      if (a) {
        const n = l.filter(x => x.id > mx);
        if (n.length) Avisos.chegou(n);
      }
    }
  }
  const avisosChave = async () => (await rest('POST', 'rpc/avisos_chave', {
    corpo: {}
  })).d;
  const avisosLarga = k => fetch(B + '/rest/v1/rpc/avisos_larga', {
    method: 'POST',
    headers: {
      apikey: K,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      chave: k
    }),
    keepalive: true
  }).catch(() => {});
  async function agenda(v = vez) {
    const {
      d
    } = await rest('POST', 'rpc/agenda', {
      corpo: {}
    });
    if (v !== vez) return;
    agEm = Date.now();
    const l = Array.isArray(d) ? d : [];
    if (JSON.stringify(l) !== JSON.stringify(T.agenda || [])) {
      T.agenda = l;
      guardaC();
      avisaS(['agenda']);
    }
  }
  async function clubes(v = vez) {
    const {
      d
    } = await rest('POST', 'rpc/clubes', {
      corpo: {}
    });
    if (v !== vez || !Array.isArray(d)) return;
    if (JSON.stringify(d) !== JSON.stringify(T.clubes || [])) {
      T.clubes = d;
      guardaC();
      avisaS(['estado']);
    }
  }
  async function guardaClube(nome, ficha) {
    await rest('POST', 'rpc/guarda_clube', {
      corpo: {
        nome,
        ficha
      }
    });
    if (T.membros[id]) T.membros[id].clube = nome;
    await clubes().catch(() => {});
    guardaC();
  }
  async function participa(t, a, vai) {
    await rest('POST', 'rpc/participar', {
      corpo: {
        treinador: t,
        aula: a,
        vai
      }
    });
    await agenda().catch(() => {});
  }
  function vê(força) {
    if (!id || !ses) return Promise.resolve();
    const v = vez;
    return aVer !== null && aVer !== void 0 ? aVer : aVer = (async _T$membros$id => {
      await escoa().catch(() => {});
      let mal = null;
      const antes = eu.aceite + eu.tipo,
        lista = async l => (await Promise.all(l.map(t => lêT(t, força, v).then(m => m && t, x => {
          mal = x;
        })))).filter(Boolean);
      let muda = await lista(['membros']);
      if (v !== vez) return;
      if (eu.aceite) muda = [...muda, ...(await lista(Object.keys(TAB).filter(t => t !== 'membros' && (t !== 'denuncias' || eu.admin))))];else if (((_T$membros$id = T.membros[id]) === null || _T$membros$id === void 0 ? void 0 : _T$membros$id.pede) === 'treinador') muda = [...muda, ...(await lista(['turma', 'mensalidades', 'clube']))];
      if (v !== vez) return;
      if (muda.length) {
        await assinaFotos();
        if (v !== vez) return;
        guardaC();
        avisaS([...muda, ...(muda.some(t => ['convites', 'partilha'].includes(t)) ? ['convites', 'partilha', 'turma'] : [])]);
      }
      if (eu.aceite) {
        var _T$convites$id;
        const pa = T.partilha[id];
        if (!meuT || !(pa !== null && pa !== void 0 && pa.aceite) || pa.conv !== ((_T$convites$id = T.convites[id]) === null || _T$convites$id === void 0 ? void 0 : _T$convites$id.q)) {
          if (T.aval !== null) {
            T.aval = null;
            guardaC();
            noAval();
          }
        } else try {
          var _T$aval;
          const {
            d
          } = await rest('POST', 'rpc/avaliacao', {
            corpo: (_T$aval = T.aval) !== null && _T$aval !== void 0 && _T$aval.et ? {
              desde: T.aval.em
            } : {}
          });
          if (v !== vez) return;
          if (!(d !== null && d !== void 0 && d.em)) {
            if (T.aval !== null) {
              T.aval = null;
              guardaC();
              noAval();
            }
          } else if (d.et) {
            T.aval = d;
            guardaC();
            noAval();
          }
        } catch {}
      }
      if (eu.aceite) await avisos(v).catch(() => {});
      if (eu.aceite && (força || Date.now() - agEm > 6e4 || muda.includes('turma'))) await agenda(v).catch(() => {});
      if (eu.aceite && (força || Date.now() - projEm > 6e5 || muda.some(t => ['convites', 'partilha'].includes(t)))) {
        try {
          const {
            d: e
          } = await rest('POST', 'rpc/equipa', {
            corpo: {}
          });
          if (v !== vez) return;
          if (Array.isArray(e) && e.join() !== (T.equipa || []).join()) {
            T.equipa = e;
            guardaC();
            avisaS(['estado']);
          }
        } catch {}
        await clubes(v).catch(() => {});
        try {
          const {
            d
          } = await rest('POST', 'rpc/projeto', {
            corpo: {}
          });
          if (v !== vez) return;
          projEm = Date.now();
          const p = typeof d === 'string' ? d : '';
          if (p !== (T.projeto || '')) {
            T.projeto = p;
            guardaC();
            avisaS(['estado']);
          }
        } catch {}
      }
      if (antes !== eu.aceite + eu.tipo || força || eu.admin && muda.includes('membros') || ['mensalidades', 'planos', 'clube'].some(t => muda.includes(t))) avisaS(['estado']);
      if (mal) throw mal;
    })().finally(() => aVer = null);
  }
  async function lêT(t, força, v) {
    const s = await conta(t);
    if (!força && sinal[t] === s) return false;
    let l;
    if (t === 'social' && !força && sinal.social && sinal.social.split(']')[1] === s.split(']')[1]) {
      var _JSON$parse$;
      const em = (_JSON$parse$ = JSON.parse(sinal.social.split(']')[0] + ']')[0]) === null || _JSON$parse$ === void 0 ? void 0 : _JSON$parse$.em;
      l = (await rest('GET', `social?select=${TAB.social}&em=gt.${q(em)}`)).d;
    } else {
      l = await tudo(t);
      if (t === 'social' && v === vez) T.social = {};
    }
    if (v !== vez) return false;
    sinal[t] = s;
    põeT(t, l);
    return true;
  }
  const guardaC = () => {
    põe(kC(id), {
      eu,
      T,
      aut
    }) || põe(kC(id), {
      eu,
      T: {
        ...vazio(),
        _turma: T._turma,
        _convites: T._convites,
        _partilha: T._partilha
      },
      aut
    });
  };
  const manda = (k, d) => {
    const [t, i] = k.split('/'),
      f = `turma?treinador=eq.${id}&tipo=eq.${t}&id=eq.${q(i)}`;
    return d ? rest('POST', 'turma', {
      corpo: {
        treinador: id,
        tipo: t,
        id: i,
        dados: d
      },
      cab: {
        Prefer: 'resolution=merge-duplicates,return=minimal'
      }
    }) : rest('DELETE', f);
  };
  let aEscoar = null;
  const escoa = () => aEscoar !== null && aEscoar !== void 0 ? aEscoar : aEscoar = (async () => {
    let k;
    while ((k = Object.keys(fila)[0]) !== undefined) {
      const d = fila[k];
      try {
        await manda(k, d);
      } catch (x) {
        if (x.rede || x.code === 'unavailable' || x.code === 'rate_limited') throw x;
        if (x.code === 'not_granted' && !eu.aceite) return;
      }
      if (fila[k] === d) {
        delete fila[k];
        põe(kF(id), fila);
      }
    }
  })().finally(() => aEscoar = null);
  const chaveT = (c, i) => c === 'convites' ? eu.tipo === 'treinador' ? `atleta=eq.${i}&treinador=eq.${id}` : `atleta=eq.${i}&treinador=eq.${meuT || id}` : c === 'correcoes' ? `atleta=eq.${i}&treinador=eq.${id}` : c === 'social' ? `id=eq.${i}` : c === 'locais' ? `id=eq.${q(i)}` : `atleta=eq.${i}`;
  const linha = (c, i, d) => ({
    dados: d,
    ...(c === 'convites' || c === 'correcoes' ? {
      atleta: i,
      treinador: id
    } : c === 'partilha' ? {
      atleta: i,
      treinador: meuT
    } : c === 'envios' ? {
      atleta: i
    } : {
      id: i
    })
  });
  const cópia = o => o === undefined ? undefined : JSON.parse(JSON.stringify(o)),
    sn = (i, d) => ({
      id: i,
      exists: d != null,
      data: () => d !== null && d !== void 0 ? d : undefined,
      metadata: {
        fromCache: false
      }
    });
  function doc(k) {
    const [c, i] = k.split('/');
    return {
      async get() {
        var _d$;
        if (TIPOS.includes(c)) return sn(i, cópia(T[c][i]));
        const {
          d
        } = await rest('GET', `${c}?select=dados&${chaveT(c, i)}&limit=1`);
        return sn(i, (_d$ = d[0]) === null || _d$ === void 0 ? void 0 : _d$.dados);
      },
      async set(d) {
        d = cópia(d);
        if (TIPOS.includes(c)) {
          T._turma = [...(T._turma || []).filter(x => !(x.tipo === c && x.id === i && x.treinador === id)), {
            treinador: id,
            tipo: c,
            id: i,
            dados: d
          }];
          return naFila(k, d);
        }
        const f = chaveT(c, i),
          {
            d: r
          } = await rest('PATCH', `${c}?${f}`, {
            corpo: c === 'partilha' ? {
              dados: d,
              treinador: meuT
            } : {
              dados: d
            },
            cab: {
              Prefer: 'return=representation'
            }
          });
        if (!(r !== null && r !== void 0 && r.length)) await rest('POST', c, {
          corpo: {
            ...linha(c, i, d),
            ...(c === 'locais' ? {
              autor: id
            } : {})
          },
          cab: {
            Prefer: 'resolution=merge-duplicates,return=minimal'
          }
        });
        if (c === 'locais') {
          var _aut, _aut$i;
          (_aut$i = (_aut = aut)[i]) !== null && _aut$i !== void 0 ? _aut$i : _aut[i] = id;
          T.locais[i] = d;
        } else if (c === 'social') {
          T.social[i] = d;
          await assinaFotos().catch(() => {});
        } else if (c === 'convites' || c === 'partilha') {
          const l = linha(c, i, d);
          T['_' + c] = [...(T['_' + c] || []).filter(x => !(x.atleta === i && (c === 'partilha' || x.treinador === id))), l];
          arruma();
        } else T[c][i] = d;
        guardaC();
      },
      async delete() {
        if (TIPOS.includes(c)) {
          T._turma = (T._turma || []).filter(x => !(x.tipo === c && x.id === i && x.treinador === id));
          return naFila(k, null);
        }
        await rest('DELETE', `${c}?${chaveT(c, i)}`);
        if (c === 'convites' || c === 'partilha') {
          T['_' + c] = (T['_' + c] || []).filter(x => !(x.atleta === i && (c === 'partilha' || x.treinador === id)));
          arruma();
        } else delete T[c][i];
        guardaC();
      },
      onSnapshot(f) {
        const t = TIPOS.includes(c) ? 'turma' : c;
        const s = {
          t,
          f: () => f(sn(i, cópia(T[c][i])))
        };
        subs.push(s);
        s.f();
      }
    };
  }
  async function naFila(k, d) {
    fila[k] = d;
    arruma();
    if (!põe(kF(id), fila)) {
      delete fila[k];
      throw {
        name: 'QuotaExceededError'
      };
    }
    guardaC();
    escoa().catch(() => {});
  }
  const collection = c => ({
    onSnapshot(f) {
      const t = TIPOS.includes(c) ? 'turma' : c;
      const s = {
        t,
        f: () => f({
          docs: Object.entries(T[c]).map(([i, d]) => sn(i, cópia(d)))
        })
      };
      subs.push(s);
      s.f();
    }
  });
  const CAMINHO = /^[0-9a-f-]{36}\/(turma|privado|retrato|pagamento)\/[\w.-]+$/,
    EXT = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
      'video/mp4': 'mp4',
      'video/webm': 'webm',
      'video/quicktime': 'mov'
    },
    assin = {};
  const ficheiros = {
    async upload(b, {
      type,
      privado
    } = {}) {
      const t = (type || b.type || '').split(';')[0],
        x = EXT[t];
      if (!x) throw {
        code: 'unsupported_type'
      };
      const p = `${id}/${privado ? 'privado' : 'turma'}/${Date.now().toString(36)}${crypto.getRandomValues(new Uint32Array(2)).join('')}.${x}`;
      await pede('POST', '/storage/v1/object/turma/' + p, {
        corpo: b,
        cru: true,
        tempo: 600000,
        cab: {
          'Content-Type': t,
          'cache-control': 'max-age=31536000'
        }
      });
      return {
        id: p
      };
    },
    async delete(p) {
      if (CAMINHO.test(p)) await pede('DELETE', '/storage/v1/object/turma', {
        corpo: {
          prefixes: [p]
        }
      });
    }
  };
  const HORA = 3600e3,
    inteiro = u => B + '/storage/v1' + u;
  async function url(p) {
    if (!CAMINHO.test(p)) return '';
    const a = assin[p];
    if (a && a.ate > Date.now()) return a.u;
    const {
      d
    } = await pede('POST', '/storage/v1/object/sign/turma/' + p, {
      corpo: {
        expiresIn: 4 * 3600
      }
    });
    assin[p] = {
      u: inteiro(d.signedURL),
      ate: Date.now() + 3 * HORA
    };
    return assin[p].u;
  }
  async function assinaFotos() {
    const l = [...new Set(Object.values(T.social).map(d => typeof (d === null || d === void 0 ? void 0 : d.foto) === 'string' && d.foto.startsWith('sb/') ? d.foto.slice(3) : '').filter(p => {
      var _assin$p;
      return CAMINHO.test(p) && !(((_assin$p = assin[p]) === null || _assin$p === void 0 ? void 0 : _assin$p.ate) > Date.now() + HORA / 2);
    }))];
    for (let i = 0; i < l.length; i += 100) try {
      const {
        d
      } = await pede('POST', '/storage/v1/object/sign/turma', {
        corpo: {
          expiresIn: 4 * 3600,
          paths: l.slice(i, i + 100)
        }
      });
      d.forEach(x => {
        if (x.signedURL) assin[x.path] = {
          u: inteiro(x.signedURL),
          ate: Date.now() + 3 * HORA
        };
      });
    } catch {}
  }
  const foto = f => {
    var _assin$f$slice;
    return ((_assin$f$slice = assin[f.slice(3)]) === null || _assin$f$slice === void 0 ? void 0 : _assin$f$slice.u) || '';
  };
  let tp,
    U = () => null;
  const limpoU = u => {
    const {
      treino,
      ...o
    } = u;
    return o;
  };
  function progresso() {
    if (!id) return;
    const s = lê(kP(id), {});
    if (!s.sujo) {
      s.sujo = 1;
      põe(kP(id), s);
    }
    clearTimeout(tp);
    tp = setTimeout(() => sincroniza().catch(() => {}), 1500);
  }
  function junta(a, b) {
    const r = {
        ...b,
        ...a
      },
      t = (x, y, k) => [...new Map([...(y || []), ...(x || [])].map(e => [k(e), e])).values()];
    r.ap = {
      ...b.ap,
      ...a.ap
    };
    r.notas = {
      ...b.notas,
      ...Object.fromEntries(Object.entries(a.notas || {}).filter(([, v]) => v))
    };
    r.et = {
      ...b.et
    };
    for (const k in a.et || {}) r.et[k] = Math.max(a.et[k], r.et[k] || 0);
    r.medalhas = {
      ...a.medalhas,
      ...b.medalhas
    };
    r.fav = [...new Set([...(a.fav || []), ...(b.fav || [])])];
    r.dias = [...new Set([...(b.dias || []), ...(a.dias || [])])].sort();
    r.treinos = t(a.treinos, b.treinos, e => e.q).sort((x, y) => x.q < y.q ? 1 : -1).slice(0, 200);
    r.clipes = t(a.clipes, b.clipes, e => e.id).sort((x, y) => y.id - x.id);
    r.nome = a.nome || b.nome || '';
    return r;
  }
  let aSinc = null,
    outra = false;
  function sincroniza() {
    if (aSinc) {
      outra = true;
      return aSinc;
    }
    const v = vez,
      i = id;
    return aSinc = (async () => {
      const {
        d
      } = await rest('GET', `progresso?select=em,dados&id=eq.${i}`);
      if (v !== vez) return;
      const s = lê(kP(i), {}),
        r = d[0];
      let m = limpoU(U());
      if (r && r.em !== s.em) {
        m = s.sujo || !s.em ? junta(m, r.dados) : r.dados;
        noProgresso(m);
        if (!s.sujo && s.em) {
          põe(kP(i), {
            em: r.em
          });
          return;
        }
      } else if (!s.sujo && r) return;
      const env = JSON.stringify(m),
        {
          d: g
        } = await rest('POST', 'progresso?select=em', {
          corpo: {
            id: i,
            dados: m
          },
          cab: {
            Prefer: 'resolution=merge-duplicates,return=representation'
          }
        });
      if (v !== vez) return;
      põe(kP(i), JSON.stringify(limpoU(U())) === env ? {
        em: g[0].em
      } : {
        em: g[0].em,
        sujo: 1
      });
    })().finally(() => {
      aSinc = null;
      if (outra) {
        outra = false;
        progresso();
      }
    });
  }
  function abre(i) {
    para();
    id = i;
    ses = lê(kS(i), null);
    const c = lê(kC(i), null);
    eu = {
      aceite: false,
      admin: false,
      tipo: 'atleta',
      ...(c === null || c === void 0 ? void 0 : c.eu)
    };
    T = {
      ...vazio(),
      ...(c === null || c === void 0 ? void 0 : c.T)
    };
    aut = (c === null || c === void 0 ? void 0 : c.aut) || {};
    nomes = lê(kB(), {});
    fila = lê(kF(i), {});
    sinal = {};
    if (T._turma || T._convites) arruma();
    return !!ses;
  }
  const passa = () => {
    if (document.hidden || !id) return;
    vê().catch(() => {});
    if (lê(kP(id), {}).sujo) sincroniza().catch(() => {});
  };
  const arranca = () => {
    clearInterval(relogio);
    relogio = setInterval(passa, 45000);
    assinaFotos().then(() => avisaS(['social'])).catch(() => {});
    sincroniza().catch(() => {});
    return vê(true);
  };
  function para() {
    vez++;
    projEm = 0;
    clearInterval(relogio);
    clearTimeout(tp);
    id = '';
    ses = null;
    subs = [];
    aVer = aSinc = aEscoar = aRenovar = null;
    outra = false;
    T = vazio();
    fila = {};
    fotos = {};
  }
  addEventListener('online', passa);
  document.addEventListener('visibilitychange', passa);
  async function sai(i) {
    Avisos.larga(i);
    const s = lê(kS(i), null);
    põe(kS(i), null);
    if (s) fetch(B + '/auth/v1/logout?scope=local', {
      method: 'POST',
      headers: {
        apikey: K,
        Authorization: 'Bearer ' + s.a
      }
    }).catch(() => {});
    if (i === id) para();
    põe(kC(i), null);
  }
  async function apagaTudo() {
    const i = id;
    for (const p of ['turma', 'privado', 'retrato', 'pagamento']) for (;;) {
      const {
        d
      } = await pede('POST', '/storage/v1/object/list/turma', {
        corpo: {
          prefix: `${i}/${p}`,
          limit: 100
        }
      });
      const l = d.filter(x => x.id).map(x => `${i}/${p}/${x.name}`);
      if (!l.length) break;
      await pede('DELETE', '/storage/v1/object/turma', {
        corpo: {
          prefixes: l
        }
      });
    }
    await rest('POST', 'rpc/apaga_conta', {
      corpo: {}
    });
    para();
    for (const k of [kS, kC, kF, kP]) põe(k(i), null);
    põe('turma-ass-bloq-' + i, null);
  }
  const lugarR = i => i + '/retrato/foto.jpg';
  async function retrato(b) {
    const p = lugarR(id);
    await pede('DELETE', '/storage/v1/object/turma', {
      corpo: {
        prefixes: [p]
      }
    });
    delete assin[p];
    await pede('POST', '/storage/v1/object/turma/' + p, {
      corpo: b,
      cru: true,
      tempo: 120000,
      cab: {
        'Content-Type': 'image/jpeg'
      }
    });
    return 'sb/' + p;
  }
  async function poeClube(i, dados) {
    await rest('POST', 'clube', {
      corpo: {
        id: i,
        dados
      },
      cab: {
        Prefer: 'resolution=merge-duplicates,return=minimal'
      }
    });
    if (i === 'pagamento') {
      T.clube = {
        ...T.clube,
        [i]: dados
      };
      guardaC();
    }
  }
  const juntaM = l => {
    const em = new Date().toISOString(),
      k = new Set(l.map(x => x.atleta + x.mes));
    T.mensalidades = (T.mensalidades || []).filter(x => !k.has(x.atleta + x.mes)).concat(l.map(x => ({
      ...x,
      em
    })));
    guardaC();
  };
  async function mens(l) {
    await rest('POST', 'mensalidades', {
      corpo: l,
      cab: {
        Prefer: 'resolution=merge-duplicates,return=minimal'
      }
    });
    juntaM(l);
  }
  async function mensTira(atleta, it) {
    for (const m of it) await rest('DELETE', `mensalidades?atleta=eq.${atleta}&mes=eq.${m}`);
    T.mensalidades = (T.mensalidades || []).filter(x => x.atleta !== atleta || !it.includes(x.mes));
    guardaC();
  }
  async function poePlano(atleta, p) {
    await rest('POST', 'planos', {
      corpo: {
        atleta,
        ...p
      },
      cab: {
        Prefer: 'resolution=merge-duplicates,return=minimal'
      }
    });
    T.planos = (T.planos || []).filter(x => x.atleta !== atleta).concat({
      atleta,
      ...p
    });
    guardaC();
  }
  const meus = () => (T._turma || []).filter(x => x.tipo === 'atletas' && x.treinador === id);
  async function registaAtleta(i, dados) {
    await rest('POST', 'turma', {
      corpo: {
        treinador: id,
        tipo: 'atletas',
        id: i,
        dados
      },
      cab: {
        Prefer: 'return=minimal'
      }
    });
    T._turma = [...(T._turma || []), {
      treinador: id,
      tipo: 'atletas',
      id: i,
      dados,
      em: new Date().toISOString()
    }];
    guardaC();
  }
  async function tiraAtleta(i) {
    await rest('DELETE', `turma?treinador=eq.${id}&tipo=eq.atletas&id=eq.${i}`);
    T._turma = (T._turma || []).filter(x => x.id !== i || x.treinador !== id || x.tipo !== 'atletas');
    guardaC();
  }
  async function buscaRegistados() {
    if (!eu.admin) return false;
    const v = vez,
      {
        d
      } = await rest('POST', 'rpc/registados', {
        corpo: {}
      }),
      l = Array.isArray(d) ? d : [];
    if (v !== vez || JSON.stringify(l) === JSON.stringify(T.registados || [])) return false;
    T.registados = l;
    guardaC();
    return true;
  }
  async function enviaRecibo(it, b) {
    const meses = it.map(x => x.mes),
      velhos = new Set((T.mensalidades || []).filter(x => x.atleta === id && meses.includes(x.mes) && x.recibo).map(x => x.recibo)),
      p = `${id}/pagamento/${Date.now().toString(36)}${crypto.getRandomValues(new Uint32Array(1))[0].toString(36)}.jpg`;
    await pede('POST', '/storage/v1/object/turma/' + p, {
      corpo: b,
      cru: true,
      tempo: 180000,
      cab: {
        'Content-Type': 'image/jpeg'
      }
    });
    try {
      await rest('POST', 'rpc/envia_recibos', {
        corpo: {
          itens: meses,
          recibo: p
        }
      });
    } catch (x) {
      pede('DELETE', '/storage/v1/object/turma', {
        corpo: {
          prefixes: [p]
        }
      }).catch(() => {});
      throw x;
    }
    juntaM(it.map(x => ({
      atleta: id,
      mes: x.mes,
      estado: 'enviado',
      valor: x.valor,
      recibo: p,
      motivo: ''
    })));
    const fora = [...velhos].filter(r => !T.mensalidades.some(x => x.recibo === r));
    if (fora.length) pede('DELETE', '/storage/v1/object/turma', {
      corpo: {
        prefixes: fora
      }
    }).catch(() => {});
  }
  async function publico(i, em) {
    const {
      d
    } = await pede('GET', `/rest/v1/clube?id=eq.${i}&select=em`, {
      sem: true
    });
    if (!d[0]) return em ? null : undefined;
    if (d[0].em === em) return;
    return (await pede('GET', `/rest/v1/clube?id=eq.${i}&select=em,dados`, {
      sem: true
    })).d[0];
  }
  async function completa({
    nome,
    pede: sou,
    pais,
    telefone,
    provincia,
    clube,
    escalao
  }) {
    await rest('POST', 'rpc/completa_conta', {
      corpo: {
        nome,
        pede: sou,
        pais,
        telefone,
        provincia,
        clube,
        escalao
      }
    });
    const m = T.membros[id];
    if (m) Object.assign(m, {
      nome,
      pede: sou,
      pais,
      telefone,
      provincia,
      clube,
      escalao,
      regras: new Date().toISOString()
    });
    guardaC();
    await vê().catch(() => {});
  }
  async function meusDados({
    email,
    pais,
    telefone,
    provincia,
    clube,
    escalao
  }, passe) {
    var _r$d;
    const m = T.membros[id],
      r = await rest('POST', 'rpc/meus_dados', {
        corpo: {
          pais,
          telefone,
          provincia,
          clube,
          escalao,
          correio: email || '',
          passe: passe || ''
        }
      }),
      e = (_r$d = r === null || r === void 0 ? void 0 : r.d) !== null && _r$d !== void 0 ? _r$d : r;
    if (e === 'passe' || e === 'email') throw {
      e
    };
    if (m) Object.assign(m, {
      email: email || m.email,
      pais,
      telefone,
      provincia,
      clube,
      escalao
    });
    guardaC();
  }
  const kB = () => 'turma-ass-bloq-' + id;
  async function aceitaRegras() {
    await rest('POST', 'rpc/aceita_regras', {
      corpo: {}
    });
    const m = T.membros[id];
    if (m) m.regras = new Date().toISOString();
    guardaC();
    avisaS(['estado']);
  }
  async function bloqueia(u, nome) {
    await rest('POST', 'bloqueios', {
      corpo: {
        alvo: u
      },
      cab: {
        Prefer: 'return=minimal'
      }
    }).catch(x => {
      if (x.estado !== 409) throw x;
    });
    nomes[u] = nome;
    põe(kB(), nomes);
    T.bloqueios[u] = nome;
    if (!eu.admin) delete T.social[u];
    delete sinal.social;
    guardaC();
    avisaS(['social']);
    vê().catch(() => {});
  }
  async function desbloqueia(u) {
    await rest('DELETE', 'bloqueios?alvo=eq.' + u);
    delete T.bloqueios[u];
    delete nomes[u];
    põe(kB(), nomes);
    delete sinal.social;
    guardaC();
    await (aVer === null || aVer === void 0 ? void 0 : aVer.catch(() => {}));
    delete sinal.social;
    await vê().catch(() => {});
    avisaS(['social']);
  }
  const denuncia = (alvo, tipo, ref, motivo, nota) => rest('POST', 'rpc/denuncia', {
    corpo: {
      alvo,
      tipo,
      ref,
      motivo,
      nota
    }
  });
  async function trata(i) {
    const {
      d
    } = await rest('PATCH', 'denuncias?id=eq.' + i, {
      corpo: {
        tratada: true
      },
      cab: {
        Prefer: 'return=representation'
      }
    });
    if (!(d !== null && d !== void 0 && d.length)) throw {
      code: 'not_granted'
    };
    const l = (T._denuncias || []).find(x => x.id === i);
    if (l) l.tratada = true;
    guardaC();
  }
  async function mudaPasse(antiga, nova) {
    try {
      var _T$membros$id2;
      await pede('POST', '/auth/v1/token?grant_type=password', {
        sem: true,
        corpo: {
          email: (_T$membros$id2 = T.membros[id]) === null || _T$membros$id2 === void 0 ? void 0 : _T$membros$id2.email,
          password: antiga
        }
      });
    } catch (x) {
      throw x !== null && x !== void 0 && x.rede || (x === null || x === void 0 ? void 0 : x.code) === 'unavailable' || (x === null || x === void 0 ? void 0 : x.code) === 'rate_limited' ? x : {
        e: 'passe'
      };
    }
    await pede('PUT', '/auth/v1/user', {
      corpo: {
        password: nova
      }
    });
  }
  async function muda(u, m) {
    const {
      d
    } = await rest('PATCH', 'membros?id=eq.' + u, {
      corpo: m,
      cab: {
        Prefer: 'return=representation'
      }
    });
    if (!(d !== null && d !== void 0 && d.length)) throw {
      code: 'not_granted'
    };
    if (T.membros[u]) Object.assign(T.membros[u], m);
    guardaC();
  }
  return {
    get avisos() {
      return T.avisos || [];
    },
    avisosChave,
    avisosLarga,
    servidor: {
      url: B,
      chave: K
    },
    get aceite() {
      return eu.aceite;
    },
    quandoAvisos: f => subs.push({
      t: 'avisos',
      f
    }),
    get clubes() {
      return T.clubes || [];
    },
    guardaClube,
    get agenda() {
      return T.agenda || [];
    },
    vêAgenda: agenda,
    participa,
    quandoAgenda: f => subs.push({
      t: 'agenda',
      f
    }),
    manda: i => (T.equipa || []).includes(i),
    get aval() {
      return T.aval;
    },
    quandoAval: f => noAval = f,
    get projeto() {
      return T.projeto || '';
    },
    entra,
    regista,
    google,
    completa,
    poeClube,
    mens,
    mensTira,
    poePlano,
    registaAtleta,
    tiraAtleta,
    get meusAtletas() {
      return meus().map(x => {
        var _x$dados;
        return {
          id: x.id,
          nome: String(((_x$dados = x.dados) === null || _x$dados === void 0 ? void 0 : _x$dados.nome) || '')
        };
      });
    },
    buscaRegistados,
    get planos() {
      return T.planos || [];
    },
    get registados() {
      return T.registados || [];
    },
    enviaRecibo,
    publico,
    clube: i => {
      var _T$clube;
      return (_T$clube = T.clube) === null || _T$clube === void 0 ? void 0 : _T$clube[i];
    },
    get mensalidades() {
      return T.mensalidades || [];
    },
    erroE,
    abre,
    arranca,
    para,
    sai,
    apagaTudo,
    muda,
    retrato,
    lugarR,
    mudaPasse,
    meusDados,
    aceitaRegras,
    bloqueia,
    desbloqueia,
    denuncia,
    trata,
    vê,
    url,
    foto,
    progresso,
    junta,
    sincroniza,
    db: {
      doc,
      collection
    },
    ficheiros,
    solta() {
      subs = [];
    },
    mudou: f => subs.push({
      t: 'estado',
      f
    }),
    quandoSai: f => naSaida = f,
    quandoProgresso: (u, f) => {
      U = u;
      noProgresso = f;
    },
    get eu() {
      return eu;
    },
    get id() {
      return id;
    },
    get bloqueados() {
      return T.bloqueios || {};
    },
    get denuncias() {
      return T._denuncias || [];
    },
    get ligada() {
      return !!ses;
    },
    temSessao: i => !!lê(kS(i), null),
    get membros() {
      return Object.values(T.membros);
    },
    get porEnviar() {
      return Object.keys(fila).length;
    },
    autor: i => aut[i]
  };
})();