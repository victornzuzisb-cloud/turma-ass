const Aval = (() => {
  let X,
    S = {
      f: null,
      p: '',
      per: '',
      cr: null,
      at: ''
    },
    rel;
  const N5 = ['Insuficiente', 'Fraco', 'Suficiente', 'Bom', 'Excelente'],
    TIPO = {
      treino: 'Treino',
      simulacao: 'Simulação',
      prova: 'Prova'
    };
  const FAIXA = [[90, 'Elite'], [80, 'Pronto para competir'], [65, 'Aprovado'], [50, 'Em progresso'], [0, 'Não aprovado']],
    faixa = n => FAIXA.find(f => n >= f[0])[1];
  const CRIT = {
    base: [['pos', 'Posição de base', 10, ['Pernas esticadas e corpo para trás.', 'Dobra os joelhos, mas levanta-se ao fim de poucos metros.', 'Joelhos dobrados quase sempre. O tronco ainda balança.', 'Joelhos, anca e ombros alinhados do princípio ao fim.', 'Mantém a posição em velocidade, a virar e a travar.']], ['equ', 'Equilíbrio num pé', 10, ['Não levanta o pé do chão.', 'Levanta o pé, mas pousa-o logo.', 'Desliza num pé, com os braços a compensar.', 'Desliza estável com os dois pés, um de cada vez.', 'Desliza em linha e em curva, com o corpo quieto.']], ['tra', 'Travagem', 10, ['Não trava, ou trava contra alguma coisa.', 'Abranda, mas não para onde quer.', 'Para no sítio, com uma só travagem.', 'Para depressa com duas travagens diferentes.', 'Trava de frente e de costas, sem perder a posição.']], ['vir', 'Viragem e mudança de direção', 8, ['Só anda a direito.', 'Vira devagar, com os patins paralelos ao chão.', 'Vira para os dois lados, um deles com mais dificuldade.', 'Curva com inclinação e cruza para os dois lados.', 'Passa de frente para costas e de costas para a frente sem parar.']], ['imp', 'Impulso e ritmo', 6, ['Caminha com os patins.', 'Empurra com a ponta e desliza pouco.', 'Empurra de lado e desliza, com ritmo irregular.', 'Impulso de lado igual nas duas pernas.', 'Impulso longo, com ritmo constante e pouco esforço.']], ['seg', 'Segurança e atenção', 6, ['Ignora quem está à volta ou não sabe cair.', 'Precisa de ser avisado muitas vezes.', 'Cai em segurança e respeita o espaço, com um ou outro aviso.', 'Olha em frente, controla a velocidade e cai bem.', 'Antecipa o que acontece à volta e ajuda os outros.']]],
    slalom: [['var', 'Variedade', 10, ['Repete uma ou duas manobras.', 'Três ou quatro manobras, todas do mesmo grupo.', 'Oito manobras, mas falta um ou mais grupos.', 'Oito manobras ou mais, com todos os grupos.', 'Todos os grupos, com entradas e saídas diferentes em cada um.']], ['con', 'Continuidade', 10, ['Para entre manobras.', 'Liga as manobras com passos a mais.', 'Liga quase tudo, com uma ou duas pausas.', 'Liga tudo sem parar nas três linhas.', 'As ligações também têm dificuldade e parecem uma só frase.']], ['rit', 'Velocidade e ritmo', 8, ['Muito lento, quase para em cada cone.', 'O ritmo cai a meio da linha.', 'Ritmo certo nas manobras fáceis.', 'Ritmo certo em todas, incluindo as difíceis.', 'Acelera e abranda de propósito, sempre com controlo.']], ['cor', 'Trabalho do corpo', 8, ['O corpo é arrastado pelos patins.', 'Os braços mexem-se, mas sem ligação à manobra.', 'Braços e pernas combinam quase sempre.', 'Corpo, braços e pernas acompanham cada manobra.', 'O corpo conta a coreografia do princípio ao fim.']], ['mus', 'Expressão da música', 7, ['A música é só fundo.', 'Começa no tempo e perde-o depois.', 'Marca os momentos mais fortes.', 'Segue o tempo e as mudanças da música.', 'Cada manobra cai no sítio certo da música.']], ['ges', 'Gestão das manobras', 7, ['Muito tempo fora das linhas.', 'As manobras difíceis ficam só nas pontas.', 'Usa as três linhas, com zonas vazias.', 'Põe manobras difíceis a meio das linhas.', 'Distribui a dificuldade pelas três linhas até ao fim.']]],
    speed: [['par', 'Partida', 10, ['Parte antes ou depois do tempo, ou desequilibra-se.', 'Parte bem, mas o primeiro impulso é fraco.', 'Partida certa, demora a ganhar velocidade.', 'Primeiros três apoios fortes e direitos à linha.', 'Reação imediata e velocidade máxima antes do primeiro cone.']], ['ent', 'Entrada na linha', 8, ['Entra com os dois pés.', 'Levanta o pé em cima do primeiro cone.', 'Entra num pé, mas trava para acertar.', 'Entra num pé sem perder velocidade.', 'Entra num pé já no ritmo dos cones.']], ['rtm', 'Ritmo nos cones', 10, ['Perde o ritmo antes do quinto cone.', 'Chega a meio da linha com o ritmo certo.', 'Ritmo certo até ao décimo quinto cone.', 'Ritmo certo nos vinte cones.', 'Acelera dentro dos cones até ao último.']], ['tor', 'Tornozelo, joelho e anca', 8, ['Perna esticada, vira só com o pé.', 'Joelho pouco dobrado, a anca roda demais.', 'Joelho dobrado, com a anca a rodar em parte da linha.', 'Anca estável, o trabalho vem do joelho e do tornozelo.', 'Movimento curto e igual nos vinte cones.']], ['est', 'Perna livre e tronco', 7, ['A perna livre toca no chão.', 'A perna livre balança e puxa o corpo.', 'Perna livre segura, tronco ainda a balançar.', 'Perna livre e tronco quietos.', 'Tudo o que não trabalha está parado, mesmo em velocidade máxima.']], ['met', 'Chegada à meta', 7, ['Cruza com o pé errado ou salta a linha.', 'Abranda nos últimos cones.', 'Cruza com o pé de apoio, sem acelerar.', 'Mantém a velocidade até à meta.', 'Acelera depois do último cone e cruza com o pé de apoio no chão.']]],
    slides: [['ent', 'Entrada', 8, ['Entra sem velocidade ou já desequilibrado.', 'Precisa de mais do que uma tentativa para pôr o pé.', 'Entra à primeira, com um salto ou um ajuste.', 'Entrada limpa, sem perder velocidade.', 'Entra de imediato no início da zona, na posição final.']], ['qua', 'Qualidade do deslize', 12, ['O patim agarra e para.', 'Desliza aos solavancos.', 'Desliza seguido, com pequenas quebras.', 'Deslize contínuo e sempre na mesma linha.', 'Deslize longo, direito e com o mesmo ângulo até ao fim.']], ['sai', 'Saída e paragem', 10, ['Cai ou sai da zona.', 'Sai a correr ou com as mãos perto do chão.', 'Para dentro da zona, com um passo a mais.', 'Para dentro da zona e de pé.', 'Para onde quer e sai pronto para a manobra seguinte.']], ['cor', 'Controlo do tronco', 8, ['O tronco cai para a frente ou para trás.', 'Os braços compensam o tempo todo.', 'Tronco controlado na maior parte do deslize.', 'Tronco direito e braços calmos.', 'Controla o tronco e dá estilo à posição.']], ['tra', 'Ligação entre slides', 6, ['Não tenta ligar.', 'Para entre um slide e outro.', 'Liga dois slides com mais de um metro pelo meio.', 'Liga dois slides com menos de um metro pelo meio.', 'Liga três ou mais, sem quebrar.']], ['var', 'Variedade', 6, ['Um só slide.', 'Dois slides da mesma família.', 'Duas famílias.', 'Três famílias.', 'Quatro famílias ou mais, para os dois lados.']]],
    jump: [['cor', 'Corrida de balanço', 8, ['Corrida curta ou sem direção.', 'Trava antes de saltar.', 'Velocidade constante, com passos diferentes em cada salto.', 'Corrida igual em todas as tentativas.', 'Chega à barra com a velocidade certa para a altura.']], ['cha', 'Chamada', 12, ['Salta muito longe ou em cima da barra.', 'Salta com um pé atrasado.', 'Ponto de chamada certo, mas dobra pouco as pernas.', 'Dobra bem e salta com os dois pés ou com a perna certa.', 'Chamada forte, no mesmo sítio, com ajuda dos braços.']], ['voo', 'Voo e recolha', 12, ['Não recolhe as pernas.', 'Recolhe só uma perna.', 'Recolhe as duas, mas tarde.', 'Joelhos ao peito em cima da barra.', 'Recolha completa, com folga clara sobre a barra.']], ['ate', 'Aterragem', 12, ['Cai ou apoia as mãos.', 'Aterra com as pernas esticadas.', 'Aterra de pé e desequilibra-se.', 'Aterra com os joelhos dobrados e segue.', 'Aterra em silêncio, estável e a olhar em frente.']], ['ges', 'Gestão das alturas', 6, ['Escolhe alturas sem pensar.', 'Gasta tentativas em alturas que já domina.', 'Sobe por ordem, sem plano.', 'Escolhe quando saltar e quando passar à frente.', 'Chega à altura decisiva com poucas tentativas gastas.']]]
  };
  const META = {
      speed: [10, 7.5, 5.5],
      slides: [12, 45, 100],
      jump: [40, 60, 80]
    },
    EQ = [5, 10, 20],
    TV = [5, 3, 2],
    UN = {
      speed: 's',
      slides: 'pontos',
      jump: 'cm'
    };
  const NULA = {
    pe: 'Trocou de pé ou pousou o pé livre',
    dois: 'Dois pés no segundo cone',
    meta: 'Não cruzou a meta com o pé de apoio',
    salto: 'Saltou a linha da meta',
    falsa: 'Duas falsas partidas'
  };
  const MAQ = {
    medo: 'Queda ou tropeção',
    mao: 'Mão no chão'
  };
  const TAB = [['1', 'Powerslide', 1], ['1', 'Soul', 2], ['1', 'Powerslide 5 rodas', 4], ['1', 'Soul Heel/Toe', 6], ['1', 'Powerslide 2 rodas', 8], ['1', 'Fast Wheel', 12], ['1', 'Magic', 13], ['1', 'Toe Fast Wheel', 21], ['1', 'Heel Fast Wheel', 22], ['1', 'Magic Toe-Toe', 25], ['1', 'Magic Heel-Toe', 26], ['1', 'Magic Heel-Heel', 27], ['1', 'Fast Slide', 39], ['1', 'Toe Fast', 48], ['1', 'Heel Fast', 49], ['2', 'Acid', 2], ['2', 'Acid 5 rodas', 5], ['2', 'Mistrial', 6], ['2', 'Cross Acid', 7], ['2', 'Acid Toe', 8], ['2', 'Wheel Barrow', 9], ['2', 'Royal Barrow', 10], ['2', 'Cross Acid Toe', 11], ['2', 'Acid 2 rodas', 13], ['2', 'Wheel Barrow 2 rodas', 16], ['2', 'Royal Barrow 2 rodas', 18], ['2', 'Cross Acid 2 rodas', 20], ['2', 'Back Slide', 31], ['2', 'Cowboy', 36], ['2', 'Torque 4 rodas', 41], ['2', 'Back Slide Heel/Toe', 44], ['2', 'Torque 1 roda', 45], ['2', 'Cowboy Heel-Toe', 46], ['2', 'Cowboy Toe-Toe', 47], ['2', 'Cowboy Heel-Heel', 48], ['3', 'Snowplow', 8], ['3', 'UFO', 24], ['3', 'UFO Special', 25], ['3', 'UFO 2 rodas', 28], ['3', 'Snowplow 2 rodas', 30], ['3', 'Eagle', 31], ['3', 'Eagle 2 rodas', 34], ['3', 'Cross UFO', 35], ['3', 'UFO Special 2 rodas', 39], ['3', '8 Cross', 42], ['3', 'Cross UFO Heel-Toe', 44], ['3', 'Cross UFO Toe-Toe', 45], ['3', 'Cross UFO Heel-Heel', 47], ['3', '8 Cross Heel-Toe', 48], ['3', '8 Cross Toe-Toe', 49], ['3', '8 Cross Heel-Heel', 50], ['4', 'P-Star', 3], ['4', 'Back Snowplow', 4], ['4', 'Soyale 8 rodas', 5], ['4', 'P-Star 5 rodas', 7], ['4', 'Soyale', 13], ['4', 'P-Star 2 rodas', 15], ['4', 'Back Snowplow 2 rodas', 16], ['4', 'Ernsui', 21], ['4', 'Toe Soyale', 22], ['4', 'Heel Soyale', 23], ['4', 'Toe Ernsui', 26], ['4', 'Heel Ernsui', 27], ['4', 'Cross Ernsui', 35], ['4', 'Toe Cross Ernsui', 40], ['4', 'Heel Cross Ernsui', 41], ['4', 'V Flat', 42], ['4', 'Cross V', 43], ['4', 'V Toe-Toe', 44], ['4', 'V Heel-Toe', 45], ['4', 'Butterfly', 48], ['4', 'Butterfly 2 rodas', 49], ['5', 'Parallel', 14], ['5', 'Unity ou Savannah', 15], ['5', 'Parallel 2 rodas', 23], ['5', 'Cross Parallel', 25], ['5', 'Unity ou Savannah 2 rodas', 30], ['5', 'Torque 8 rodas', 38], ['5', 'Cross Parallel Heel-Toe', 40], ['5', 'Cross Parallel Toe-Toe', 41], ['5', 'Cross Parallel Heel-Heel', 42], ['5', 'Torque 2 rodas', 44], ['5', 'Supercross Parallel', 46], ['5', 'Supercross Parallel Heel', 48], ['5', 'Supercross Parallel Toe-Toe', 49], ['5', 'Supercross Parallel Heel-Heel', 50]];
  const FAM = {
      1: 'Família 1, para dentro',
      2: 'Família 2, para fora',
      3: 'Família 3, de frente',
      4: 'Família 4, de costas',
      5: 'Família 5, de lado'
    },
    SL = Object.fromEntries(TAB.map(t => [t[1], t])),
    nivS = v => 'EDCBA'[Math.ceil(v / 10) - 1] + ((v - 1) % 10 + 1);
  const nu = v => {
      if (v === '' || v === null || v === undefined) return null;
      const n = +String(v).trim().replace(',', '.');
      return Number.isFinite(n) && n >= 0 ? n : null;
    },
    fx = (n, d = 0) => n.toFixed(d).replace('.', ','),
    lim = (n, a, b) => Math.min(b, Math.max(a, n)),
    pl = (n, a, b = a + 's') => `${n} ${n === 1 ? a : b}`;
  const dataC = (d, o = {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }) => new Date(d + 'T12:00').toLocaleDateString('pt-PT', o),
    hojeS = () => {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    };
  const PV = k => PROVAS.find(p => p.k === k),
    diaOk = d => /^\d{4}-\d\d-\d\d$/.test(d || '') && !isNaN(new Date(d + 'T12:00'));
  const serve = e => !!e && typeof e === 'object' && typeof e.id === 'string' && /^[a-z0-9]{4,24}$/.test(e.id) && !!CRIT[e.p] && diaOk(e.dia) && !!TIPO[e.t] && !!e.d && typeof e.d === 'object' && !!e.c && typeof e.c === 'object' && [0, 1, 2].includes(e.nv);
  const lista = a => (Array.isArray(a === null || a === void 0 ? void 0 : a.pr) ? a.pr : []).filter(serve).map(e => ({
    ...e,
    r: conta(e)
  })).sort((p, q) => p.dia < q.dia ? 1 : p.dia > q.dia ? -1 : (+q.q || 0) - (+p.q || 0));
  const marcada = a => a !== null && a !== void 0 && a.px && CRIT[a.px.p] && diaOk(a.px.dia) ? a.px : null;
  const RES = {
    speed(d, m) {
      const T = (Array.isArray(d.te) ? d.te : []).slice(0, 6).map((t, i) => {
          t = t || {};
          const s = nu(t.s),
            p = Math.round(nu(t.c) || 0) + (t.e ? 1 : 0),
            nul = NULA[t.n] ? NULA[t.n] : p > 4 ? 'Mais de quatro penalizações' : '';
          return {
            i,
            s,
            p,
            nul,
            f: s && !nul ? s + p * .2 : null,
            e: !!t.e
          };
        }).filter(t => t.s || t.nul),
        ok = T.filter(t => t.f),
        b = ok.length ? Math.min(...ok.map(t => t.f)) : null;
      return {
        v: b,
        f: b ? Math.min(1, m / b) : 0,
        m: b ? fx(b, 2) + ' s' : 'Sem tempo válido',
        l: [...T.map(t => [`Tentativa ${t.i + 1}`, t.nul ? `Nula. ${t.nul}` : `${fx(t.s, 2)} s${t.p ? ` e ${pl(t.p, 'penalização', 'penalizações')}, fica ${fx(t.f, 2)} s` : ', sem penalizações'}`, t.f === b && b]), ...(b ? [['Velocidade média', `${fx(28 / b * 3.6, 1)} km/h nos 28 metros`]] : []), ...(ok.length > 1 ? [['Regularidade', `${fx(Math.max(...ok.map(t => t.f)) - b, 2)} s entre a melhor e a pior válida`]] : [])]
      };
    },
    slides(d, m) {
      const n = d.fin ? 5 : 4,
        R = (Array.isArray(d.pe) ? d.pe : []).slice(0, n).map((p, i) => {
          p = p || {};
          const sl = (Array.isArray(p.s) ? p.s : []).slice(0, 4).filter(s => s && SL[s.n]).map(s => ({
              t: SL[s.n],
              m: nu(s.m) || 0
            })),
            nul = MAQ[p.x] || (sl.length && sl.every(s => s.m < 2) ? 'Menos de dois metros' : ''),
            va = s => s.m < 2 ? 0 : s.t[2] * (s.m < 4 ? s.m / 4 : Math.min(1.5, 1 + (s.m - 4) * .05));
          return {
            i,
            sl,
            nul,
            v: nul ? 0 : sl.reduce((t, s) => t + va(s), 0) * (p.o ? .5 : 1),
            o: !!p.o,
            k: sl.map(s => s.t[1]).sort().join('+')
          };
        }).filter(r => r.sl.length || r.nul);
      const vi = new Map();
      for (const r of R) if (r.v && (!vi.has(r.k) || vi.get(r.k).v < r.v)) vi.set(r.k, r);
      const con = [...vi.values()].sort((p, q) => q.v - p.v).slice(0, n - 1),
        fa = new Set(con.flatMap(r => r.sl.filter(s => s.m >= 2).map(s => s.t[0]))),
        t = con.reduce((s, r) => s + r.v, 0) * (con.length && fa.size < 2 ? .8 : 1);
      return {
        v: t || null,
        f: Math.min(1, t / m),
        m: t ? `${fx(t, 1)} pontos` : 'Sem slide válido',
        l: [...R.map(r => [`Percurso ${r.i + 1}`, r.nul ? `Nulo. ${r.nul}` : `${r.sl.map(s => `${s.t[1]} (${nivS(s.t[2])}), ${fx(s.m, 1)} m`).join(' e ')}${r.o ? '. Não parou dentro da zona, vale metade' : ''}. ${fx(r.v, 1)} pontos${con.includes(r) ? '' : vi.get(r.k) !== r ? '. Slide repetido, não conta' : '. Não conta'}`, con.includes(r)]), ['Famílias', con.length ? `${fa.size}${fa.size < 2 ? '. Faltam duas, perde 20%' : ''}` : 'Nenhuma']]
      };
    },
    jump(d, m) {
      const mx = d.mx === 2 ? 2 : 3;
      let le = 0,
        tot = 0,
        b = null,
        nb = 0,
        pf = null;
      const l = [];
      for (const h of Array.isArray(d.al) ? d.al.slice(0, 20) : []) {
        const c = nu(h === null || h === void 0 ? void 0 : h.c),
          r = h === null || h === void 0 ? void 0 : h.r;
        if (!c || !/^([123FP]|P[12])$/.test(r || '')) continue;
        let f = 0;
        if (/[123]/.test(r) && r.length === 1) {
          f = +r - 1;
          tot += +r;
          b = c;
          nb = +r;
          le = 0;
          l.push([`${c} cm`, `Passou à ${r}.ª tentativa`]);
        } else if (r === 'F') {
          f = mx - le;
          tot += f;
          l.push([`${c} cm`, `Falhou ${pl(f, 'tentativa')}. Fica de fora`]);
        } else {
          f = +(r[1] || 0);
          tot += f;
          le += f;
          l.push([`${c} cm`, f ? `${pl(f, 'falha')} e passou à frente` : 'Passou à frente']);
        }
        if (f && pf === null) pf = c;
        if (r === 'F') break;
      }
      const t = l.findIndex(x => x[0] === `${b} cm`);
      if (t >= 0) l[t][2] = true;
      return {
        v: b,
        f: b ? Math.min(1, b / m) : 0,
        m: b ? `${fx(b, b % 1 ? 1 : 0)} cm` : 'Nenhum salto válido',
        d: [nb, tot, pf !== null && pf !== void 0 ? pf : 1e9],
        l: [...l, ...(tot ? [['Saltos feitos', String(tot)]] : [])]
      };
    },
    slalom(d) {
      const t = nu(d.tec) || 0,
        a = nu(d.art) || 0,
        s = (nu(d.min) || 0) * 60 + (nu(d.seg) || 0),
        q = k => Math.round(nu(d[k]) || 0),
        P = [['Tempo', s >= 105 && s <= 120 ? 0 : 10, `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`], ['Cones fora do sítio', q('con'), q('con')], ['Quatro intervalos falhados seguidos', q('int') * 5, q('int')], ['Desequilíbrios', nu(d.deq) || 0, ''], ['Quedas leves', q('ql') * 2, q('ql')], ['Quedas fortes', q('qf') * 4, q('qf')], ['Parou a meio', d.par ? 5 : 0, ''], ['Peças de roupa caídas', q('rou') * 2, q('rou')], ['Música fora do prazo', d.mus ? 10 : 0, ''], ['Manobras em falta para oito', Math.max(0, 8 - q('man')) * 2, Math.max(0, 8 - q('man'))], ['Grupos em falta', q('gru') * 3, q('gru')]],
        pe = P.reduce((x, p) => x + p[1], 0),
        v = d.dq ? 0 : Math.max(0, Math.round((t + a - pe) * 2) / 2);
      return {
        v: v || null,
        f: v / 130,
        m: d.dq ? 'Desclassificado' : `${fx(v, v % 1 ? 1 : 0)} de 130 pontos`,
        l: [['Técnica', `${fx(t, t % 1 ? 1 : 0)} de 60`], ['Artística', `${fx(a, a % 1 ? 1 : 0)} de 70`], ...P.filter(p => p[1]).map(p => [p[0] + (p[2] !== '' && p[2] !== 0 ? `: ${p[2]}` : ''), `−${fx(p[1], p[1] % 1 ? 1 : 0)}`]), ...(pe ? [] : [['Penalizações', 'Nenhuma']])]
      };
    },
    base(d, m, nv) {
      const e = EQ[nv],
        t = TV[nv],
        a = nu(d.ed) || 0,
        b = nu(d.ee) || 0,
        tr = nu(d.tr),
        c = nu(d.co),
        p = [Math.min(1, a / e), Math.min(1, b / e), tr === null ? 0 : tr <= t ? 1 : t / tr, c === null ? 0 : lim(1 - c / 10, 0, 1)],
        f = d.pro ? p.reduce((s, x) => s + x, 0) / 4 : 0;
      return {
        v: f ? f * 100 : null,
        f,
        m: d.pro ? `${Math.round(f * 100)}% dos testes` : 'Sem proteções, não conta',
        l: [['Num pé, direito', `${fx(a, 1)} s de ${e}`], ['Num pé, esquerdo', `${fx(b, 1)} s de ${e}`], ['Travagem', tr === null ? 'Sem medida' : `${fx(tr, 1)} m, no máximo ${t}`], ['Cones falhados', c === null ? 'Sem medida' : `${Math.round(c)} de 10`]]
      };
    }
  };
  function conta(e) {
    var _META$e$p;
    const m = nu(e.m) || ((_META$e$p = META[e.p]) === null || _META$e$p === void 0 ? void 0 : _META$e$p[e.nv]) || 1,
      r = RES[e.p](e.d, m, e.nv),
      C = CRIT[e.p].map(([k, n, p, t]) => {
        const v = [1, 2, 3, 4, 5].includes(e.c[k]) ? e.c[k] : 0;
        return {
          k,
          n,
          p,
          t,
          v,
          g: v ? (v - 1) / 4 * p : 0
        };
      }),
      ex = C.reduce((s, c) => s + c.g, 0),
      b = r.f * 50 + ex,
      tr = [];
    let n = Math.round(b);
    if (r.v === null) {
      if (n > 49) n = 49;
      tr.push('Sem resultado válido, a nota não passa de 49.');
    }
    const um = C.filter(c => c.v === 1);
    if (um.length) {
      if (n > 64) n = 64;
      tr.push(`${um.length === 1 ? 'Um critério' : 'Há critérios'} no nível 1: a nota não passa de 64.`);
    }
    return {
      ...r,
      meta: m,
      C,
      re: r.f * 50,
      ex,
      n,
      tr
    };
  }
  const melhorQ = (p, a, b) => {
    if (a.v === null || b.v === null) return a.v === b.v ? 0 : a.v === null ? 1 : -1;
    if (p === 'speed' ? a.v < b.v : a.v > b.v) return -1;
    if (a.v !== b.v) return 1;
    if (p === 'jump') for (let i = 0; i < 3; i++) {
      const s = i === 2 ? -1 : 1;
      if (a.d[i] !== b.d[i]) return (a.d[i] - b.d[i]) * s;
    }
    return 0;
  };
  const dif = (p, a, b) => {
    if (a.v === null || b.v === null) return '';
    const d = a.v - b.v,
      t = p === 'speed' ? fx(Math.abs(d), 2) + ' s' : p === 'jump' ? fx(Math.abs(d), Math.abs(d) % 1 ? 1 : 0) + ' cm' : p === 'base' ? Math.round(Math.abs(d)) + '%' : fx(Math.abs(d), 1) + ' pontos';
    return Math.abs(d) < .005 ? 'igual' : (d > 0 ? '+' : '−') + t;
  };
  const abertos = () => Treinador.fichas().filter(a => !Clube.tranca(a.id)),
    guardaR = () => {
      try {
        S.f ? localStorage.setItem('turma-avalia', JSON.stringify({
          u: Loja.uid,
          f: S.f
        })) : localStorage.removeItem('turma-avalia');
      } catch {}
    };
  const vazio = {
    speed: () => ({
      te: [{}, {}]
    }),
    slides: () => ({
      pe: [1, 2, 3, 4].map(() => ({
        s: [{}]
      }))
    }),
    jump: () => ({
      mx: 3,
      al: [{}, {}, {}]
    }),
    slalom: () => ({
      man: 8
    }),
    base: () => ({})
  };
  function nova(a, p) {
    const u = lista(a).find(e => e.p === p),
      px = marcada(a);
    return {
      a: a.id,
      p,
      t: (px === null || px === void 0 ? void 0 : px.p) === p ? px.t || 'treino' : 'treino',
      dia: hojeS(),
      nv: a.nv,
      m: META[p] ? String(u && u.nv === a.nv ? u.m : META[p][a.nv]).replace('.', ',') : '',
      d: vazio[p](),
      c: {},
      x: '',
      ed: ''
    };
  }
  function rasc() {
    if (S.f) return S.f;
    try {
      var _r$f;
      const r = JSON.parse(localStorage.getItem('turma-avalia'));
      if ((r === null || r === void 0 ? void 0 : r.u) === Loja.uid && CRIT[(_r$f = r.f) === null || _r$f === void 0 ? void 0 : _r$f.p] && r.f.d && r.f.c) S.f = r.f;
    } catch {}
    return S.f;
  }
  const cheio = f => !!f && (Object.keys(f.c).length || f.x || JSON.stringify(f.d) !== JSON.stringify(vazio[f.p]()));
  const inp = (k, l, o = {}) => {
      var _pega;
      return `<div><label for="v${k.replace(/\W/g, '-')}">${l}</label><input id="v${k.replace(/\W/g, '-')}" data-vk="${k}" inputmode="${o.i || 'decimal'}" maxlength="6" autocomplete="off" value="${X.esc(String((_pega = pega(k)) !== null && _pega !== void 0 ? _pega : ''))}"${o.h ? ` placeholder="${o.h}"` : ''}></div>`;
    },
    chk = (k, l) => `<label class="avk"><input type="checkbox" data-vk="${k}"${pega(k) ? ' checked' : ''}><span>${l}</span></label>`,
    sel = (k, l, op) => `<div><label for="v${k.replace(/\W/g, '-')}">${l}</label><select id="v${k.replace(/\W/g, '-')}" data-vk="${k}">${op.map(([v, t]) => {
      var _pega2;
      return `<option value="${v}"${String((_pega2 = pega(k)) !== null && _pega2 !== void 0 ? _pega2 : '') === String(v) ? ' selected' : ''}>${t}</option>`;
    }).join('')}</select></div>`;
  const pega = k => k.split('.').reduce((o, x) => o === null || o === void 0 ? void 0 : o[x], S.f.d);
  function poe(k, v) {
    const c = k.split('.'),
      u = c.pop();
    let o = S.f.d;
    for (const x of c) {
      var _o, _o$x;
      o = (_o$x = (_o = o)[x]) !== null && _o$x !== void 0 ? _o$x : _o[x] = {};
    }
    o[u] = v;
  }
  const TES = () => Object.keys(FAM).map(f => `<optgroup label="${FAM[f]}">${TAB.filter(t => t[0] === f).map(t => `<option value="${t[1]}">${nivS(t[2])} ${t[1]}</option>`).join('')}</optgroup>`).join('');
  const CAMPOS = {
    speed: f => `<p class="sub">Linha de 20 cones a 80 cm, com a partida a 12 metros do primeiro. Conta o melhor tempo. Cada cone derrubado ou falhado soma 0,2 segundos e mais de quatro anulam a tentativa.</p>${f.d.te.map((t, i) => {
      var _S$cr;
      return `<fieldset class="cx avt"><legend>Tentativa ${i + 1}</legend><div class="avg">${inp(`te.${i}.s`, 'Tempo em segundos', {
        h: '6,48'
      })}${inp(`te.${i}.c`, 'Cones ou intervalos', {
        i: 'numeric',
        h: '0'
      })}</div><button type="button" class="btn avcr" data-act="avcr" data-v="${i}">${((_S$cr = S.cr) === null || _S$cr === void 0 ? void 0 : _S$cr.i) === i ? 'Parar' : 'Cronómetro'}</button>${chk(`te.${i}.e`, 'Entrou com os dois pés no primeiro cone')}${sel(`te.${i}.n`, 'Foi nula?', [['', 'Não'], ...Object.entries(NULA)])}</fieldset>`;
    }).join('')}${f.t !== 'prova' && f.d.te.length < 6 ? '<button type="button" class="btn" data-act="avmais" data-v="te">Juntar tentativa</button>' : ''}`,
    slides: f => `<p class="sub">20 metros para ganhar velocidade e 20 para deslizar. Contam os três melhores percursos de quatro, ou quatro de cinco na final. O slide tem de ter dois metros e vale por inteiro a partir dos quatro. O mesmo slide só conta uma vez.</p>${chk('fin', 'É uma final, com cinco percursos')}${f.d.pe.slice(0, f.d.fin ? 5 : 4).map((p, i) => `<fieldset class="cx avt"><legend>Percurso ${i + 1}</legend>${(p.s || [{}]).map((s, j) => `<div class="avg"><div><label for="vs${i}-${j}">${j ? 'Ligado a' : 'Slide'}</label><select id="vs${i}-${j}" data-vk="pe.${i}.s.${j}.n"><option value="">Escolhe</option>${TES().replace(`value="${s.n}"`, `value="${s.n}" selected`)}</select></div>${inp(`pe.${i}.s.${j}.m`, 'Metros', {
      h: '4'
    })}</div>`).join('')}${(p.s || []).length < 4 ? `<button type="button" class="link" data-act="avjunta" data-v="${i}">Ligar outro slide</button>` : ''}${chk(`pe.${i}.o`, 'Saiu da zona ou não parou dentro dela')}${sel(`pe.${i}.x`, 'Foi nulo?', [['', 'Não'], ...Object.entries(MAQ)])}</fieldset>`).join('')}`,
    jump: f => `<p class="sub">Pelo menos 10 metros de corrida e a meta a 5 metros da barra. O salto só conta se aterrar sem cair nem pôr as mãos no chão e cruzar a meta.</p>${sel('mx', 'Tentativas em cada altura', [[3, 'Três'], [2, 'Duas']])}<div class="cx avt">${f.d.al.map((h, i) => `<div class="avg">${inp(`al.${i}.c`, `Altura ${i + 1}, em cm`, {
      h: String(60 + i * 10)
    })}${sel(`al.${i}.r`, 'O que aconteceu', [['', 'Escolhe'], ['1', 'Passou à 1.ª'], ['2', 'Passou à 2.ª'], ...(+f.d.mx === 2 ? [] : [['3', 'Passou à 3.ª']]), ['F', 'Falhou todas'], ['P', 'Não saltou'], ['P1', '1 falha, seguiu'], ...(+f.d.mx === 2 ? [] : [['P2', '2 falhas, seguiu']])])}</div>`).join('')}</div>${f.d.al.length < 20 ? '<button type="button" class="btn" data-act="avmais" data-v="al">Juntar altura</button>' : ''}`,
    slalom: () => `<p class="sub">Entre 1:45 e 2:00, nas três linhas. A nota técnica vai de 10 a 60 e a artística de 0 a 70, no máximo 10 pontos acima ou abaixo da técnica.</p><div class="cx avt"><div class="avg">${inp('tec', 'Nota técnica', {
      h: '10 a 60'
    })}${inp('art', 'Nota artística', {
      h: '0 a 70'
    })}${inp('min', 'Minutos', {
      i: 'numeric',
      h: '1'
    })}${inp('seg', 'Segundos', {
      i: 'numeric',
      h: '50'
    })}${inp('man', 'Manobras válidas', {
      i: 'numeric',
      h: '8'
    })}${inp('gru', 'Grupos em falta', {
      i: 'numeric',
      h: '0'
    })}</div></div><div class="cx avt"><h3>Penalizações</h3><div class="avg">${inp('con', 'Cones fora do sítio', {
      i: 'numeric',
      h: '0'
    })}${inp('int', '4 intervalos falhados', {
      i: 'numeric',
      h: '0'
    })}${inp('ql', 'Quedas leves', {
      i: 'numeric',
      h: '0'
    })}${inp('qf', 'Quedas fortes', {
      i: 'numeric',
      h: '0'
    })}${inp('deq', 'Pontos de desequilíbrio', {
      h: '0'
    })}${inp('rou', 'Peças de roupa caídas', {
      i: 'numeric',
      h: '0'
    })}</div>${chk('par', 'Parou a meio por sua causa')}${chk('mus', 'Música entregue fora do prazo')}${chk('dq', 'Desclassificado: usou um objeto ou tirou roupa')}</div>`,
    base: f => `<p class="sub">Quatro testes medidos. O livro da World Skate não tem esta prova: os valores são da turma, para ${X.NIVEIS[f.nv]}.</p><div class="cx avt">${chk('pro', 'Capacete, punhos, cotovelos e joelhos postos')}<div class="avg">${inp('ed', 'Pé direito, segundos', {
      h: String(EQ[f.nv])
    })}${inp('ee', 'Pé esquerdo, segundos', {
      h: String(EQ[f.nv])
    })}${inp('tr', 'Metros até parar', {
      h: String(TV[f.nv])
    })}${inp('co', 'Cones falhados em 10', {
      i: 'numeric',
      h: '0'
    })}</div><p class="sub">A travagem mede-se depois de 10 metros de balanço.</p></div>`
  };
  const critV = (f, [k, n, p, t]) => {
    const v = f.c[k] || 0;
    return `<div class="cx avq" data-ck="${k}"><div class="entre"><h3>${n}</h3><span class="sub">Vale ${p}</span></div><div class="avn" role="radiogroup" aria-label="${n}">${[1, 2, 3, 4, 5].map(i => `<button type="button" role="radio" aria-checked="${i === v}" aria-label="${i}, ${N5[i - 1]}. ${t[i - 1]}" data-act="avcrit" data-v="${k}|${i}">${i}</button>`).join('')}</div><p class="avz">${v ? `<b>${N5[v - 1]}.</b> ${t[v - 1]}` : 'Escolhe de 1 a 5.'}</p><details><summary>Ver os cinco níveis</summary><ol>${t.map(x => `<li>${x}</li>`).join('')}</ol></details></div>`;
  };
  const vivoV = f => {
    const r = conta(f),
      q = r.C.filter(c => c.v).length;
    return `<div class="avr"><b>${r.n}</b><div><b>${q < r.C.length ? `Faltam ${pl(r.C.length - q, 'critério')}` : faixa(r.n)}</b><small>Resultado ${fx(r.re, 1)} de 50, execução ${fx(r.ex, 1)} de 50</small><small>${r.m}</small></div></div>${q === r.C.length ? r.tr.map(t => `<p class="sub">${t}</p>`).join('') : ''}`;
  };
  function avaliaV() {
    const l = abertos(),
      cab = `<div style="padding-top:20px"><h1 tabindex="-1">Avaliar prova</h1>`;
    if (!l.length) return cab + '<p class="sub">Regista primeiro um atleta.</p></div><a class="btn go" style="margin-top:14px" href="#t-turma">Ir para a turma</a>';
    let f = rasc();
    if (f && !l.some(a => a.id === f.a)) f = S.f = null;
    if (!f) {
      const a = l.find(a => a.id === S.at) || l[0],
        px = marcada(a);
      f = S.f = nova(a, px && a.pv.includes(px.p) ? px.p : a.pv.includes(S.p) ? S.p : a.pv[0]);
    }
    const a = l.find(x => x.id === f.a),
      pv = a.pv.includes(f.p) ? a.pv : [f.p, ...a.pv];
    return cab + `<p class="sub">Escolhe a prova, mede o resultado e dá de 1 a 5 em cada critério.</p></div>
 <form data-form="avalia"><div class="form" style="margin-top:14px"><div><label for="vat">Atleta</label><select id="vat" data-vf="a"${f.ed ? ' disabled' : ''}>${l.map(x => `<option value="${X.esc(x.id)}"${x.id === f.a ? ' selected' : ''}>${X.esc(x.nome)}</option>`).join('')}</select></div></div>
 ${f.ed ? `<p class="sub" style="margin-top:12px">${PV(f.p).t}</p>` : `<div class="fil pgp" role="group" aria-label="Prova a avaliar">${pv.map(k => `<button type="button" data-act="avprova" data-v="${k}" aria-pressed="${k === f.p}">${PV(k).n}</button>`).join('')}</div>${PROVAS.length > pv.length ? `<p class="sub" style="margin-top:8px">${X.esc(a.nome.split(' ')[0])} só está em ${pv.length === 1 ? 'uma prova' : pl(pv.length, 'prova')}. <button type="button" class="link" data-act="atleta" data-v="${X.esc(a.id)}">Mudar provas</button></p>` : ''}`}
 <div class="segm" role="group" aria-label="Tipo">${Object.entries(TIPO).map(([k, t]) => `<button type="button" data-act="avtipo" data-v="${k}" aria-pressed="${k === f.t}">${t}</button>`).join('')}</div>
 <div class="avg" style="margin-top:14px"><div><label for="vdia">Dia</label><input type="date" id="vdia" data-vf="dia" max="${hojeS()}" value="${f.dia}"></div>${META[f.p] ? `<div><label for="vme">Marca a atingir, ${UN[f.p]}</label><input id="vme" data-vf="m" inputmode="decimal" maxlength="6" value="${X.esc(f.m)}"></div>` : ''}</div>${META[f.p] ? `<p class="sub" style="margin-top:6px">Quem chega a esta marca tem os 50 pontos do resultado. A sugestão é da turma, para ${X.NIVEIS[f.nv]}.</p>` : ''}
 <section class="sec"><h2>Resultado</h2>${CAMPOS[f.p](f)}</section>
 <section class="sec"><h2>Execução</h2><p class="sub">Dá o nível que viste na maior parte das tentativas. Na dúvida entre dois, fica o mais baixo.</p>${CRIT[f.p].map(c => critV(f, c)).join('')}</section>
 <section class="sec"><h2>Nota</h2><div class="cx" id="avviv" aria-live="polite">${vivoV(f)}</div><label for="vno" style="display:block;margin-top:14px">O que dizer ao atleta</label><textarea id="vno" data-vf="x" rows="3" maxlength="500" placeholder="O que correu bem e o que falta">${X.esc(f.x)}</textarea>${X.esc(Social.estado(a)) === 'sim' ? '<p class="sub">O atleta vê esta avaliação e esta nota.</p>' : ''}<p class="err" id="averr" role="alert"></p><div class="acoes"><button class="btn go" style="flex:1 1 160px">Guardar avaliação</button><button type="button" class="btn" data-act="avlimpa">${f.ed ? 'Cancelar' : 'Limpar'}</button></div></section></form>`;
  }
  function falta(f) {
    const d = f.d,
      i = k => 'v' + k.replace(/\W/g, '-'),
      n = k => nu(pega(k)),
      mau = (k, a, b) => {
        const v = pega(k);
        return v !== undefined && v !== '' && (nu(v) === null || nu(v) < a || nu(v) > b);
      };
    if (!diaOk(f.dia) || f.dia > hojeS()) return ['Escolhe um dia até hoje.', 'vdia'];
    if (META[f.p] && !(nu(f.m) > 0)) return ['Escreve a marca a atingir.', 'vme'];
    if (f.p === 'speed') {
      for (let t = 0; t < d.te.length; t++) {
        const s = `te.${t}.s`,
          c = `te.${t}.c`;
        if (mau(s, 2, 120)) return [`O tempo da tentativa ${t + 1} não parece certo.`, i(s)];
        if (mau(c, 0, 40)) return [`Vê os cones da tentativa ${t + 1}.`, i(c)];
        if (n(c) && !n(s) && !d.te[t].n) return [`Falta o tempo da tentativa ${t + 1}.`, i(s)];
      }
      if (!d.te.some(t => nu(t.s) || t.n)) return ['Escreve pelo menos um tempo.', i('te.0.s')];
    }
    if (f.p === 'slides') {
      const l = d.pe.slice(0, d.fin ? 5 : 4);
      for (let p = 0; p < l.length; p++) for (let j = 0; j < (l[p].s || []).length; j++) {
        const s = l[p].s[j],
          k = `pe.${p}.s.${j}.m`;
        if (mau(k, 0, 20)) return ['A zona de slides tem 20 metros. Vê a distância.', i(k)];
        if (s.n && nu(s.m) === null && !l[p].x) return [`Falta a distância no percurso ${p + 1}.`, i(k)];
        if (!s.n && nu(s.m)) return [`Falta escolher o slide no percurso ${p + 1}.`, `vs${p}-${j}`];
      }
      if (l.some(p => (p.s || []).reduce((t, s) => t + (nu(s.m) || 0), 0) > 20)) return ['Os slides de um percurso não podem passar dos 20 metros.', i('pe.0.s.0.m')];
      if (!l.some(p => {
        var _p$s;
        return p.x || ((_p$s = p.s) === null || _p$s === void 0 ? void 0 : _p$s.some(s => s.n));
      })) return ['Escolhe pelo menos um slide.', 'vs0-0'];
    }
    if (f.p === 'jump') {
      let u = 0,
        le = 0,
        fim = 0,
        t = 0;
      const mx = +d.mx === 2 ? 2 : 3;
      for (let h = 0; h < d.al.length; h++) {
        const c = n(`al.${h}.c`),
          r = d.al[h].r,
          k = i(`al.${h}.c`);
        if (!r && !d.al[h].c) continue;
        if (!c || c < 5 || c > 200) return [`Vê a altura ${h + 1}, em centímetros.`, k];
        if (!r) return [`Diz o que aconteceu aos ${c} cm.`, i(`al.${h}.r`)];
        if (c <= u) return ['As alturas têm de subir.', k];
        if (fim) return ['Depois de falhar todas as tentativas, o atleta já não salta.', k];
        if (/^[123]$/.test(r) && +r > mx - le || r[0] === 'P' && r[1] && +r[1] >= mx - le) return [`Aos ${c} cm só tinha ${pl(mx - le, 'tentativa')}.`, i(`al.${h}.r`)];
        if (/^[123]$/.test(r)) le = 0;else if (r === 'F') fim = 1;else le += +(r[1] || 0);
        u = c;
        t++;
      }
      if (!t) return ['Escreve pelo menos uma altura.', i('al.0.c')];
    }
    if (f.p === 'slalom') {
      const t = n('tec'),
        a = n('art');
      if (t === null || t < 10 || t > 60) return ['A nota técnica vai de 10 a 60.', i('tec')];
      if (a === null || a > 70) return ['A nota artística vai de 0 a 70.', i('art')];
      if (Math.abs(a - t) > 10) return [`Com ${fx(t, t % 1 ? 1 : 0)} na técnica, a artística fica entre ${fx(Math.max(0, t - 10), 0)} e ${fx(Math.min(70, t + 10), 0)}.`, i('art')];
      if (!n('min') && !n('seg') || n('min') > 10 || n('seg') >= 60) return ['Escreve o tempo da atuação.', i('min')];
      if (n('man') === null) return ['Escreve quantas manobras foram válidas.', i('man')];
      for (const k of ['con', 'int', 'ql', 'qf', 'deq', 'rou', 'gru', 'man']) if (mau(k, 0, k === 'gru' ? 5 : 99)) return ['Vê este número.', i(k)];
    }
    if (f.p === 'base') for (const [k, t, b] of [['ed', 'os segundos no pé direito', 600], ['ee', 'os segundos no pé esquerdo', 600], ['tr', 'os metros até parar', 50], ['co', 'os cones falhados', 10]]) if (n(k) === null || n(k) > b) return [`Falta medir ${t}.`, i(k)];
    const c = CRIT[f.p].find(([k]) => !f.c[k]);
    if (c) return [`Falta avaliar: ${c[1]}.`, '', c[0]];
    return null;
  }
  async function guarda(form) {
    var _marcada;
    const f = S.f,
      er = X.$('#averr'),
      b = X.$('.go', form),
      m = falta(f);
    er.textContent = '';
    if (m) {
      er.textContent = m[0];
      const c = m[1] ? X.$('#' + m[1]) : X.$(`[data-ck="${m[2]}"] button`);
      c === null || c === void 0 || c.scrollIntoView({
        block: 'center'
      });
      c === null || c === void 0 || c.focus({
        preventScroll: true
      });
      X.aviso(m[0]);
      return;
    }
    const a = abertos().find(x => x.id === f.a);
    if (!a) return;
    if (S.cr) paraCr();
    const id = f.ed || Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      d = JSON.parse(JSON.stringify(f.d));
    if (f.p === 'speed') d.te = d.te.filter(t => nu(t.s) || t.n);
    if (f.p === 'jump') {
      d.al = d.al.filter(h => h.r);
      d.mx = +d.mx === 2 ? 2 : 3;
    }
    const e = {
        id,
        q: Date.now(),
        dia: f.dia,
        p: f.p,
        t: f.t,
        nv: f.nv,
        ...(META[f.p] ? {
          m: nu(f.m)
        } : {}),
        d,
        c: {
          ...f.c
        },
        ...(f.x.trim() ? {
          x: f.x.trim()
        } : {})
      },
      l = Array.isArray(a.pr) ? a.pr : [],
      n = {
        ...a
      };
    if (f.ed) {
      const v = l.find(x => x.id === id);
      if (v) e.q = v.q;
      n.pr = l.map(x => x.id === id ? e : x);
    } else n.pr = [e, ...l].slice(0, 80);
    if (!f.ed && ((_marcada = marcada(a)) === null || _marcada === void 0 ? void 0 : _marcada.p) === f.p) delete n.px;
    b.disabled = true;
    try {
      await Treinador.guardaFicha(n);
      S.p = f.p;
      S.at = a.id;
      S.f = null;
      guardaR();
      X.vai(`t-v-${a.id}_${id}`);
      X.aviso('Avaliação guardada.');
    } catch {
      b.disabled = false;
      er.textContent = 'Não ficou guardada. Vê a ligação e tenta de novo.';
    }
  }
  function paraCr() {
    var _S$f;
    if (!S.cr) return;
    clearInterval(rel);
    const {
        i,
        t
      } = S.cr,
      s = (performance.now() - t) / 1000;
    S.cr = null;
    if (((_S$f = S.f) === null || _S$f === void 0 ? void 0 : _S$f.p) === 'speed' && S.f.d.te[i]) {
      S.f.d.te[i].s = fx(s, 2);
      guardaR();
    }
  }
  const tag = n => `<span class="tag e${n >= 80 ? 4 : n >= 65 ? 3 : n >= 50 ? 2 : 1}">${faixa(n)}</span>`;
  function relV(a, e, meu) {
    if (!e) return '<div style="padding-top:20px"><h1 tabindex="-1">Relatório da avaliação</h1><p class="sub" style="margin-top:8px">Esta avaliação já não existe.</p></div>';
    const {
        esc
      } = X,
      L = lista(a).filter(x => x.p === e.p),
      an = L[L.findIndex(x => x.id === e.id) + 1],
      r = e.r,
      fr = [...r.C].filter(c => c.v && c.v < 5).sort((p, q) => (5 - q.v) * q.p - (5 - p.v) * p.p).slice(0, 3),
      bo = [...r.C].filter(c => c.v >= 4).sort((p, q) => q.v - p.v || q.p - p.p).slice(0, 2);
    return `<div style="padding-top:20px"><h1 tabindex="-1">${PV(e.p).t}</h1><p class="sub">${meu ? '' : `<a href="#t-p-${esc(a.id)}">${esc(a.nome)}</a>. `}${TIPO[e.t]}, ${dataC(e.dia)}. ${X.NIVEIS[e.nv]}.</p></div>
 <section class="cx" style="margin-top:14px"><div class="avr"><b>${r.n}</b><div>${tag(r.n)}<small>${r.m}${e.m && UN[e.p] ? `. A atingir: ${fx(r.meta, r.meta % 1 ? 1 : 0)} ${UN[e.p]}` : ''}</small></div></div>${r.tr.map(t => `<p class="sub">${t}</p>`).join('')}</section>
 <div class="cartoes tresd"><div class="dado"><b>${fx(r.re, 1)}</b><span>resultado, de 50</span></div><div class="dado"><b>${fx(r.ex, 1)}</b><span>execução, de 50</span></div><div class="dado"><b>${an ? (r.n - an.r.n > 0 ? '+' : r.n < an.r.n ? '−' : '') + Math.abs(r.n - an.r.n) : '–'}</b><span>${an ? 'face à anterior' : 'primeira avaliação'}</span></div></div>
 ${an && dif(e.p, r, an.r) ? `<p class="sub" style="margin-top:10px">Marca anterior: ${an.r.m}, em ${dataC(an.dia, {
      day: 'numeric',
      month: 'long'
    })}. Diferença: ${dif(e.p, r, an.r)}.</p>` : ''}
 <section class="sec"><h2>Resultado</h2><dl class="cx fdl avl2">${r.l.map(([t, v, m]) => `<div${m ? ' class="conta1"' : ''}><dt>${t}</dt><dd>${esc(v)}${m ? '<small>Conta</small>' : ''}</dd></div>`).join('')}</dl></section>
 <section class="sec"><h2>Execução</h2>${r.C.map(c => {
      var _an$r$C$find;
      const o = an === null || an === void 0 || (_an$r$C$find = an.r.C.find(x => x.k === c.k)) === null || _an$r$C$find === void 0 ? void 0 : _an$r$C$find.v,
        d = o ? c.v - o : 0;
      return `<div class="avb"><span class="entre"><b>${c.n}</b><span class="sub">${c.v} de 5${d ? `, ${d > 0 ? 'subiu' : 'desceu'} ${Math.abs(d)}` : ''}</span></span><div class="barrap"><i style="width:${c.v * 20}%"></i></div><small class="sub">${c.v ? c.t[c.v - 1] : 'Sem nota'}</small></div>`;
    }).join('')}</section>
 ${fr.length ? `<section class="sec"><h2>Para subir a nota</h2><p class="sub">Por ordem do que mais pontos dá.</p><ol class="cx leitura avs2">${fr.map(c => `<li><b>${c.n}</b>, do ${c.v} para o ${c.v + 1}: ${c.t[c.v]} <span class="sub">Ganha ${fx(c.p / 4, 1)}.</span></li>`).join('')}</ol></section>` : ''}
 ${bo.length ? `<p style="margin-top:14px">Ponto forte: ${bo.map(c => c.n.toLowerCase()).join(' e ')}.</p>` : ''}
 ${e.x ? `<section class="sec"><h2>${meu ? 'O que o treinador disse' : 'Nota para o atleta'}</h2><p class="cx ptxt">${esc(e.x)}</p></section>` : ''}
 <div class="acoes"><button class="btn go" data-act="avpart" data-v="${meu ? '' : esc(a.id)}_${e.id}">Partilhar</button>${meu ? '' : `<button class="btn" data-act="avoutro" data-v="${e.p}|${esc(a.id)}">Avaliar outro atleta</button><button class="btn" data-act="avedita" data-v="${esc(a.id)}_${e.id}">Editar</button><button class="btn" data-act="avapaga" data-v="${esc(a.id)}_${e.id}">Apagar</button>`}</div>
 <p class="credito">Tempos, penalizações e anulações seguem o livro da World Skate de 2027${e.p === 'base' ? ', menos nesta prova, que é da turma' : ''}. A nota de 0 a 100 é a escala da turma.</p>`;
  }
  const texto = (n, e) => `${PV(e.p).t}, ${TIPO[e.t].toLowerCase()} de ${dataC(e.dia)}\n${n}\n\nNota: ${e.r.n} de 100, ${faixa(e.r.n)}\nMarca: ${e.r.m}\n\n${e.r.l.map(l => `${l[0]}: ${l[1]}`).join('\n')}\n\n${e.r.C.map(c => `${c.n}: ${c.v} de 5`).join('\n')}${e.x ? `\n\nNota do treinador: ${e.x}` : ''}\n\nTurma Skating ASS`;
  const linhaE = (e, h) => `<a href="#${h}"><span class="rdia"><b>${+e.dia.slice(8)}</b><small>${dataC(e.dia, {
    month: 'short'
  }).replace('.', '')}</small></span><span><b>${e.r.m}</b><small>${TIPO[e.t]}, ${faixa(e.r.n).toLowerCase()}</small></span><span class="rpc"><b>${e.r.n}</b><small>nota</small></span>${X.ic('seta')}</a>`;
  function painel(a, meu) {
    var _T$;
    const {
        esc
      } = X,
      T = lista(a),
      tem = PROVAS.map(p => p.k).filter(k => T.some(e => e.p === k) || !meu && a.pv.includes(k)),
      p = tem.includes(S.p) ? S.p : ((_T$ = T[0]) === null || _T$ === void 0 ? void 0 : _T$.p) || tem[0],
      L = T.filter(e => e.p === p),
      px = marcada(a),
      rota = e => meu ? `av-${e.id}` : `t-v-${a.id}_${e.id}`;
    const av = px ? `<p class="cx" style="margin-top:14px"><b>${px.dia < hojeS() ? 'Avaliação por fazer' : 'Próxima avaliação'}</b><br>${PV(px.p).t}, ${dataC(px.dia, {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    })}.${meu ? '' : ` <button class="link" data-act="avdesm" data-v="${esc(a.id)}">Desmarcar</button>`}</p>` : '';
    if (!T.length) return av + (meu ? '' : `<div class="cx" style="margin-top:14px"><h2>Ainda sem avaliações</h2><p style="margin:6px 0 14px">A primeira serve de ponto de partida. As seguintes mostram quanto subiu.</p><button class="btn go" data-act="avaliar1" data-v="${esc(a.id)}">Avaliar prova</button></div>`);
    const mel = [...L].sort((x, y) => melhorQ(p, x.r, y.r))[0],
      s6 = L.slice(0, 6).reverse(),
      u = L[0],
      an = L[1];
    return av + (tem.length > 1 ? `<div class="fil pgp" role="group" aria-label="Prova">${tem.map(k => `<button data-act="avver" data-v="${k}" aria-pressed="${k === p}">${PV(k).n}</button>`).join('')}</div>` : `<p style="margin-top:14px"><b>${PV(p).t}</b></p>`) + (!L.length ? `<p class="cx" style="margin-top:14px">Ainda não avaliaste esta prova.</p>` : `<div class="cartoes tresd"><div class="dado"><b>${u.r.n}</b><span>última nota</span></div><div class="dado"><b>${Math.round(L.reduce((s, e) => s + e.r.n, 0) / L.length)}</b><span>média de ${L.length}</span></div><div class="dado"><b>${Math.max(...L.map(e => e.r.n))}</b><span>melhor nota</span></div></div>
 <dl class="cx fdl"><div><dt>Melhor marca</dt><dd>${mel.r.m}<br><small>${dataC(mel.dia, {
      day: 'numeric',
      month: 'long'
    })}</small></dd></div><div><dt>Última marca</dt><dd>${u.r.m}${an && dif(p, u.r, an.r) ? `<br><small>${dif(p, u.r, an.r)} face à anterior</small>` : ''}</dd></div></dl>
 ${s6.length > 1 ? `<section class="sec"><h2>Evolução da nota</h2><p class="sub">As últimas ${s6.length} avaliações. Aprovado a partir de 65.</p><div class="meses">${s6.map(e => `<div><b>${e.r.n}</b><i style="height:${e.r.n * .8}px"></i><small>${+e.dia.slice(8)}/${+e.dia.slice(5, 7)}</small></div>`).join('')}</div></section>` : ''}
 <section class="sec"><h2>Critérios</h2><p class="sub">${an ? 'A última avaliação, comparada com a média de todas.' : 'O que ficou na primeira avaliação.'}</p>${u.r.C.map(c => {
      const m = L.reduce((s, e) => s + (e.r.C.find(x => x.k === c.k).v || 0), 0) / L.length;
      return `<div class="avb"><span class="entre"><b>${c.n}</b><span class="sub">${c.v} de 5${an ? `, média ${fx(m, 1)}` : ''}</span></span><div class="barrap"><i style="width:${c.v * 20}%"></i></div></div>`;
    }).join('')}</section>
 <section class="sec"><h2>Relatórios</h2><div class="cx rels">${L.slice(0, 40).map(e => linhaE(e, rota(e))).join('')}</div></section>`);
  }
  const atletaV = id => {
    const a = Treinador.fichas().find(x => x.id === id);
    if (!a) return '<div style="padding-top:20px"><h1 tabindex="-1">Atleta não encontrado</h1></div>';
    if (Clube.tranca(a.id)) return Clube.fechadoV(a);
    return `<div style="padding-top:20px"><h1 tabindex="-1">Provas de ${X.esc(a.nome.split(' ')[0])}</h1><p class="sub"><a href="#t-a-${X.esc(a.id)}">Abrir a página do atleta</a></p></div><div class="acoes"><button class="btn go" style="flex:1" data-act="avaliar1" data-v="${X.esc(a.id)}">Avaliar prova</button><button class="btn" style="flex:1" data-act="avmarca" data-v="${X.esc(a.id)}">Marcar avaliação</button></div>${painel(a)}`;
  };
  const cartao = a => {
    const u = lista(a)[0],
      px = marcada(a),
      i = X.esc(a.id);
    return `<section class="cx avca"><div class="entre"><h2>Avaliação de prova</h2>${u ? `<a class="link" href="#t-p-${i}">Ver resultados</a>` : ''}</div><p class="sub">${u ? `${PV(u.p).t}, ${dataC(u.dia, {
      day: 'numeric',
      month: 'long'
    })}: ${u.r.m}. Nota ${u.r.n}, ${faixa(u.r.n).toLowerCase()}.` : 'Mede o resultado e avalia a execução, com nota de 0 a 100.'}${px ? ` Marcada para ${dataC(px.dia, {
      day: 'numeric',
      month: 'long'
    })}: ${PV(px.p).t}.` : ''}</p><div class="acoes"><button class="btn go" style="flex:1" data-act="avaliar1" data-v="${i}">Avaliar prova</button><button class="btn" style="flex:1" data-act="avmarca" data-v="${i}">Marcar</button></div></section>`;
  };
  function turmaV() {
    const {
        esc
      } = X,
      l = abertos(),
      topo = `<div style="padding-top:20px"><h1 tabindex="-1">Avaliação das provas</h1><p class="sub">Resultados, classificação e relatórios de cada prova.</p></div><div class="acoes"><button class="btn go" style="flex:1" data-act="avaliar1" data-v="">Avaliar prova</button><button class="btn" style="flex:1" data-act="avmarca" data-v="">Marcar avaliação</button></div>`;
    if (!l.length) return topo.split('<div class="acoes">')[0] + '<div class="cx" style="margin-top:14px"><h2>Ainda não tens atletas</h2><p style="margin:6px 0 14px">Regista o primeiro para começares a avaliar.</p><button class="btn go" data-act="atleta" data-v="">Registar atleta</button></div>';
    const T = l.map(a => ({
        a,
        l: lista(a)
      })),
      p = CRIT[S.p] ? S.p : PROVAS.map(x => x.k).sort((x, y) => T.reduce((s, t) => s + t.l.filter(e => e.p === y).length - t.l.filter(e => e.p === x).length, 0))[0],
      de = S.per === '30' ? (d => {
        d.setDate(d.getDate() - 30);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      })(new Date()) : '';
    const dias = [...new Set(T.flatMap(t => t.l.filter(e => e.p === p).map(e => e.dia)))].sort().reverse().slice(0, 30),
      dd = dias.includes(S.per) ? S.per : '',
      E = T.map(t => ({
        a: t.a,
        l: t.l.filter(e => e.p === p && e.dia >= de && (!dd || e.dia === dd))
      })),
      R = E.filter(t => t.l.length).map(t => ({
        a: t.a,
        e: [...t.l].sort((x, y) => melhorQ(p, x.r, y.r) || y.r.n - x.r.n)[0],
        u: t.l[0],
        n: t.l.length
      })).sort((x, y) => melhorQ(p, x.e.r, y.e.r) || y.e.r.n - x.e.r.n || x.a.nome.localeCompare(y.a.nome));
    let pos = 0;
    R.forEach((r, i) => {
      if (!i || melhorQ(p, R[i - 1].e.r, r.e.r) || R[i - 1].e.r.n !== r.e.r.n) pos = i + 1;
      r.pos = pos;
    });
    const tod = E.flatMap(t => t.l.map(e => ({
        a: t.a,
        e
      }))).sort((x, y) => x.e.dia < y.e.dia ? 1 : x.e.dia > y.e.dia ? -1 : (+y.e.q || 0) - (+x.e.q || 0)),
      cr = R.length ? CRIT[p].map(([k, n]) => ({
        n,
        v: R.reduce((s, r) => s + r.u.r.C.find(c => c.k === k).v, 0) / R.length
      })).sort((x, y) => x.v - y.v) : [],
      mk = l.filter(a => marcada(a)).sort((x, y) => x.px.dia < y.px.dia ? -1 : 1),
      sem = l.filter(a => a.pv.includes(p) && !T.find(t => t.a === a).l.some(e => e.p === p)),
      ap = R.filter(r => r.u.r.n >= 65).length;
    return topo + `<div class="fil pgp" role="group" aria-label="Prova">${PROVAS.map(x => `<button data-act="avver" data-v="${x.k}" aria-pressed="${x.k === p}">${x.n}</button>`).join('')}</div>
 ${dias.length ? `<label class="so-leitor" for="vper">Período</label><select id="vper" style="margin-top:12px"><option value="">Melhor marca de sempre</option><option value="30"${S.per === '30' ? ' selected' : ''}>Últimos 30 dias</option>${dias.map(d => `<option value="${d}"${d === dd ? ' selected' : ''}>Só no dia ${dataC(d)}</option>`).join('')}</select>` : ''}
 ${R.length ? `<div class="cartoes tresd"><div class="dado"><b>${R.length}</b><span>${R.length === 1 ? 'atleta avaliado' : 'atletas avaliados'}</span></div><div class="dado"><b>${Math.round(R.reduce((s, r) => s + r.u.r.n, 0) / R.length)}</b><span>nota média</span></div><div class="dado"><b>${ap}</b><span>${ap === 1 ? 'aprovado' : 'aprovados'}</span></div></div>
 <section class="sec"><h2>Classificação</h2><p class="sub">${{
      speed: 'Ganha o tempo mais baixo, já com penalizações.',
      jump: 'Ganha a maior altura. Nos empates contam os saltos nessa altura, os saltos no total e a primeira falha.',
      slides: 'Ganha quem soma mais nos melhores percursos.',
      slalom: 'Ganha quem tem mais pontos depois das penalizações.',
      base: 'Ganha quem passa melhor nos quatro testes, cada um medido para o seu nível.'
    }[p]}</p><ol class="cx avcl">${R.map(r => `<li><a href="#t-v-${esc(r.a.id)}_${r.e.id}"><b class="p${r.pos < 4 ? r.pos : 0}">${r.pos}</b><span><b>${esc(r.a.nome)}</b><small>${r.e.r.m}${r.pos > 1 && dif(p, r.e.r, R[0].e.r) !== 'igual' && r.e.r.v !== null ? `, ${dif(p, r.e.r, R[0].e.r)}` : ''}</small></span><span class="rpc"><b>${r.e.r.n}</b><small>nota</small></span></a></li>`).join('')}</ol></section>
 <section class="sec"><h2>Onde a turma precisa de trabalhar</h2><p class="sub">Média da última avaliação de cada atleta, do mais fraco para o mais forte.</p>${cr.map(c => `<div class="avb"><span class="entre"><b>${c.n}</b><span class="sub">${fx(c.v, 1)} de 5</span></span><div class="barrap"><i style="width:${c.v * 20}%"></i></div></div>`).join('')}</section>` : `<p class="cx" style="margin-top:14px">Ainda não há avaliações de ${PV(p).t}${S.per ? ' neste período' : ''}.</p>`}
 ${mk.length ? `<section class="sec"><h2>Avaliações marcadas</h2>${mk.slice(0, 30).map(a => `<div class="item"><div><b>${esc(a.nome)}</b><div class="sub">${PV(a.px.p).n}, ${dataC(a.px.dia, {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    })}${a.px.dia < hojeS() ? '. Já passou' : ''}</div></div><button class="btn" data-act="avaliar1" data-v="${esc(a.id)}|${a.px.p}">Avaliar</button></div>`).join('')}</section>` : ''}
 ${sem.length ? `<section class="sec"><h2>Por avaliar em ${PV(p).n}</h2>${sem.slice(0, 30).map(a => `<div class="item"><b>${esc(a.nome)}</b><button class="btn" data-act="avaliar1" data-v="${esc(a.id)}|${p}">Avaliar</button></div>`).join('')}</section>` : ''}
 ${tod.length ? `<section class="sec"><h2>Últimos relatórios</h2><div class="cx rels">${tod.slice(0, 20).map(({
      a,
      e
    }) => linhaE(e, `t-v-${esc(a.id)}_${e.id}`).replace('<small>' + TIPO[e.t], '<small>' + esc(a.nome) + '. ' + TIPO[e.t])).join('')}</div></section>` : ''}`;
  }
  function marcaV(v) {
    const l = abertos();
    if (!l.length) return X.aviso('Regista primeiro um atleta.');
    const a = l.find(x => x.id === v),
      p = a ? a.pv.includes(S.p) ? S.p : a.pv[0] : CRIT[S.p] ? S.p : 'slalom';
    X.folha(X.topoF('Marcar avaliação') + `<form class="form" data-form="avmarca"><div><label for="mpr">Prova</label><select id="mpr">${PROVAS.map(x => `<option value="${x.k}"${x.k === p ? ' selected' : ''}>${x.t}</option>`).join('')}</select></div><div class="avg"><div><label for="mdi">Dia</label><input type="date" id="mdi" min="${hojeS()}" value="${hojeS()}"></div><div><label for="mti">Tipo</label><select id="mti">${Object.entries(TIPO).map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></div></div><fieldset><legend>Quem vai ser avaliado</legend><div id="mqs">${quemM(p, v)}</div></fieldset><p class="err" id="mverr" role="alert"></p><button class="btn go">Marcar</button></form>`);
  }
  const quemM = (p, v = '') => abertos().filter(a => a.pv.includes(p)).map(a => `<label class="avk"><input type="checkbox" value="${X.esc(a.id)}"${!v || v === a.id ? ' checked' : ''}><span>${X.esc(a.nome)}</span></label>`).join('') || `<p class="sub">Nenhum atleta tem esta prova. Junta-a em Editar, na página do atleta.</p>`;
  async function marca(f) {
    const p = X.$('#mpr').value,
      dia = X.$('#mdi').value,
      t = X.$('#mti').value,
      q = [...f.querySelectorAll('#mqs input:checked')].map(i => i.value),
      er = X.$('#mverr'),
      b = X.$('.go', f);
    er.textContent = !diaOk(dia) || dia < hojeS() ? 'Escolhe um dia a partir de hoje.' : !q.length ? 'Escolhe pelo menos um atleta.' : '';
    if (er.textContent) return;
    b.disabled = true;
    try {
      await Promise.all(abertos().filter(a => q.includes(a.id)).map(a => Treinador.guardaFicha({
        ...a,
        px: {
          q: Date.now(),
          p,
          dia,
          t
        }
      })));
      S.p = p;
      X.fecha();
      X.manter();
      X.aviso(`Avaliação marcada para ${pl(q.length, 'atleta')}.`);
    } catch {
      b.disabled = false;
      er.textContent = 'Não ficou marcada para todos. Tenta de novo.';
    }
  }
  const acha = v => {
      const i = v.lastIndexOf('_'),
        a = Treinador.fichas().find(x => x.id === v.slice(0, i));
      return [a, a && lista(a).find(e => e.id === v.slice(i + 1))];
    },
    meuA = () => Loja.naNuvem && Nuvem.aval || null;
  const pinta = () => {
    const v = X.$('#avviv');
    if (v) v.innerHTML = vivoV(S.f);
  };
  const A = {
    avaliar1(v) {
      const [i, p] = v.split('|'),
        a = abertos().find(x => x.id === i);
      rasc();
      const abre = () => {
        S.at = i;
        if (p) S.p = p;
        S.f = a ? nova(a, p && CRIT[p] ? p : marcada(a) && a.pv.includes(a.px.p) ? a.px.p : a.pv.includes(S.p) ? S.p : a.pv[0]) : null;
        guardaR();
        X.vai('t-avalia');
      };
      if (!a) {
        if (!cheio(S.f) || S.f.ed) S.f = null;
        return X.vai('t-avalia');
      }
      if (cheio(S.f) && !S.f.ed && S.f.a !== a.id) {
        X.vai('t-avalia');
        return X.aviso('Tens uma avaliação por guardar.', 'Começar outra', () => {
          abre();
          X.manter();
        });
      }
      if (cheio(S.f) && !S.f.ed && S.f.a === a.id && (!p || p === S.f.p)) return X.vai('t-avalia');
      abre();
    },
    avprova(v) {
      if (S.f.p === v) return;
      const a = abertos().find(x => x.id === S.f.a),
        g = S.f,
        o = cheio(g);
      if (S.cr) paraCr();
      S.f = {
        ...nova(a, v),
        t: g.t,
        dia: g.dia
      };
      guardaR();
      X.manter();
      if (o) X.aviso('Mudaste de prova.', 'Anular', () => {
        S.f = g;
        guardaR();
        X.manter();
      });
    },
    avtipo(v) {
      S.f.t = v;
      if (S.f.p === 'speed' && v === 'prova') S.f.d.te = S.f.d.te.slice(0, 2);
      guardaR();
      X.manter();
    },
    avcrit(v, b) {
      const [k, n] = v.split('|'),
        c = CRIT[S.f.p].find(x => x[0] === k);
      S.f.c[k] = +n;
      guardaR();
      const s = b.closest(".avq");
      s.querySelectorAll('.avn button').forEach((x, i) => x.setAttribute('aria-checked', i === n - 1));
      X.$(".avz", s).innerHTML = `<b>${N5[n - 1]}.</b> ${c[3][n - 1]}`;
      pinta();
    },
    avmais(v) {
      var _X$$;
      S.f.d[v].push({});
      guardaR();
      X.manter();
      (_X$$ = X.$(`#v${v}-${S.f.d[v].length - 1}-${v === 'te' ? 's' : 'c'}`)) === null || _X$$ === void 0 || _X$$.focus();
    },
    avjunta(v) {
      var _S$f$d$pe$v, _S$f$d$pe$v$s, _X$$2;
      ((_S$f$d$pe$v$s = (_S$f$d$pe$v = S.f.d.pe[v]).s) !== null && _S$f$d$pe$v$s !== void 0 ? _S$f$d$pe$v$s : _S$f$d$pe$v.s = []).push({});
      guardaR();
      X.manter();
      (_X$$2 = X.$(`#vs${v}-${S.f.d.pe[v].s.length - 1}`)) === null || _X$$2 === void 0 || _X$$2.focus();
    },
    avcr(v) {
      const i = +v;
      if (S.cr) {
        const m = S.cr.i === i;
        paraCr();
        X.manter();
        if (m) return;
      }
      S.cr = {
        i,
        t: performance.now()
      };
      const b = X.$(`[data-act=avcr][data-v="${i}"]`);
      if (b) b.textContent = 'Parar';
      clearInterval(rel);
      rel = setInterval(() => {
        const c = S.cr && X.$(`#vte-${S.cr.i}-s`);
        if (!c) {
          if (S.cr && X.rota() !== 't-avalia') {
            clearInterval(rel);
            S.cr = null;
          }
          return;
        }
        c.value = fx((performance.now() - S.cr.t) / 1000, 2);
      }, 60);
    },
    avlimpa() {
      const g = S.f;
      if (S.cr) {
        clearInterval(rel);
        S.cr = null;
      }
      if (g.ed) {
        S.f = null;
        guardaR();
        return X.vai(`t-v-${g.a}_${g.ed}`);
      }
      const a = abertos().find(x => x.id === g.a);
      S.f = nova(a, g.p);
      guardaR();
      X.manter();
      if (cheio(g)) X.aviso('Avaliação limpa.', 'Anular', () => {
        S.f = g;
        guardaR();
        X.manter();
      });
    },
    avver(v) {
      var _X$$3;
      S.p = v;
      if (X.rota() === 't-provas') S.per = '';
      X.manter();
      (_X$$3 = X.$(`[data-act=avver][data-v="${v}"]`)) === null || _X$$3 === void 0 || _X$$3.focus({
        preventScroll: true
      });
    },
    avoutro(v) {
      const [p, i] = v.split('|'),
        l = abertos().filter(a => a.pv.includes(p)),
        n = l[(l.findIndex(a => a.id === i) + 1) % l.length];
      if (!n || n.id === i) {
        X.aviso(`Mais ninguém tem ${PV(p).n} como prova.`);
        return;
      }
      S.p = p;
      S.f = null;
      A.avaliar1(n.id + '|' + p);
    },
    avedita(v) {
      const [a, e] = acha(v);
      if (!e) return;
      const d = JSON.parse(JSON.stringify(e.d));
      if (e.p === 'slides') while (d.pe.length < 5) d.pe.push({
        s: [{}]
      });
      S.f = {
        a: a.id,
        p: e.p,
        t: e.t,
        dia: e.dia,
        nv: e.nv,
        m: e.m ? String(e.m).replace('.', ',') : '',
        d,
        c: {
          ...e.c
        },
        x: e.x || '',
        ed: e.id
      };
      guardaR();
      X.vai('t-avalia');
    },
    avapaga(v) {
      const [a, e] = acha(v);
      if (!e) return;
      Treinador.guardaFicha({
        ...a,
        pr: a.pr.filter(x => x.id !== e.id)
      }).then(() => {
        X.vai('t-p-' + a.id);
        X.aviso('Avaliação apagada.', 'Anular', () => {
          const b = Treinador.fichas().find(x => x.id === a.id);
          if (b) Treinador.guardaFicha({
            ...b,
            pr: [a.pr.find(x => x.id === e.id), ...(b.pr || [])]
          }).then(X.manter, () => X.aviso('Não foi possível anular.'));
        });
      }, () => X.aviso('Não foi possível apagar. Tenta de novo.'));
    },
    avmarca(v) {
      marcaV(v);
    },
    avdesm(v) {
      const a = Treinador.fichas().find(x => x.id === v);
      if (!a) return;
      const {
        px,
        ...n
      } = a;
      Treinador.guardaFicha(n).then(() => {
        X.manter();
        X.aviso('Avaliação desmarcada.');
      }, () => X.aviso('Não foi possível desmarcar.'));
    },
    async avpart(v) {
      const m = v[0] === '_',
        a = m ? meuA() : acha(v)[0],
        e = m ? lista(a).find(x => x.id === v.slice(1)) : acha(v)[1];
      if (!e) return;
      const t = texto(m ? X.U.nome || '' : a.nome, e);
      if (navigator.share) try {
        return await navigator.share({
          title: 'Relatório da avaliação',
          text: t
        });
      } catch (x) {
        if (x.name === 'AbortError') return;
      }
      try {
        await navigator.clipboard.writeText(t);
        X.aviso('Relatório copiado. Cola numa mensagem.');
      } catch {
        X.aviso('O telefone não deixou copiar.');
      }
    }
  };
  document.addEventListener('input', e => {
    var _t$dataset, _t$dataset2;
    const t = e.target,
      k = (_t$dataset = t.dataset) === null || _t$dataset === void 0 ? void 0 : _t$dataset.vk,
      c = (_t$dataset2 = t.dataset) === null || _t$dataset2 === void 0 ? void 0 : _t$dataset2.vf;
    if (!S.f || !k && !c) return;
    X.$('#averr').textContent = '';
    if (k && t.type === 'checkbox') {
      poe(k, t.checked);
      if (k === 'fin') {
        if (t.checked && S.f.d.pe.length < 5) S.f.d.pe.push({
          s: [{}]
        });
        guardaR();
        X.manter();
        return;
      }
    } else if (k) poe(k, k === 'mx' ? +t.value : t.value);else if (c === 'a') {
      const a = abertos().find(x => x.id === t.value),
        g = S.f;
      if (!a) return;
      const p = a.pv.includes(g.p) ? g.p : a.pv[0];
      if (S.cr) {
        clearInterval(rel);
        S.cr = null;
      }
      S.f = {
        ...nova(a, p),
        t: g.t,
        dia: g.dia
      };
      guardaR();
      X.manter();
      if (cheio(g)) X.aviso('Mudaste de atleta. A avaliação começou de novo.', 'Anular', () => {
        S.f = g;
        guardaR();
        X.manter();
      });
      return;
    } else S.f[c] = t.value;
    guardaR();
    if (k === 'mx') {
      X.manter();
      return;
    }
    pinta();
  });
  document.addEventListener('change', e => {
    if (e.target.id === 'vper') {
      var _X$$4;
      S.per = e.target.value;
      X.manter();
      (_X$$4 = X.$('#vper')) === null || _X$$4 === void 0 || _X$$4.focus({
        preventScroll: true
      });
    }
    if (e.target.id === 'mpr') X.$('#mqs').innerHTML = quemM(e.target.value);
  });
  const meu = () => {
    const a = meuA();
    return a && (lista(a).length || marcada(a)) ? `<section class="sec"><h2>Avaliação das provas</h2>${painel({
      ...a,
      pv: []
    }, true)}</section>` : '';
  };
  return {
    A,
    cartao,
    meu,
    tem: a => lista(a).length,
    envia: (f, t) => f === 'avalia' ? (guarda(t), true) : f === 'avmarca' ? (marca(t), true) : false,
    vista: v => v === 'provas' ? turmaV() : v === 'avalia' ? avaliaV() : v.startsWith('p-') ? atletaV(v.slice(2)) : (([a, e]) => relV(a, e))(acha(v.slice(2))),
    eMinha: v => v === 'provas' || v === 'avalia' || v.startsWith('p-') || v.startsWith('v-'),
    vMeu: id => X.cab('Avaliação') + relV(meuA(), lista(meuA()).find(e => e.id === id), true),
    conta,
    TAB,
    nivS,
    liga(x) {
      X = x;
    }
  };
})();