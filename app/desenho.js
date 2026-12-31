const Desenho = (() => {
  let MP = {};
  const W = 80,
    PI = Math.PI,
    cos = Math.cos,
    sin = Math.sin,
    G = 180 / PI,
    liso = u => {
      u = Math.max(0, Math.min(1, u));
      return u * u * (3 - 2 * u);
    },
    misto = (a, b, u) => a + (b - a) * u;
  const onda = (px, a = 26) => a * cos(PI * px / W);
  const segue = (pos, tras, vira = [0, 0]) => q => {
    const a = pos(q - .01),
      b = pos(q + .01),
      c = pos(q);
    return {
      c: q * W,
      F: c.map((p, i) => {
        var _p$r;
        return {
          ...p,
          r: (_p$r = p.r) !== null && _p$r !== void 0 ? _p$r : Math.atan2(b[i].y - a[i].y, b[i].x - a[i].x) * G + (tras ? 180 : 0) + vira[i]
        };
      })
    };
  };
  const pousa = p => {
    const k = p.m === 'p' ? 14 : p.m === 'h' ? -14 : 0,
      h = p.r / G;
    p.x -= k * cos(h);
    p.y -= k * sin(h);
    return p;
  };
  const troca = (l, t) => t ? [l[1], l[0]] : l;
  const el = {
    snake: o => segue(q => [{
      x: q * W - 25,
      y: onda(q * W - 25),
      m: o.m[0]
    }, {
      x: q * W + 25,
      y: onda(q * W + 25),
      m: o.m[1]
    }], o.t),
    fish: o => segue(q => {
      const a = 9 + 21 * cos(PI * q) ** 2;
      return troca([{
        x: q * W,
        y: -a,
        m: o.m[0]
      }, {
        x: q * W,
        y: a,
        m: o.m[1]
      }], o.t);
    }, o.t),
    cross: o => segue(q => {
      const a = q * W + 17,
        b = q * W - 17;
      return troca([{
        x: a,
        y: -28 * cos(PI * a / W),
        m: o.m[0]
      }, {
        x: b,
        y: 28 * cos(PI * b / W),
        m: o.m[1]
      }], o.t);
    }, o.t),
    nelson: o => segue(q => {
      const g = 20 + 12 * cos(2 * PI * q);
      return [{
        x: q * W + 26,
        y: onda(q * W + 26),
        m: 'c'
      }, {
        x: q * W + 8 - g * 1.4,
        y: onda(q * W + 8 - g * 1.4, 30),
        m: 'c'
      }];
    }, o.t),
    um: o => q => {
      const b = segue(q => [{
          x: q * W,
          y: onda(q * W),
          m: o.m[1]
        }], o.t)(q),
        p = o.solto ? b.F[0] : pousa(b.F[0]),
        h = p.r / G,
        k = o.perna || [-26, -12, 20];
      return {
        c: b.c,
        F: [{
          x: p.x + k[0] * cos(h) - k[1] * sin(h),
          y: p.y + k[0] * sin(h) + k[1] * cos(h),
          r: p.r + k[2],
          m: 'c',
          a: 1
        }, p]
      };
    },
    shift: o => q => {
      const tri = v => {
          const u = (v % 2 + 2) % 2;
          return u < 1 ? 26 - 52 * u : -26 + 52 * (u - 1);
        },
        f = (q % 1 + 1) % 1,
        l = Math.floor(q) % 2 ? 1 : -1,
        r = l * 33 * (f < .12 ? liso(.5 + f / .24) * 2 - 1 : f > .88 ? 1 - 2 * liso((f - .88) / .24) : 1);
      const p = pousa({
        x: q * W,
        y: tri(q),
        r,
        m: o.m[1]
      });
      return {
        c: q * W,
        F: [{
          x: p.x - 24,
          y: p.y - 14,
          r: r + 18,
          m: 'c',
          a: 1
        }, p]
      };
    },
    seven: o => q => {
      const b = el.um({
          ...o,
          t: 0,
          solto: 1
        })(q),
        n = Math.floor(q / o.vez),
        f = q / o.vez - n,
        g = (n + liso((f - .5) * o.vez + .5)) * 180 + (o.t ? 180 : 0),
        h = g / G,
        p = b.F[1];
      p.r += g;
      pousa(p);
      const r = p.r / G;
      b.F[0] = {
        x: p.x - 24 * cos(r) + 13 * sin(r),
        y: p.y - 24 * sin(r) - 13 * cos(r),
        r: p.r + 18,
        m: 'c',
        a: 1
      };
      return b;
    },
    eagle: o => segue(q => [{
      x: q * W + 24,
      y: onda(q * W + 24),
      m: o.m[0]
    }, {
      x: q * W - 24,
      y: onda(q * W - 24),
      m: o.m[1]
    }], 0, o.inv ? [180, 0] : [0, 180]),
    eaglecross: o => segue(q => {
      const a = q * W + 20,
        b = q * W - 20;
      return [{
        x: a,
        y: 28 * cos(PI * a / W),
        m: 'c'
      }, {
        x: b,
        y: -28 * cos(PI * b / W),
        m: 'c'
      }];
    }, 0, [0, 180]),
    cobra: () => q => {
      const t = 24 * sin(PI * q),
        a = q * W + 13,
        b = q * W - 13;
      return {
        c: q * W,
        F: [{
          x: a,
          y: onda(a, 31) + 4,
          r: t,
          m: 'c'
        }, {
          x: b,
          y: onda(b, 31) - 4,
          r: t,
          m: 'c'
        }]
      };
    },
    lado: o => q => {
      const v = liso(((q * 2 % 2 + 2) % 2 < 1 ? q * 2 % 1 : 1 - q * 2 % 1) * 2 - .5),
        d = misto(-34, 34, v),
        xl = q * W + 20,
        xr = q * W - 20,
        s = o.salto ? Math.max(0, sin(2 * PI * q) ** 2 - .35) * 1.5 : 0;
      return {
        c: q * W,
        F: [{
          x: xl,
          y: 30 * cos(PI * xl / W),
          r: 90 + d,
          m: 'c',
          s
        }, {
          x: xr,
          y: -30 * cos(PI * xr / W),
          r: 90 - d,
          m: 'c',
          s
        }]
      };
    },
    limpa: () => q => {
      const n = Math.floor(q),
        f = q - n,
        k = n % 2 ? 1 : -1,
        u = liso((f - .3) / .4),
        y = misto(k, -k, u) * 28,
        s = f > .3 && f < .7 ? sin((f - .3) / .4 * PI) : 0;
      return {
        c: q * W,
        F: [{
          x: q * W,
          y: y - 8,
          r: 0,
          m: 'c',
          s
        }, {
          x: q * W,
          y: y + 8,
          r: 0,
          m: 'c',
          s
        }]
      };
    },
    pernas: () => q => {
      const a = 36 * sin(2 * PI * q),
        b = 36 * sin(2 * PI * q + PI / 2);
      return {
        c: 0,
        F: [{
          x: 28,
          y: 16 * sin(2 * PI * q),
          r: 90 + a,
          m: 'c'
        }, {
          x: -28,
          y: -16 * sin(2 * PI * q),
          r: 90 - b,
          m: 'c'
        }]
      };
    },
    compasso: o => q => {
      const n = Math.floor(q / 2.4),
        f = q / 2.4 - n,
        v = Math.min(1, f / .68),
        e = liso((f - .68) / .32),
        x = (n * 2 + .5) * W + e * 2 * W,
        t = v * 2 * PI,
        g = t * G + (o.t ? 180 : 0),
        h = g / G,
        sobe = e > 0 && e < 1 ? -34 * Math.min(1, sin(PI * e) * 2) : 0,
        z = o.plano ? 0 : 14,
        R = o.plano ? 23 : 0;
      const roda = {
          x: x + 62 * sin(t),
          y: -62 * cos(t),
          r: g,
          m: 'c'
        },
        eixo = {
          x: x - z * cos(h) + R * sin(t),
          y: sobe - z * sin(h) - R * cos(t),
          r: g,
          m: o.plano ? 'c' : 'p',
          a: sobe < -6 ? 1 : 0
        };
      return {
        c: x + 12,
        F: o.t ? [eixo, roda] : [roda, eixo]
      };
    },
    oito: o => q => {
      const t = q * PI / 1.6,
        P = t => [120 + 142 * sin(t), 58 * sin(2 * t)],
        a = P(t - .01),
        b = P(t + .01),
        [x, y] = P(t),
        r = Math.atan2(b[1] - a[1], b[0] - a[0]) * G + (o.t ? 180 : 0),
        h = r / G,
        k = liso(.5 + sin(t) * 1.6),
        s = k > .03 && k < .97,
        ex = misto(40, 200, k);
      return {
        c: 120,
        F: troca([{
          x,
          y,
          r,
          m: 'c'
        }, {
          x: ex - 14 * cos(h),
          y: (s ? -34 * sin(PI * k) : 0) - 14 * sin(h),
          r,
          m: 'p',
          a: s ? 1 : 0
        }], o.t)
      };
    },
    lua: o => q => {
      const f = Math.max(0, Math.min(1, q / 2)),
        t = (liso(f) * 180 + (o.t ? 180 : 0)) / G;
      return {
        c: 0,
        F: [-1, 1].map(l => ({
          x: -l * 34 * sin(t),
          y: l * 34 * cos(t),
          r: t * G + l * o.ab * 34,
          m: 'c'
        }))
      };
    },
    giro: o => q => {
      const u = Math.max(0, q),
        t = u * PI + (o.t ? PI : 0),
        R = o.cone ? 30 : 15,
        c = o.cone ? 0 : W / 2;
      return {
        c,
        F: [-1, 1].map((l, i) => ({
          x: c - l * R * sin(t),
          y: l * R * cos(t),
          r: t * G,
          m: o.m[i]
        }))
      };
    },
    giro1: o => q => {
      const t = q * PI,
        x = 36 * sin(t),
        y = -36 * cos(t),
        r = t * G + (o.t ? 180 : 0),
        h = r / G;
      return {
        c: 0,
        F: [{
          x: x - 24 * cos(h) + 14 * sin(h),
          y: y - 24 * sin(h) - 14 * cos(h),
          r: r + 18,
          m: 'c',
          a: 1
        }, {
          x,
          y,
          r,
          m: o.m[1]
        }]
      };
    }
  };
  const VOLTA = {
    seven: o => [o.vez * 2, o.vez * 2],
    compasso: () => [2.4, 2],
    oito: () => [3.2, 0],
    pernas: () => [1, 0],
    giro: () => [2, 0],
    giro1: () => [2, 0],
    lua: () => [2, 0]
  };
  const P = (nome, e, o = {}) => ({
    nome,
    e,
    o: {
      m: ['c', 'c'],
      t: 0,
      ...o,
      ...(o.m ? {
        m: [...o.m]
      } : {})
    }
  });
  const T = {
      t: 1
    },
    TXT = {
      snake: 'Os dois patins fazem o mesmo caminho em curva. O pé da frente abre a passagem e o de trás segue o rasto.',
      fish: 'Os dois patins abrem ao mesmo tempo, um para cada lado do cone, e fecham no espaço entre cones.',
      cross: 'Em cada cone, um pé passa por cada lado. No espaço entre cones os caminhos cruzam-se, com um pé à frente do outro.',
      nelson: 'O pé da frente faz a curva do Snake. O de trás chega-se a ele e volta a afastar-se, uma vez por cone.',
      um: 'Um só patim faz a linha toda em curva. A outra perna vai no ar e não toca no chão.',
      shift: 'Um só patim avança em ziguezague. Entre dois cones vai direito, e em cada cone muda de direção.',
      seven: 'Um só patim segue a curva dos cones e roda meia volta, ora de frente, ora de costas.',
      eagle: 'Os calcanhares ficam virados um para o outro. Uma ponta aponta para o fim da linha e a outra para o início.',
      eaglecross: 'Os pés mantêm a posição do Eagle e passam por lados contrários de cada cone. Entre cones, os caminhos cruzam-se.',
      cobra: 'As pernas vão cruzadas e juntas. Os dois patins torcem para o mesmo lado, e depois para o outro.',
      lado: 'Vais de lado para a linha. Os pés trocam entre V (pontas afastadas) e A (pontas juntas), e é essa troca que te faz andar.',
      limpa: 'Os dois pés vão juntos e saltam de um lado da linha para o outro.',
      pernas: 'Quase não sais do sítio. Os pés rodam à vez, um depois do outro, com o cone entre eles.',
      compasso: 'Um pé fica na ponta e serve de eixo. O outro dá a volta à volta dele, com as rodas todas no chão. Depois passas aos cones seguintes.',
      oito: 'O pé que rola desenha um 8 à volta dos cones. O outro fica na ponta e muda de eixo a meio.',
      giro: 'O corpo dá a volta completa sobre si, com os pés próximos.',
      giro1: 'Um só patim dá a volta ao cone. A outra perna vai no ar.'
    };
  const HT = {
      m: ['p', 'h']
    },
    HH = {
      m: ['h', 'h']
    },
    TT = {
      m: ['p', 'p']
    },
    pe = m => ({
      m: ['c', m]
    }),
    frenteP = [44, 0, 0],
    lado = [34, -24, -20];
  const CR = P('Cross', 'cross'),
    BC = P('Back Cross', 'cross', T),
    CF = P('Compasso de frente', 'compasso'),
    CB = P('Compasso de costas', 'compasso', T),
    LV = P('Meia-lua em V', 'lua', {
      ab: 1
    }),
    LA = P('Meia-lua em A', 'lua', {
      ab: -1,
      t: 1
    });
  const D = {
    'fish': [P('', 'fish')],
    'back fish': [P('', 'fish', T)],
    'toe toe fish': [P('', 'fish', TT)],
    'heel back fish': [P('', 'fish', {
      ...T,
      ...HH
    })],
    'sitting fish': [P('', 'fish')],
    'toe toe squatting fish': [P('', 'fish', TT)],
    'snake': [P('', 'snake')],
    'back snake': [P('', 'snake', T)],
    'heel toe': [P('', 'snake', HT)],
    'heel toe snake': [P('', 'snake', HT)],
    'heel toe backward': [P('', 'snake', {
      t: 1,
      m: ['h', 'p']
    })],
    'heel toe snake backward': [P('', 'snake', {
      t: 1,
      m: ['h', 'p']
    })],
    'heel heel snake': [P('', 'snake', HH)],
    'heel heel snake backward': [P('', 'snake', {
      ...T,
      ...HH
    })],
    'toe toe snake': [P('', 'snake', TT)],
    'toe toe snake backward': [P('', 'snake', {
      ...T,
      ...TT
    })],
    'five wheels': [P('', 'snake', {
      m: ['p', 'c']
    })],
    'small car': [P('', 'snake', HT)],
    'cross': [CR].map(c => ({
      ...c,
      nome: ''
    })),
    'back cross': [P('', 'cross', T)],
    'heel toe cross': [P('', 'cross', HT)],
    'heel toe cross backward': [P('', 'cross', {
      ...T,
      ...HT
    })],
    'heel heel cross': [P('', 'cross', HH)],
    'heel heel cross backward': [P('', 'cross', {
      ...T,
      ...HH
    })],
    'toe toe cross': [P('', 'cross', TT)],
    'toe toe cross backward': [P('', 'cross', {
      ...T,
      ...TT
    })],
    'nelson': [P('', 'nelson')],
    'nelson snake': [P('', 'nelson')],
    'back nelson': [P('', 'nelson', T)],
    'one foot': [P('', 'um')],
    'one foot backward': [P('', 'um', T)],
    'toe wheeling': [P('', 'um', pe('p'))],
    'toe wheeling backward': [P('', 'um', {
      ...T,
      ...pe('p')
    })],
    'heel wheeling forward': [P('', 'um', pe('h'))],
    'heel wheeling backward': [P('', 'um', {
      ...T,
      ...pe('h')
    })],
    'footgun': [P('', 'um', {
      perna: frenteP
    })],
    'back footgun': [P('', 'um', {
      ...T,
      perna: frenteP
    })],
    'toe footgun': [P('', 'um', {
      ...pe('p'),
      perna: frenteP
    })],
    'back toe footgun': [P('', 'um', {
      ...T,
      ...pe('p'),
      perna: frenteP
    })],
    'christie': [P('', 'um', {
      perna: lado
    })],
    'back christie': [P('', 'um', {
      ...T,
      perna: lado
    })],
    'toe christie': [P('', 'um', {
      ...pe('p'),
      perna: lado
    })],
    'back toe christie': [P('', 'um', {
      ...T,
      ...pe('p'),
      perna: lado
    })],
    'shift flat': [P('', 'shift')],
    'toe shift': [P('', 'shift', pe('p'))],
    'heel shift': [P('', 'shift', pe('h'))],
    'seven': [P('', 'seven', {
      vez: 1
    })],
    'heel seven': [P('', 'seven', {
      vez: 1,
      ...pe('h')
    })],
    'toe seven': [P('', 'seven', {
      vez: 1,
      ...pe('p')
    })],
    'back toe seven': [P('', 'seven', {
      vez: 1,
      t: 1,
      ...pe('p')
    })],
    'toe machine': [P('', 'seven', {
      vez: .5,
      ...pe('p')
    })],
    'day night': [P('', 'seven', {
      vez: 2
    })],
    'toe day night': [P('', 'seven', {
      vez: 2,
      ...pe('p')
    })],
    'heel day night': [P('', 'seven', {
      vez: 2,
      ...pe('h')
    })],
    'eagle': [P('', 'eagle')],
    'eagle snake': [P('', 'eagle')],
    'heel heel eagle': [P('', 'eagle', HH)],
    'reverse eagle': [P('', 'eagle', {
      inv: 1
    })],
    'eagle cross': [P('', 'eaglecross')],
    'cobra': [P('', 'cobra')],
    'x': [P('', 'lado')],
    'crab': [P('', 'lado')],
    'x jump': [P('', 'lado', {
      salto: 1
    })],
    'wiper': [P('', 'limpa')],
    'crazy leg': [P('', 'pernas', {
      cone: 1
    })],
    'volt': [P('', 'compasso')],
    'j turn': [P('', 'compasso')],
    'fan volt': [P('', 'compasso', {
      plano: 1
    })],
    '8': [P('', 'oito')],
    'back 8': [P('', 'oito', T)],
    'toe toe spinning': [P('', 'giro', {
      cone: 1,
      ...TT
    })],
    'back one foot spin': [P('', 'giro1', {
      cone: 1,
      t: 1
    })],
    'crazy': [CR, BC],
    'sun': [CR, CF, CB, BC],
    'crazy sun': [CR, CF, CB, BC],
    'mabrouk': [CR, LV, BC, LA],
    'italian': [BC, LV, LA],
    'total cross': [CR, P('Rotação e troca de base', 'lua', {
      ab: 0
    }), BC],
    'mexican': [P('Back Nelson', 'nelson', T), CR, P('Giro', 'giro')]
  };
  const PARTE = {
    'Cross': 'cruza de frente entre os cones.',
    'Back Cross': 'o mesmo cruzamento, de costas.',
    'Compasso de frente': 'um pé na ponta serve de eixo e o outro dá a volta, a andar para a frente.',
    'Compasso de costas': 'o mesmo compasso, com o pé que rola a andar para trás.',
    'Meia-lua em V': 'meia volta com as pontas dos pés para fora.',
    'Meia-lua em A': 'meia volta com as pontas dos pés para dentro.',
    'Rotação e troca de base': 'meia volta para passar de frente para costas. O pé que levava o peso muda.',
    'Back Nelson': 'entra de costas, com um pé a aproximar-se do outro.',
    'Giro': 'o cruzamento puxa a volta completa.'
  };
  const RODA = {
    c: 'todas as rodas no chão',
    p: 'só a roda da ponta',
    h: 'só a roda do calcanhar'
  };
  const de = m => D[m.nome.toLowerCase()] || null;
  function pes(m) {
    const l = de(m);
    if (!l) return '';
    if (l.length > 1) return `<ol class="nums">${l.map(p => `<li><span><b>${p.nome}:</b> ${PARTE[p.nome]}</span></li>`).join('')}</ol>`;
    const p = l[0],
      e = p.e,
      um = ['um', 'shift', 'seven', 'giro1'].includes(e),
      n = m.nome.toLowerCase();
    let t = TXT[e];
    if (n === 'crab') t = 'Vais de lado para a linha. Em cada troca entre A e V, um pé avança e o outro recua, e passam por lados contrários do cone.';
    if (p.o.salto) t += ' Cada troca é feita com um pequeno salto.';
    if (e === 'eagle' && p.o.inv) t = 'As pontas dos pés ficam viradas uma para a outra, e os calcanhares para fora.';
    if (p.o.plano) t = 'O patim de dentro dá uma volta pequena e o de fora uma volta grande. Os dois rolam: ninguém fica parado na ponta.';
    if (p.o.vez === 2) t = 'Um só patim faz a linha. Vai uns cones de frente, roda meia volta e continua de costas.';
    if (p.o.vez === .5) t = 'Um só patim, sempre na ponta, roda sem parar enquanto avança na linha.';
    if (e === 'um' && p.o.perna === frenteP) t = 'Um só patim faz a linha em curva. A outra perna vai esticada para a frente, no ar.';
    if (e === 'um' && p.o.perna === lado) t = 'Um só patim faz a linha em curva. A outra perna vai esticada, no ar.';
    const [a, b] = p.o.m,
      rodas = e === 'compasso' && !p.o.plano || e === 'oito' ? 'um pé só na roda da ponta, o outro com todas' : um ? RODA[b] : a === b ? RODA[a] : e === 'snake' ? `pé da frente: ${RODA[b]}. Pé de trás: ${RODA[a]}` : `um pé: ${RODA[a]}. Outro pé: ${RODA[b]}`;
    const dir = ['seven'].includes(e) ? 'muda entre frente e costas' : ['lado', 'eagle', 'eaglecross', 'pernas'].includes(e) ? 'de lado para a linha' : ['giro', 'giro1'].includes(e) ? 'à volta de um cone' : p.o.t ? 'de costas' : 'de frente';
    return `<p>${t}</p><dl class="fic"><div><dt>Direção</dt><dd>${dir}</dd></div><div><dt>Rodas</dt><dd>${rodas}</dd></div><div><dt>Pés no chão</dt><dd>${um ? 'um' : p.o.salto || e === 'limpa' ? 'os dois, com saltos' : 'os dois'}</dd></div></dl>`;
  }
  const BOTA = '<path class="b" d="M-18-6.500H8Q20-6.500 20 0T8 6.500H-18Q-22 0-18-6.500Z"/><path class="pt" d="M11-6.300Q20-5.500 20 0T11 6.300Q14 0 11-6.300Z"/>' + [-14, -4.700, 4.700, 14].map((x, i) => `<circle class="w w${i}" cx="${x}" r="2.600"/>`).join('');
  let n = 0;
  function html(m) {
    const l = de(m);
    if (!l) return '';
    const ms = l.flatMap(p => [p.o.m[0], p.o.m[1], ...(['compasso', 'oito'].includes(p.e) && !p.o.plano ? ['p'] : [])]),
      ar = l.some(p => ['um', 'shift', 'seven', 'giro1'].includes(p.e));
    return `<figure class="des" data-des="${m.id}"><svg viewBox="0 -90 360 180" role="img" aria-label="Desenho visto de cima com o caminho dos pés em ${m.nome.replace(/[<>&"]/g, '')}"><g class="mundo"><g class="cones"></g><path class="fut e"/><path class="fut d"/><path class="ras e"/><path class="ras d"/><g class="pe e">${BOTA}</g><g class="pe d">${BOTA}</g></g></svg>
 ${l.length > 1 ? `<div class="partes" role="group" aria-label="Partes da manobra">${l.map((p, i) => `<button data-act="desparte" data-v="${i}" aria-pressed="${!i}">${i + 1}. ${p.nome}</button>`).join('')}</div>` : ''}
 <figcaption><span class="lg"><i class="e"></i>Pé esquerdo</span><span class="lg"><i class="d"></i>Pé direito</span><button class="link" data-act="despara">Parar</button><small>A ponta amarela é a frente do patim.${ar ? ' O pé transparente vai no ar.' : ''}${ms.some(x => x !== 'c') ? ' Se só vês uma roda, é essa que fica no chão.' : ''}${l.length > 1 ? ' As partes aparecem uma de cada vez. Na linha, saem ligadas.' : ''}</small></figcaption></figure>`;
  }
  const vivos = new Map(),
    calmo = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0,
    antes = 0;
  const toca = f => {
    const k = f.m === 'p' ? 14 : f.m === 'h' ? -14 : 0,
      h = f.r / G;
    return [f.x + k * cos(h), f.y + k * sin(h)];
  };
  function risco(p, a, b) {
    const d = ['', ''],
      on = [0, 0];
    for (let q = a; q <= b + .001; q += .05) p.f(q).F.forEach((f, i) => {
      if (f.a || f.s > .15) {
        on[i] = 0;
        return;
      }
      const [x, y] = toca(f);
      d[i] += (on[i] ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      on[i] = 1;
    });
    return d;
  }
  const fixo = e => ['lua', 'giro'].includes(e);
  function monta(s, i) {
    var _VOLTA$p$e;
    s.i = i;
    const p = s.l[i],
      [v, x] = ((_VOLTA$p$e = VOLTA[p.e]) === null || _VOLTA$p$e === void 0 ? void 0 : _VOLTA$p$e.call(VOLTA, p.o)) || [2, 2];
    s.p = {
      ...p,
      f: el[p.e](p.o),
      v,
      x
    };
    s.q = 0;
    s.voltas = 0;
    const um = p.o.cone,
      ini = x ? -3.2 : 0,
      fim = x ? v + 5 : v;
    s.g.querySelector('.cones').innerHTML = (um ? [0] : Array.from({
      length: 18
    }, (_, k) => k - 6)).map(k => `<path d="M${k * W - 9} 9 ${k * W - 4}-10h8l5 19Z"/>`).join('');
    const d = risco(s.p, ini, fim);
    s.fut.forEach((e, k) => e.setAttribute('d', d[k] || 'M0 0'));
    s.fig.querySelectorAll('[data-act=desparte]').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    quadro(s);
  }
  function quadro(s) {
    const p = s.p,
      z = p.f(s.q);
    s.g.setAttribute('transform', `translate(${(180 - z.c - (p.x ? 20 : 0)).toFixed(1)} 0)`);
    const d = risco(p, p.x ? s.q - 2 : Math.max(0, s.q - (fixo(p.e) ? 2 : 1.2)), s.q);
    z.F.forEach((f, k) => {
      s.ras[k].setAttribute('d', d[k] || 'M0 0');
      const e = s.pe[k],
        j = 1 + (f.s || 0) * .28;
      e.setAttribute('transform', `translate(${f.x.toFixed(1)} ${(f.y - (f.s || 0) * 7).toFixed(1)}) rotate(${f.r.toFixed(1)}) scale(${j.toFixed(2)})`);
      const c = 'pe ' + (k ? 'd' : 'e') + ' m' + f.m + (f.a ? ' ar' : '');
      if (e.getAttribute('class') !== c) e.setAttribute('class', c);
    });
  }
  function passo(t) {
    raf = 0;
    const dt = Math.min(.1, (t - antes) / 1000);
    if (dt < .028) {
      raf = requestAnimationFrame(passo);
      return;
    }
    antes = t;
    let ha = false;
    for (const [f, s] of vivos) {
      if (!f.isConnected) {
        olho === null || olho === void 0 || olho.unobserve(f);
        vivos.delete(f);
        continue;
      }
      if (!s.on || !s.ve) continue;
      ha = true;
      s.q += dt * .85;
      const p = s.p;
      if (s.q >= p.v) {
        s.voltas++;
        if (s.l.length > 1 && s.voltas >= (p.v <= 2 && !fixo(p.e) ? 2 : 1) && !s.preso) {
          if (fixo(p.e) && s.q < p.v + .5) {
            s.voltas = 0;
            const q = s.q;
            s.q = p.v;
            quadro(s);
            s.q = q;
            continue;
          }
          monta(s, (s.i + 1) % s.l.length);
          continue;
        }
        if (p.e === 'lua') {
          if (s.q < p.v + .5) {
            const q = s.q;
            s.q = p.v;
            quadro(s);
            s.q = q;
            continue;
          }
          s.q = 0;
        } else s.q -= p.v;
      }
      quadro(s);
    }
    if (ha) raf = requestAnimationFrame(passo);
  }
  const acorda = () => {
    if (!raf) {
      antes = performance.now();
      raf = requestAnimationFrame(passo);
    }
  };
  const olho = self.IntersectionObserver ? new IntersectionObserver(l => {
    l.forEach(e => {
      const s = vivos.get(e.target);
      if (s) s.ve = e.isIntersecting;
    });
    acorda();
  }, {
    rootMargin: '40px'
  }) : null;
  function liga() {
    document.querySelectorAll('.des[data-des]').forEach(fig => {
      if (vivos.has(fig)) return;
      const m = MP[fig.dataset.des],
        l = m && de(m);
      if (!l) return;
      const q = c => [...fig.querySelectorAll(c)],
        s = {
          fig,
          l,
          g: fig.querySelector('.mundo'),
          fut: q('.fut'),
          ras: q('.ras'),
          pe: q('.pe'),
          on: !calmo.matches,
          ve: !olho
        };
      vivos.set(fig, s);
      monta(s, 0);
      if (!s.on) {
        s.q = .25;
        quadro(s);
        bot(s);
      }
      olho ? olho.observe(fig) : acorda();
    });
  }
  const bot = s => {
    s.fig.querySelector('[data-act=despara]').textContent = s.on ? 'Parar' : 'Mexer';
  };
  const A = {
    despara(_, b) {
      const s = vivos.get(b.closest('.des'));
      if (!s) return;
      s.on = !s.on;
      bot(s);
      acorda();
    },
    desparte(v, b) {
      const s = vivos.get(b.closest('.des'));
      if (!s) return;
      s.preso = true;
      monta(s, +v);
      if (!s.on) {
        s.q = s.p.v * .4;
        quadro(s);
      }
      acorda();
    }
  };
  return {
    A,
    html,
    pes,
    liga,
    poe: p => {
      MP = p;
    },
    tem: m => !!de(m),
    partes: m => (de(m) || []).map(p => {
      var _VOLTA$p$e2;
      return {
        nome: p.nome,
        e: p.e,
        cone: p.o.cone,
        f: el[p.e](p.o),
        v: (((_VOLTA$p$e2 = VOLTA[p.e]) === null || _VOLTA$p$e2 === void 0 ? void 0 : _VOLTA$p$e2.call(VOLTA, p.o)) || [2])[0]
      };
    })
  };
})();