(() => {
  const minha = document.documentElement.dataset.v,
    CH = 'turma-ass-v';
  let nova = '',
    toque = Date.now(),
    vendo = false;
  const ocupada = () => {
    if (document.querySelector('dialog[open],iframe,video.vivo,#ebar')) return true;
    return [...document.querySelectorAll('textarea,input')].some(c => c.type === 'file' ? c.files.length : c.type !== 'range' && c.value.trim());
  };
  const vai = () => {
    sessionStorage.setItem(CH, nova);
    location.reload();
  };
  const auto = () => {
    if (nova && !document.hidden && sessionStorage.getItem(CH) !== nova && !ocupada()) vai();
  };
  function barra() {
    let b = document.getElementById('nova');
    if (!nova) {
      b === null || b === void 0 || b.remove();
      return;
    }
    if (b) return;
    b = document.createElement('div');
    b.id = 'nova';
    b.setAttribute('role', 'status');
    b.innerHTML = '<span>Há uma versão nova da app.</span><button class="btn go">Atualizar</button>';
    b.lastChild.onclick = vai;
    document.body.append(b);
  }
  async function ver(voltou) {
    if (vendo || document.hidden) return;
    vendo = true;
    try {
      const r = await fetch('versao.txt?' + Date.now(), {
        cache: 'no-store'
      });
      if (r.ok) {
        const v = (await r.text()).trim();
        nova = v && v !== minha ? v : '';
        if (voltou) auto();
        barra();
      }
    } catch {} finally {
      vendo = false;
    }
  }
  ['pointerdown', 'keydown', 'scroll'].forEach(n => addEventListener(n, () => toque = Date.now(), {
    passive: true,
    capture: true
  }));
  document.addEventListener('visibilitychange', () => document.hidden || ver(true));
  addEventListener('online', () => ver(false));
  if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
  const ab = document.getElementById('abertura');
  if (ab) {
    ab.style.opacity = 0;
    setTimeout(() => ab.remove(), 260);
  }
  setInterval(() => ver(false), 60000);
  setInterval(() => {
    if (Date.now() - toque > 20000) auto();
  }, 5000);
  ver(true);
})();