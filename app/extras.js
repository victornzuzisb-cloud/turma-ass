const Extras = (() => {
  let X,
    novaV = '';
  const CASA = 'https://raw.githubusercontent.com/victornzuzisb-cloud/turma-ass/main/',
    APK = 'https://github.com/victornzuzisb-cloud/turma-ass/raw/main/Turma-ASS.apk',
    CV = 'turma-vibra';
  const LINK = /\/app\/(index\.html)?$/.test(location.pathname) ? new URL('../', location.href).href : APK,
    noApk = !!self.TURMA_VERSAO,
    pode = () => typeof navigator.vibrate === 'function' && matchMedia('(pointer:coarse)').matches,
    quer = () => {
      try {
        return localStorage.getItem(CV) !== 'nao';
      } catch {
        return true;
      }
    };
  const vibra = p => {
    if (pode() && quer()) try {
      navigator.vibrate(p);
    } catch {}
  };
  if (noApk && !navigator.share) try {
    navigator.share = async d => {
      location.href = 'turma-partilha:?t=' + encodeURIComponent([d.text || d.title, d.url].filter(Boolean).join('\n'));
    };
  } catch {}
  document.addEventListener('click', e => {
    var _e$target$closest, _e$target;
    const b = (_e$target$closest = (_e$target = e.target).closest) === null || _e$target$closest === void 0 ? void 0 : _e$target$closest.call(_e$target, 'button,a');
    if (!b || b.disabled) return;
    if (b.matches('[data-act=consigo],[data-act=patinei],.btn.go')) vibra(18);else if (b.closest('#barra')) vibra(8);
  }, {
    passive: true
  });
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches,
    instalada = () => noApk || navigator.standalone || matchMedia('(display-mode:standalone)').matches;
  const CE = 'turma-erros',
    erros = () => {
      try {
        return JSON.parse(localStorage.getItem(CE)) || [];
      } catch {
        return [];
      }
    },
    anota = (m, o) => {
      try {
        localStorage.setItem(CE, JSON.stringify([...erros(), {
          m: String(m).slice(0, 200),
          o: String(o || '').split('/').pop().slice(0, 60),
          r: location.hash.slice(0, 30),
          em: new Date().toISOString().slice(0, 16)
        }].slice(-8)));
      } catch {}
    };
  addEventListener('error', e => {
    if (e.message) anota(e.message, e.filename + ':' + e.lineno);
  });
  addEventListener('unhandledrejection', e => {
    var _e$reason, _e$reason2;
    return anota(((_e$reason = e.reason) === null || _e$reason === void 0 ? void 0 : _e$reason.message) || ((_e$reason2 = e.reason) === null || _e$reason2 === void 0 ? void 0 : _e$reason2.code) || 'promessa');
  });
  document.addEventListener('load', e => {
    var _i$animate;
    const i = e.target;
    if (i.tagName === 'IMG' && /^https?:/.test(i.src) && !i.src.startsWith(location.origin) && !calmo()) (_i$animate = i.animate) === null || _i$animate === void 0 || _i$animate.call(i, [{
      opacity: 0
    }, {
      opacity: 1
    }], 200);
  }, true);
  function pagina() {
    var _X$$$animate, _X$$;
    if (!calmo()) (_X$$$animate = (_X$$ = X.$('#app')).animate) === null || _X$$$animate === void 0 || _X$$$animate.call(_X$$, [{
      opacity: .4
    }, {
      opacity: 1
    }], {
      duration: 150,
      easing: 'ease-out'
    });
  }
  function rede() {
    let b = X.$('#semrede');
    if (navigator.onLine) {
      b === null || b === void 0 || b.remove();
      return;
    }
    if (b) return;
    b = document.createElement('p');
    b.id = 'semrede';
    b.setAttribute('role', 'status');
    b.textContent = 'Sem internet. O teu progresso fica guardado.';
    X.$('#barra').after(b);
  }
  function refresca() {
    let y0 = 0,
      x0 = 0,
      d = 0,
      on = false,
      a = false,
      b;
    const some = () => {
      b === null || b === void 0 || b.remove();
      b = null;
    };
    const livre = e => !a && Loja.naNuvem && instalada() && scrollY <= 0 && e.touches.length === 1 && !X.$('dialog[open]') && !X.$('[data-form=completa],#app iframe,#app video.vivo') && !e.target.closest('input,textarea,select,canvas,video,iframe,#barra,[class*=mapa],#toast') && ![...document.querySelectorAll('#app textarea,#app input')].some(i => !['range', 'checkbox', 'radio'].includes(i.type) && i.value.trim());
    document.addEventListener('touchstart', e => {
      on = livre(e);
      d = 0;
      if (on) {
        y0 = e.touches[0].clientY;
        x0 = e.touches[0].clientX;
      }
    }, {
      passive: true
    });
    document.addEventListener('touchmove', e => {
      if (!on) return;
      const y = e.touches[0].clientY - y0,
        x = Math.abs(e.touches[0].clientX - x0);
      if (!d && (y < 12 || x > y)) {
        if (y < -6 || x > 12) on = false;
        return;
      }
      d = Math.min(110, y * .5);
      if (e.cancelable) e.preventDefault();
      if (!b) {
        b = document.createElement('div');
        b.id = 'puxa';
        b.innerHTML = '<i></i>';
        document.body.append(b);
      }
      b.style.transform = `translate(-50%,${d}px)`;
      b.style.opacity = Math.min(1, d / 50);
      b.classList.toggle('pronto', d > 58);
    }, {
      passive: false
    });
    const larga = async e => {
      if (!on) return;
      on = false;
      if (!d) return;
      if (e.type !== 'touchend' || d <= 58) return some();
      a = true;
      vibra(10);
      b.classList.add('anda');
      b.style.transform = 'translate(-50%,56px)';
      try {
        if (!navigator.onLine) throw {
          rede: true
        };
        await Nuvem.vê(true);
        if (!X.$('dialog[open]')) X.manter();
        X.aviso('Está tudo atualizado.');
      } catch {
        X.aviso('Não foi possível atualizar. Vê a ligação à internet.');
      } finally {
        a = false;
        some();
      }
    };
    document.addEventListener('touchend', larga);
    document.addEventListener('touchcancel', larga);
  }
  let instala = null;
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    instala = e;
  });
  addEventListener('appinstalled', () => {
    instala = null;
  });
  const iph = () => /iPhone|iPad|iPod/.test(navigator.userAgent),
    instalar = () => instalada() || !Loja.fora ? '' : instala ? '<button class="btn" data-act="instala">Instalar no telefone</button>' : iph() ? '<p class="sub">Para teres a app no telefone: no Safari, toca em Partilhar e escolhe Adicionar ao ecrã principal.</p>' : '';
  function puxa() {
    const f = X.$('#folha');
    let y0 = 0,
      x0 = 0,
      d = 0,
      on = false,
      t0 = 0;
    f.addEventListener('touchstart', e => {
      on = false;
      d = 0;
      if (e.touches.length > 1 || f.scrollTop > 0 || e.target.closest('input,textarea,select,canvas,video,iframe')) return;
      let p = e.target;
      while (p && p !== f) {
        if (p.scrollTop > 0) return;
        p = p.parentElement;
      }
      y0 = e.touches[0].clientY;
      x0 = e.touches[0].clientX;
      t0 = Date.now();
      on = true;
    }, {
      passive: true
    });
    f.addEventListener('touchmove', e => {
      if (!on) return;
      const y = e.touches[0].clientY - y0,
        x = Math.abs(e.touches[0].clientX - x0);
      if (!d && (y < 8 || x > y)) {
        if (y < -6 || x > 12) on = false;
        return;
      }
      d = Math.max(1, y);
      if (e.cancelable) e.preventDefault();
      f.style.transition = 'none';
      f.style.transform = `translateY(${d}px)`;
    }, {
      passive: false
    });
    const larga = e => {
      if (!on) return;
      on = false;
      if (!d) return;
      const sai = e.type === 'touchend' && (d > 110 || d > 40 && d / (Date.now() - t0) > .5);
      f.style.transition = '';
      f.style.transform = '';
      if (sai) {
        vibra(8);
        X.fecha();
      }
    };
    f.addEventListener('touchend', larga);
    f.addEventListener('touchcancel', larga);
  }
  let recebido = null;
  function entrega() {
    if (!recebido || X.rota() !== 'enviar') return;
    const i = X.$('#ef');
    if (!i) return X.aviso('Entra na tua conta da turma para mostrares este vídeo.');
    const d = new DataTransfer();
    d.items.add(recebido);
    recebido = null;
    i.files = d.files;
    i.dispatchEvent(new Event('change', {
      bubbles: true
    }));
  }
  async function recebe() {
    try {
      const r = await fetch('_partilhado', {
        cache: 'no-store'
      });
      if (!r.ok) return;
      const b = await r.blob();
      if (!b.size) return;
      recebido = new File([b], 'video', {
        type: r.headers.get('content-type') || 'video/mp4'
      });
      if (X.rota() === 'enviar') entrega();else X.vai('enviar');
    } catch {
      X.aviso('Não foi possível abrir esse vídeo. Escolhe-o aqui na app.');
    }
  }
  async function procura() {
    if (!self.TURMA_NUM || / Loja\b/.test(navigator.userAgent) || document.hidden) return;
    try {
      const r = await fetch(CASA + 'versao-apk.json?' + Date.now(), {
        cache: 'no-store'
      });
      if (!r.ok) return;
      const v = await r.json();
      if (Number(v.num) > self.TURMA_NUM && !novaV) {
        novaV = String(v.nome || '');
        if (X.rota() === 'inicio') X.manter();
      }
    } catch {}
  }
  return {
    liga(x) {
      X = x;
      puxa();
      if (noApk) {
        self.recebeVideo = recebe;
        recebe();
        procura();
        document.addEventListener('visibilitychange', procura);
      } else if (/[?&]partilhado=/.test(location.search)) {
        history.replaceState(null, '', location.pathname + location.hash);
        recebe();
      }
      refresca();
      rede();
      addEventListener('online', rede);
      addEventListener('offline', rede);
      addEventListener('hashchange', () => setTimeout(pagina));
      addEventListener('hashchange', () => setTimeout(entrega, 60));
    },
    vibra,
    faixa: () => novaV ? `<a class="nota-l espera" href="${APK}">Há uma atualização da app. Toca para descarregar.</a>` : '',
    definicoes: () => (pode() ? `<section class="sec"><h2>Vibração</h2><label class="aceito" style="margin-top:8px"><input type="checkbox" data-vibra ${quer() ? 'checked' : ''}><span>Vibrar ao tocar nos botões principais</span></label></section>` : '') + `<section class="sec"><h2>Ajuda</h2><div class="acoes">${instalar()}<button class="btn" data-act="problema">Contar um problema</button>${/ Loja\b/.test(navigator.userAgent) ? '<a class="btn" href="https://play.google.com/store/apps/details?id=ao.turma.ass">Avaliar a app</a>' : ''}</div></section>`,
    muda(t) {
      if (!('vibra' in t.dataset)) return;
      try {
        localStorage.setItem(CV, t.checked ? 'sim' : 'nao');
      } catch {}
      vibra(18);
    },
    A: {
      async instala(_, b) {
        const i = instala;
        if (!i) return;
        instala = null;
        b.disabled = true;
        try {
          i.prompt();
          await i.userChoice;
        } catch {}
        X.manter();
      },
      problema() {
        const l = erros(),
          t = ['Conta aqui o que aconteceu:', '', '', '---', 'Ajuda a perceber o problema, podes deixar ficar:', 'Versão ' + (self.TURMA_VERSAO || document.documentElement.dataset.v || 'página') + ', página ' + (X.rota() || 'inicio'), navigator.userAgent, ...l.map(e => `${e.em} ${e.r} ${e.m} ${e.o}`)].join('\r\n');
        location.href = 'mailto:' + Regras.CONTACTO + '?subject=' + encodeURIComponent('Um problema na app da turma') + '&body=' + encodeURIComponent(t.slice(0, 1800));
      },
      async convida() {
        const d = {
          title: 'Turma Skating ASS',
          text: 'Anda patinar connosco na Turma Skating ASS. Descarrega a app:',
          url: LINK
        };
        if (navigator.share) try {
          return await navigator.share(d);
        } catch (e) {
          if (e.name === 'AbortError') return;
        }
        try {
          await navigator.clipboard.writeText(d.text + '\n' + d.url);
          X.aviso('Convite copiado. Cola-o no WhatsApp.');
        } catch {
          X.aviso('O telefone não deixou copiar o convite.');
        }
      }
    }
  };
})();