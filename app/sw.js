/* Guarda a app no telefone: abre sem internet, e recebe os vídeos partilhados por outras apps (Android). */
const V='turma-9038ab2d3c',P='turma-partilha',L=["./", "index.html", "app.webmanifest", "videos.js?v=9038ab2d3c", "letra/letra.css", "app.css?v=9038ab2d3c", "iphone.js?v=9038ab2d3c", "manobras.js?v=9038ab2d3c", "textos.js?v=9038ab2d3c", "dicas.js?v=9038ab2d3c", "provas.js?v=9038ab2d3c", "nossos.js?v=9038ab2d3c", "criador.js?v=9038ab2d3c", "paises.js?v=9038ab2d3c", "nuvem.js?v=9038ab2d3c", "loja.js?v=9038ab2d3c", "regras.js?v=9038ab2d3c", "social.js?v=9038ab2d3c", "treinador.js?v=9038ab2d3c", "treino.js?v=9038ab2d3c", "conquistas.js?v=9038ab2d3c", "desenho.js?v=9038ab2d3c", "mapa.js?v=9038ab2d3c", "clube.js?v=9038ab2d3c", "extras.js?v=9038ab2d3c", "app.js?v=9038ab2d3c", "atualiza.js?v=9038ab2d3c", "img/icone-192.png", "img/icone-redondo.png", "img/icone.png", "img/iphone.png", "img/mascote-ola.png", "img/mascote-pirueta.png", "img/mascote-salto.png", "img/topo.jpg", "img/victor.jpg", "letra/letra1.woff2", "letra/letra2.woff2", "letra/letra3.woff2", "letra/letra4.woff2", "letra/letra5.woff2", "letra/letra6.woff2"];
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
