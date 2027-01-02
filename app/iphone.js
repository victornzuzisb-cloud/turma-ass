(function () {
  var W = window,
    D = document,
    H = D.documentElement,
    P = Element.prototype;
  if (!W.globalThis) W.globalThis = W;
  function poe(o, n, f) {
    if (!o[n]) Object.defineProperty(o, n, {
      value: f,
      configurable: true,
      writable: true
    });
  }
  function at(i) {
    i = Math.trunc(i) || 0;
    if (i < 0) i += this.length;
    return this[i];
  }
  poe(Array.prototype, 'at', at);
  poe(String.prototype, 'at', at);
  poe(Object, 'fromEntries', function (l) {
    var o = {};
    Array.from(l).forEach(function (p) {
      o[p[0]] = p[1];
    });
    return o;
  });
  poe(Array.prototype, 'flat', function (n) {
    n = n === undefined ? 1 : n;
    return this.reduce(function (a, x) {
      return a.concat(Array.isArray(x) && n > 0 ? x.flat(n - 1) : [x]);
    }, []);
  });
  poe(Array.prototype, 'flatMap', function (f, t) {
    return this.map(f, t).flat();
  });
  poe(P, 'replaceChildren', function () {
    while (this.firstChild) this.removeChild(this.firstChild);
    this.append.apply(this, arguments);
  });
  if (!W.ResizeObserver) W.ResizeObserver = function (f) {
    var l = [],
      eu = this,
      t = setInterval(function () {
        var m = false;
        l.forEach(function (x) {
          if (x.w !== x.e.clientWidth || x.h !== x.e.clientHeight) {
            x.w = x.e.clientWidth;
            x.h = x.e.clientHeight;
            m = true;
          }
        });
        if (m) f([], eu);
      }, 300);
    eu.observe = function (e) {
      l.push({
        e: e
      });
    };
    eu.unobserve = function (e) {
      l = l.filter(function (x) {
        return x.e !== e;
      });
    };
    eu.disconnect = function () {
      clearInterval(t);
      l = [];
    };
  };
  if (!W.PointerEvent) {
    poe(P, 'setPointerCapture', function () {});
    poe(P, 'releasePointerCapture', function () {});
    [['touchstart', 'pointerdown'], ['touchmove', 'pointermove'], ['touchend', 'pointerup'], ['touchcancel', 'pointercancel']].forEach(function (p) {
      D.addEventListener(p[0], function (e) {
        Array.from(e.changedTouches).forEach(function (t) {
          var n = new Event(p[1], {
            bubbles: true,
            cancelable: true
          });
          n.pointerId = t.identifier + 2;
          n.pointerType = 'touch';
          n.isPrimary = t.identifier === e.touches[0] || e.touches.length < 2;
          n.button = 0;
          n.clientX = t.clientX;
          n.clientY = t.clientY;
          n.pageX = t.pageX;
          n.pageY = t.pageY;
          var a = t.target;
          a.dispatchEvent(n);
          if (typeof a['on' + p[1]] === 'function') a['on' + p[1]](n);
        });
        if (p[0] === 'touchmove' && e.cancelable && e.target.closest && e.target.closest('.mapa-v,#acv')) e.preventDefault();
      }, {
        passive: false
      });
    });
  }
  var X = W.HTMLDialogElement;
  if (!X || !X.prototype.showModal) {
    H.classList.add('sem-dialogo');
    Array.from(D.querySelectorAll('dialog')).forEach(function (d) {
      var f = D.createElement('div'),
        de = null;
      f.className = 'tras';
      f.hidden = true;
      d.parentNode.insertBefore(f, d);
      d.setAttribute('role', 'dialog');
      d.setAttribute('aria-modal', 'true');
      d.tabIndex = -1;
      f.addEventListener('click', function () {
        d.dispatchEvent(new MouseEvent('click', {
          bubbles: false
        }));
      });
      Object.defineProperty(d, 'open', {
        configurable: true,
        get: function () {
          return d.hasAttribute('open');
        },
        set: function (v) {
          v ? d.setAttribute('open', '') : d.removeAttribute('open');
        }
      });
      d.show = d.showModal = function () {
        de = D.activeElement;
        d.open = true;
        f.hidden = false;
        H.classList.add('preso');
        var b = d.querySelector('[autofocus],button,a[href],input');
        try {
          (b || d).focus({
            preventScroll: true
          });
        } catch (e) {}
      };
      d.close = function () {
        if (!d.open) return;
        d.open = false;
        f.hidden = true;
        if (!D.querySelector('dialog[open]')) H.classList.remove('preso');
        if (de && de.isConnected) try {
          de.focus({
            preventScroll: true
          });
        } catch (e) {}
        ;
        d.dispatchEvent(new Event('close'));
      };
    });
    D.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var a = D.querySelectorAll('dialog[open]');
        a = a[a.length - 1];
        if (a && a.dispatchEvent(new Event('cancel', {
          cancelable: true
        }))) a.close();
      }
    });
  }
  var t = D.createElement('div');
  t.style.cssText = 'display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';
  t.appendChild(D.createElement('i'));
  t.appendChild(D.createElement('i'));
  D.body.appendChild(t);
  var semGap = t.scrollHeight !== 1,
    semProp = !('aspectRatio' in t.style),
    semTem = true;
  D.body.removeChild(t);
  try {
    D.querySelector(':has(a)');
    semTem = false;
  } catch (e) {}
  var PROP = [[".cat .foto", "auto"], [".foto", 1.7777777777777777], [".g-grelha .foto", 0.8], ["/* leitor */\n.tela", 1.7777777777777777], [".mapa a", 1], ["/* retrato do atleta */\n.retrato", 0.75], [".pgn .mapa a", "auto"]];
  if (semGap || semProp || semTem) {
    var limpa = function (e) {
        if (e._m) {
          e._m.forEach(function (k) {
            e.style[k] = '';
          });
          e._m = null;
        }
      },
      soma = function (e, k, v) {
        if (!v) return;
        var a = parseFloat(getComputedStyle(e)[k]) || 0;
        (e._m = e._m || []).push(k);
        e.style[k] = a + v + 'px';
      },
      espaca = function (e) {
        var c = getComputedStyle(e);
        Array.from(e.children).forEach(limpa);
        if (!/flex/.test(c.display)) return;
        var g = parseFloat(c.columnGap) || 0,
          l = parseFloat(c.rowGap) || 0;
        if (!g && !l) return;
        var it = Array.from(e.childNodes).filter(function (n) {
            if (n.nodeType === 3) return n.data.trim();
            if (n.nodeType !== 1) return false;
            var s = getComputedStyle(n);
            return s.display !== 'none' && !/absolute|fixed/.test(s.position);
          }),
          col = /column/.test(c.flexDirection),
          qb = c.flexWrap !== 'nowrap' && !col,
          k = col ? 'marginBottom' : 'marginRight',
          o = col ? 'marginTop' : 'marginLeft',
          v = col ? l : g;
        it.forEach(function (n, i) {
          var u = i === it.length - 1;
          if (!u) {
            if (n.nodeType === 1) soma(n, k, v);else if (it[i + 1].nodeType === 1) soma(it[i + 1], o, v);
          }
        });
        if (qb && l) {
          var y = it.filter(function (n) {
            return n.nodeType === 1;
          });
          if (y.length > 1 && y[y.length - 1].offsetTop > y[0].offsetTop + 4) {
            var fim = y[y.length - 1].offsetTop;
            y.forEach(function (n) {
              if (n.offsetTop < fim - 4) soma(n, 'marginBottom', l);
            });
          }
        }
      },
      acerta = function (r) {
        if (!r || r.nodeType !== 1 || !r.isConnected) return;
        var l = [r].concat(Array.from(r.getElementsByTagName('*')));
        if (semTem) l.forEach(function (e) {
          if (e.classList.contains('afv')) e.classList.toggle('tem-canvas', !!e.querySelector('canvas'));
        });
        if (semProp) PROP.forEach(function (p) {
          var a = [];
          try {
            a = Array.from(r.querySelectorAll(p[0]));
            if (r.matches(p[0])) a.push(r);
          } catch (e) {}
          a.forEach(function (e) {
            e._p = p[1];
          });
        });
        if (semGap) l.forEach(function (e) {
          if (!(e instanceof SVGElement)) espaca(e);
        });
        if (semProp) l.forEach(function (e) {
          if (!e._p) return;
          e.style.height = '';
          if (e._p === 'auto') return;
          var w = e.getBoundingClientRect().width;
          if (w) e.style.height = w / e._p + 'px';
        });
      },
      tudo = function () {
        acerta(D.body);
      },
      vez = 0;
    new MutationObserver(function (l) {
      var s = [];
      l.forEach(function (m) {
        var a = m.type === 'attributes' ? m.target.parentElement : m.target;
        if (a && a.isConnected && s.indexOf(a) < 0) s.push(a);
      });
      s = s.filter(function (a) {
        return !s.some(function (b) {
          return b !== a && b.contains(a);
        });
      });
      s.forEach(acerta);
    }).observe(D.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'hidden', 'open']
    });
    W.addEventListener('resize', function () {
      clearTimeout(vez);
      vez = setTimeout(tudo, 120);
    });
    W.addEventListener('load', tudo);
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(tudo);
    tudo();
  }
})();