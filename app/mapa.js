const Mapa = (() => {
  const N = 256,
    rad = Math.PI / 180,
    MIN = 4,
    MAX = 18,
    lim = (x, a, b) => Math.min(b, Math.max(a, x));
  const px = (lat, lng, z) => {
    const t = N * 2 ** z,
      s = Math.sin(lim(lat, -85, 85) * rad);
    return [(lng + 180) / 360 * t, (.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * t];
  };
  const geo = (x, y, z) => {
    const t = N * 2 ** z,
      n = Math.PI - 2 * Math.PI * y / t;
    return [Math.atan(Math.sinh(n)) / rad, x / t * 360 - 180];
  };
  const longe = (a, b) => {
    const p = (b.lat - a.lat) * rad / 2,
      q = (b.lng - a.lng) * rad / 2,
      h = Math.sin(p) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(q) ** 2;
    return 12742 * Math.asin(Math.sqrt(h));
  };
  const km = d => d < 1 ? Math.max(10, Math.round(d * 100) * 10) + ' m' : d < 100 ? d.toFixed(1).replace('.', ',') + ' km' : Math.round(d) + ' km';
  const certo = l => l && Number.isFinite(l.lat) && Number.isFinite(l.lng) && Math.abs(l.lat) <= 85 && Math.abs(l.lng) <= 180;
  function lê(t) {
    t = String(t);
    const m = t.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) || t.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) || t.match(/[?&](?:q|query|ll|destination)=(-?\d+\.\d+)(?:,|%2C)\+?(-?\d+\.\d+)/i) || t.match(/^\s*(-?\d+[.,]\d+)\s*[;, ]\s*(-?\d+[.,]\d+)\s*$/);
    if (!m) return null;
    const l = {
      lat: +m[1].replace(',', '.'),
      lng: +m[2].replace(',', '.')
    };
    return certo(l) ? l : null;
  }
  function abre(el, vista, {
    pinos = [],
    eu = null,
    fixo = false,
    muda
  } = {}) {
    el.classList.add('mapa-v');
    el.innerHTML = `<div class="mosaicos"></div><div class="pinos"></div>${fixo ? '' : `<div class="lupas"><button class="ico" data-z="1" aria-label="Aproximar">+</button><button class="ico" data-z="-1" aria-label="Afastar">−</button></div>`}<p class="semmapa" hidden>As ruas não abriram. Os pontos continuam marcados.</p><a class="atrib" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>`;
    const M = el.querySelector('.mosaicos'),
      P = el.querySelector('.pinos'),
      tem = new Map();
    let bons = 0,
      maus = 0;
    const des = () => {
      const w = el.clientWidth,
        h = el.clientHeight,
        z = vista.z,
        [cx, cy] = px(vista.lat, vista.lng, z),
        x0 = cx - w / 2,
        y0 = cy - h / 2,
        q = new Set(),
        n = 2 ** z;
      for (let i = Math.floor(x0 / N); i <= Math.floor((x0 + w) / N); i++) for (let j = Math.max(0, Math.floor(y0 / N)); j <= Math.min(n - 1, Math.floor((y0 + h) / N)); j++) {
        const k = z + '/' + i + '/' + j;
        q.add(k);
        let g = tem.get(k);
        if (!g) {
          g = document.createElement('img');
          g.alt = '';
          g.draggable = false;
          g.onload = () => {
            bons++;
            g.classList.add('pronto');
            el.querySelector('.semmapa').hidden = true;
          };
          g.onerror = () => {
            maus++;
            g.remove();
            if (!bons && maus > 2) el.querySelector('.semmapa').hidden = false;
          };
          g.src = `https://tile.openstreetmap.org/${z}/${(i % n + n) % n}/${j}.png`;
          tem.set(k, g);
          M.append(g);
        }
        g.style.transform = `translate(${Math.round(i * N - x0)}px,${Math.round(j * N - y0)}px)`;
      }
      tem.forEach((g, k) => {
        if (!q.has(k)) {
          g.remove();
          tem.delete(k);
        }
      });
      for (const b of P.children) {
        const [x, y] = px(+b.dataset.lat, +b.dataset.lng, z);
        b.style.transform = `translate(${x - x0}px,${y - y0}px)`;
        b.hidden = x - x0 < -30 || y - y0 < -10 || x - x0 > w + 30 || y - y0 > h + 50;
      }
    };
    for (const p of pinos) {
      const b = document.createElement(p.href ? 'a' : 'span');
      if (p.href) {
        b.href = p.href;
        b.setAttribute('aria-label', p.nome);
      }
      b.className = 'pino t-' + p.tipo;
      b.dataset.lat = p.lat;
      b.dataset.lng = p.lng;
      b.innerHTML = '<i></i>';
      P.append(b);
    }
    if (eu) {
      const b = document.createElement('span');
      b.className = 'pino aqui';
      b.dataset.lat = eu.lat;
      b.dataset.lng = eu.lng;
      b.setAttribute('role', 'img');
      b.setAttribute('aria-label', 'Estás aqui');
      b.innerHTML = '<i></i>';
      P.append(b);
    }
    const zoom = (d, x, y) => {
      const z = lim(vista.z + d, MIN, MAX);
      if (z === vista.z) return;
      const w = el.clientWidth,
        h = el.clientHeight;
      x !== null && x !== void 0 ? x : x = w / 2;
      y !== null && y !== void 0 ? y : y = h / 2;
      const [cx, cy] = px(vista.lat, vista.lng, vista.z),
        [la, ln] = geo(cx - w / 2 + x, cy - h / 2 + y, vista.z),
        [nx, ny] = px(la, ln, z);
      [vista.lat, vista.lng] = geo(nx - x + w / 2, ny - y + h / 2, z);
      vista.z = z;
      des();
      muda === null || muda === void 0 || muda();
    };
    if (!fixo) {
      const D = new Map();
      let base = 0,
        andou = 0;
      el.addEventListener('pointerdown', e => {
        if (e.target.closest('.lupas,.atrib')) return;
        D.set(e.pointerId, [e.clientX, e.clientY]);
        andou = D.size > 1 ? 99 : 0;
        if (D.size === 2) {
          const [a, b] = [...D.values()];
          base = Math.hypot(a[0] - b[0], a[1] - b[1]);
        }
      });
      addEventListener('pointermove', function mv(e) {
        if (!el.isConnected) return removeEventListener('pointermove', mv);
        const d = D.get(e.pointerId);
        if (!d) return;
        const dx = e.clientX - d[0],
          dy = e.clientY - d[1];
        D.set(e.pointerId, [e.clientX, e.clientY]);
        if (D.size === 2) {
          const [a, b] = [...D.values()],
            t = Math.hypot(a[0] - b[0], a[1] - b[1]),
            r = el.getBoundingClientRect(),
            x = (a[0] + b[0]) / 2 - r.left,
            y = (a[1] + b[1]) / 2 - r.top;
          if (t > base * 1.45) {
            base = t;
            zoom(1, x, y);
          } else if (t < base / 1.45) {
            base = t;
            zoom(-1, x, y);
          }
          return;
        }
        andou += Math.abs(dx) + Math.abs(dy);
        const [cx, cy] = px(vista.lat, vista.lng, vista.z);
        [vista.lat, vista.lng] = geo(cx - dx, cy - dy, vista.z);
        des();
      });
      const fim = e => {
        if (D.delete(e.pointerId)) muda === null || muda === void 0 || muda();
      };
      addEventListener('pointerup', function up(e) {
        if (!el.isConnected) return removeEventListener('pointerup', up);
        fim(e);
      });
      addEventListener('pointercancel', function pc(e) {
        if (!el.isConnected) return removeEventListener('pointercancel', pc);
        fim(e);
      });
      el.addEventListener('click', e => {
        const b = e.target.closest('[data-z]');
        if (b) zoom(+b.dataset.z);else if (andou > 8 && e.target.closest('.pino')) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
      el.addEventListener('dblclick', e => {
        if (e.target.closest('.lupas,.pino')) return;
        const r = el.getBoundingClientRect();
        zoom(1, e.clientX - r.left, e.clientY - r.top);
      });
      el.addEventListener('wheel', e => {
        if (!e.ctrlKey && !e.metaKey) return;
        e.preventDefault();
        const r = el.getBoundingClientRect();
        zoom(e.deltaY < 0 ? 1 : -1, e.clientX - r.left, e.clientY - r.top);
      }, {
        passive: false
      });
    }
    new ResizeObserver((_, o) => {
      if (!el.isConnected) return o.disconnect();
      des();
    }).observe(el);
    des();
    return {
      des
    };
  }
  function cabe(l, w, h) {
    if (!l.length) return {
      lat: -8.88,
      lng: 13.26,
      z: 11
    };
    const la = l.map(p => p.lat),
      ln = l.map(p => p.lng),
      c = {
        lat: (Math.min(...la) + Math.max(...la)) / 2,
        lng: (Math.min(...ln) + Math.max(...ln)) / 2
      };
    for (let z = 15; z >= MIN; z--) {
      const p = l.map(q => px(q.lat, q.lng, z)),
        x = p.map(q => q[0]),
        y = p.map(q => q[1]);
      if (Math.max(...x) - Math.min(...x) < w - 90 && Math.max(...y) - Math.min(...y) < h - 110) return {
        ...c,
        z
      };
    }
    return {
      ...c,
      z: MIN
    };
  }
  const onde = () => new Promise((ok, er) => {
    if (!navigator.geolocation) return er(Error('Este aparelho não dá a localização.'));
    navigator.geolocation.getCurrentPosition(p => ok({
      lat: p.coords.latitude,
      lng: p.coords.longitude,
      erro: p.coords.accuracy
    }), e => er(Error(e.code === 1 ? 'A app não tem autorização para usar a localização. Podes dá-la nas definições do telefone.' : 'Não consegui saber onde estás. Liga a localização do telefone e tenta de novo.')), {
      enableHighAccuracy: true,
      timeout: 20000,
      maximumAge: 60000
    });
  });
  return {
    abre,
    cabe,
    longe,
    km,
    certo,
    lê,
    onde
  };
})();