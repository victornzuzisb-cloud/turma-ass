/* Guarda a app no telefone: abre sem internet, e recebe os vídeos partilhados por outras apps (Android). */
const V='turma-d829861308',P='turma-partilha',L=["./", "index.html", "app.webmanifest", "videos.js?v=d829861308", "letra/letra.css", "app.css?v=d829861308", "iphone.js?v=d829861308", "manobras.js?v=d829861308", "textos.js?v=d829861308", "dicas.js?v=d829861308", "provas.js?v=d829861308", "nossos.js?v=d829861308", "criador.js?v=d829861308", "paises.js?v=d829861308", "nuvem.js?v=d829861308", "loja.js?v=d829861308", "regras.js?v=d829861308", "social.js?v=d829861308", "treinador.js?v=d829861308", "treino.js?v=d829861308", "conquistas.js?v=d829861308", "desenho.js?v=d829861308", "mapa.js?v=d829861308", "clube.js?v=d829861308", "pro.js?v=d829861308", "extras.js?v=d829861308", "app.js?v=d829861308", "atualiza.js?v=d829861308", "img/icone-192.png", "img/icone-redondo.png", "img/icone.png", "img/iphone.png", "img/mascote-ola.png", "img/mascote-pirueta.png", "img/mascote-salto.png", "img/topo.jpg", "img/victor.jpg", "letra/letra1.woff2", "letra/letra2.woff2", "letra/letra3.woff2", "letra/letra4.woff2", "letra/letra5.woff2", "letra/letra6.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^turma-/.test(n)&&n!==V&&n!==P).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const aqui=new URL('./',self.location.href).href;
/* a página vem da internet se ela responder depressa; se não, vem do telefone */
function pagina(r){const g=()=>caches.match(aqui+'index.html');return new Promise((ok,er)=>{let feito=false;const t=setTimeout(()=>g().then(x=>{if(x&&!feito){feito=true;ok(x)}}),4000);fetch(r).then(x=>{clearTimeout(t);if(feito)return;if(x.status<500){feito=true;return ok(x)}throw 0}).catch(()=>{clearTimeout(t);g().then(x=>{if(!feito){feito=true;x?ok(x):er(new TypeError('sem internet'))}})})})}
async function guarda(r){const f=(await r.formData()).get('video');const c=await caches.open(P);if(f&&f.size&&/^video\//.test(f.type))await c.put(aqui+'_partilhado',new Response(f,{headers:{'content-type':f.type}}));return Response.redirect(aqui+'?partilhado=1#inicio',303)}
async function entrega(){const c=await caches.open(P),x=await c.match(aqui+'_partilhado');if(!x)return new Response('',{status:404});await c.delete(aqui+'_partilhado');return x}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(!u.href.startsWith(aqui))return;const p=u.href.slice(aqui.length).split(/[?#]/)[0];
 if(r.method==='POST'&&p==='partilhar')return e.respondWith(guarda(r));
 if(r.method!=='GET'||p==='versao.txt'||p==='sw.js')return;
 if(p==='_partilhado')return e.respondWith(entrega());
 if(r.mode==='navigate')return p===''||p==='index.html'?e.respondWith(pagina(r)):undefined;
 if(r.headers.has('range'))return;
 e.respondWith(caches.match(r).then(x=>x||fetch(r).catch(()=>caches.match(r,{ignoreSearch:true}).then(y=>y||Response.error()))))});
