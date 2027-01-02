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
      }
      addEventListener('hashchange', () => setTimeout(entrega, 60));
    },
    vibra,
    faixa: () => novaV ? `<a class="nota-l espera" href="${APK}">Há uma atualização da app. Toca para descarregar.</a>` : '',
    definicoes: () => pode() ? `<section class="sec"><h2>Vibração</h2><label class="aceito" style="margin-top:8px"><input type="checkbox" data-vibra ${quer() ? 'checked' : ''}><span>Vibrar ao tocar nos botões principais</span></label></section>` : '',
    muda(t) {
      if (!('vibra' in t.dataset)) return;
      try {
        localStorage.setItem(CV, t.checked ? 'sim' : 'nao');
      } catch {}
      vibra(18);
    },
    A: {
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