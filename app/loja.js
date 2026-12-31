/* Onde ficam os vídeos dos atletas, as correções e os locais.
   nuvem: armazenamento partilhado da página (o treinador recebe de verdade)
   local: só este aparelho, quando a app está alojada sem servidor
   sem:   a pessoa pode ver a página mas não pode enviar
   Fora do Claude, quem entra com a sua conta usa a nuvem do Supabase (nuvem.js), com a mesma forma de guardar */
const Loja=(()=>{
const fora=!self.claude?.use&&typeof Nuvem!=='undefined';let sb=false,mudo=false;
let modo=self.claude?.use?'liga':'local',db,as,uid='eu',dono=false,meu={nome:'',lista:[]},cor={},todos=[],cors={},g={},ouvinte=()=>{};const ouve=q=>{if(!mudo)ouvinte(q)};
const col={locais:{},atletas:{},aulas:{},plano:{},convites:{}},doc={social:{},partilha:{}},vez={};
const LIM=31*1024*1024,novo=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),copia=o=>JSON.parse(JSON.stringify(o));
/* aparelho: ficheiros em IndexedDB, textos em localStorage */
const CH='turma-ass-envios',le=()=>{try{return JSON.parse(localStorage.getItem(CH))||{}}catch{return{}}},grava=()=>localStorage.setItem(CH,JSON.stringify(g));
function abreLocal(){g=le();if(g.meu){g.envios={eu:g.meu};g.cors={eu:g.cor||{}};delete g.meu;delete g.cor}g.envios??={};g.cors??={};for(const c in col)col[c]=g[c]??={};for(const c in doc)doc[c]=g[c]??={}}
/* várias contas no mesmo telefone: cada uma com os seus vídeos; a do treinador vê todas */
function usa(id,treinador,nuvem){if(nuvem&&fora){sb=true;Nuvem.abre(id);ligaN();Nuvem.arranca().catch(()=>{});return}if(sb){sb=false;Nuvem.para();modo='local';abreLocal()}if(modo!=='local')return;uid=id||'eu';dono=!!treinador;meu=g.envios[uid]??={nome:'',lista:[]};cor=g.cors[uid]??={};cors=g.cors;todos=Object.entries(g.envios).flatMap(([k,d])=>arruma(k,d))}
const idb=(m,f)=>new Promise((ok,er)=>{const o=indexedDB.open('turma-ass',1);o.onupgradeneeded=()=>o.result.createObjectStore('v');o.onerror=()=>er(o.error);o.onsuccess=()=>{const t=o.result.transaction('v',m),r=f(t.objectStore('v'));t.oncomplete=()=>{ok(r.result);o.result.close()};t.onerror=t.onabort=()=>{er(t.error);o.result.close()}}});
const urls={};
async function fonte(e){if(sb&&e.asset)return Nuvem.url(e.asset);if(e.asset)return/^[\w.-]+$/.test(e.asset)?'/_blob/'+e.asset:'';if(e.fic){if(!urls[e.id]){const b=await idb('readonly',s=>s.get(e.id));if(!b)return'';urls[e.id]=URL.createObjectURL(b)}return urls[e.id]}return''}
const arruma=(id,d)=>(Array.isArray(d?.lista)?d.lista:[]).filter(e=>e&&typeof e.id==='string').map(e=>({...e,uid:id,nome:String(d.nome||'')}));
async function liga(){
 if(sb||modo==='local'){ouve('tudo');return}
 let us;[db,as,us]=await Promise.all(['db','assets','user'].map(n=>self.claude.use(n).catch(()=>null)));
 if(!db||!us){modo='sem';ouve('tudo');return}
 uid=await us.id();dono=await us.canEdit();const esc=dono||await us.can('data.write')!==false;modo=esc&&uid?'nuvem':'sem';
 escuta();ouve('tudo')}
function escuta(){const mau=()=>{ouve('falha')};
 for(const c of['locais','aulas','plano',...(dono?['atletas','convites']:[])])db.collection(c).onSnapshot(s=>{col[c]={};s.docs.forEach(d=>col[c][d.id]=d.data());ouve(c)},mau);
 /* perfis, publicações e avaliações: toda a turma lê, cada pessoa só escreve no seu documento */
 const junta=c=>db.collection(c).onSnapshot(s=>{doc[c]={};s.docs.forEach(d=>doc[c][d.id]=d.data());ouve(c)},mau);junta('social');if(dono)junta('partilha');
 if(modo==='nuvem'){
  if(!dono){db.doc('convites/'+uid).onSnapshot(s=>{col.convites=s.exists?{[uid]:s.data()}:{};ouve('convites')},mau);db.doc('partilha/'+uid).onSnapshot(s=>{doc.partilha=s.exists?{[uid]:s.data()}:{};ouve('partilha')},mau)}
  db.doc('envios/'+uid).onSnapshot(s=>{meu=s.exists?copia(s.data()):{nome:'',lista:[]};ouve('meus')},mau);
  db.doc('correcoes/'+uid).onSnapshot(s=>{cor=s.data()||{};ouve('meus')},mau);
  if(dono){db.collection('envios').onSnapshot(s=>{todos=s.docs.flatMap(d=>arruma(d.id,d.data()));ouve('fila')},mau);
   db.collection('correcoes').onSnapshot(s=>{cors={};s.docs.forEach(d=>cors[d.id]=d.data());ouve('fila')},mau)}}}
function ligaN(){const d=!!(Nuvem.eu.aceite&&Nuvem.eu.tipo==='treinador');mudo=true;Nuvem.solta();for(const c in col)col[c]={};for(const c in doc)doc[c]={};meu={nome:'',lista:[]};cor={};todos=[];cors={};
 db=Nuvem.db;as=Nuvem.ficheiros;uid=Nuvem.id;dono=d;modo=Nuvem.eu.aceite?'nuvem':'sem';if(modo==='nuvem')escuta();mudo=false;
 Nuvem.mudou(()=>{const m=Nuvem.eu.aceite?'nuvem':'sem',t=!!(Nuvem.eu.aceite&&Nuvem.eu.tipo==='treinador');if(m!==modo||t!==dono)ligaN();ouve('tudo')});ouve('tudo')}
async function gravaMeu(f){if(modo==='local'){f(meu);grava();usa(uid,dono);return}
 const r=db.doc('envios/'+uid),s=await r.get();if(s.metadata.fromCache)throw{code:'unavailable'};const d=s.exists?copia(s.data()):{nome:'',lista:[]};f(d);await r.set(d);meu=d}
/* lê, muda e grava um documento, um de cada vez */
function mexe(c,id,f){const k=c+'/'+id,faz=async()=>{if(modo==='local'){const a=doc[c][id],d=copia(a||{});f(d);doc[c][id]=d;try{grava()}catch(x){if(a)doc[c][id]=a;else delete doc[c][id];throw x}return}
 if(modo!=='nuvem')throw{code:'not_granted'};const r=db.doc(k),s=await r.get();if(s.metadata.fromCache)throw{code:'unavailable'};const d=s.exists?copia(s.data()):{};f(d);await r.set(d);doc[c]={...doc[c],[id]:d}};return vez[k]=(vez[k]||Promise.resolve()).catch(()=>{}).then(faz)}
/* ficheiros da Social */
async function guardaF(id,b){if(b.size>LIM)throw{code:'too_large'};if(modo==='nuvem'){if(!as)throw{code:'not_granted'};return{asset:(await as.upload(b,{type:b.type.split(';')[0],privado:/^at/.test(id)})).id}}await idb('readwrite',s=>s.put(b,id));return{fic:1,id}}
async function apagaF(e){if(e.asset)await as?.delete(e.asset);else if(e.fic&&e.id){if(urls[e.id]){URL.revokeObjectURL(urls[e.id]);delete urls[e.id]}await idb('readwrite',s=>s.delete(e.id))}}
const emTexto=b=>new Promise((ok,er)=>{const l=new FileReader();l.onload=()=>ok(l.result);l.onerror=()=>er(l.error);l.readAsDataURL(b)});
const guardaP=async b=>modo==='nuvem'?(sb?'sb/':'/_blob/')+(await guardaF('',b)).asset:emTexto(b),apagaP=async u=>{if(modo==='nuvem'&&u.startsWith('/_blob/'))await as?.delete(u.slice(7));else if(sb&&u.startsWith('sb/'))await as.delete(u.slice(3))};
async function envia({ficheiro,link,m,nota,dur,nome,treinador}){
 const e={id:novo(),m,nota,dur:dur||0,q:new Date().toISOString()};
 if(ficheiro){if(ficheiro.size>LIM)throw{code:'too_large'};
  if(modo==='nuvem'){if(!as)throw{code:'not_granted'};e.asset=(await as.upload(ficheiro,{type:ficheiro.type.split(';')[0]})).id}
  else{await idb('readwrite',s=>s.put(ficheiro,e.id));e.fic=1}}
 else e.link=link;
 e.tr=treinador?1:0;
 try{await mexe('social',uid,d=>{d.nome=nome;d.tipo=dono?'treinador':'atleta';d.videos=[e,...(d.videos||[])].slice(0,60)});if(treinador)try{await gravaMeu(d=>{d.nome=nome;d.lista=[e,...(d.lista||[])]})}catch(x){await mexe('social',uid,d=>{d.videos=d.videos.filter(v=>v.id!==e.id)}).catch(()=>{});throw x}}catch(x){if(e.asset)as.delete(e.asset).catch(()=>{});if(e.fic)idb('readwrite',s=>s.delete(e.id)).catch(()=>{});throw x}
 return e}
async function apaga(id){const e=meu.lista?.find(x=>x.id===id)||doc.social[uid]?.videos?.find(x=>x.id===id);if(doc.social[uid]?.videos?.some(x=>x.id===id))await mexe('social',uid,d=>{d.videos=d.videos.filter(x=>x.id!==id)});if(meu.lista?.some(x=>x.id===id))await gravaMeu(d=>{d.lista=d.lista.filter(x=>x.id!==id)});if(e?.asset)await as?.delete(e.asset).catch(()=>{});if(e?.fic)await idb('readwrite',s=>s.delete(id)).catch(()=>{})}
async function corrige(u,id,c){if(modo==='local'){const k=g.cors[u]??={};if(c)k[id]=c;else delete k[id];grava();return}
 const r=db.doc('correcoes/'+u),s=await r.get();if(s.metadata.fromCache)throw{code:'unavailable'};const d=copia(s.data()||{});if(c)d[id]=c;else delete d[id];await r.set(d);cors[u]=d}
/* atletas, aulas, locais e lista: um documento por item. d vazio apaga */
async function poe(c,id,d){if(modo==='local'){const a=col[c][id];if(d)col[c][id]=d;else delete col[c][id];try{grava()}catch(x){if(a)col[c][id]=a;else delete col[c][id];throw x}return}const r=db.doc(c+'/'+id);if(d){await r.set(d);col[c]={...col[c],[id]:d}}else{await r.delete();const{[id]:_,...o}=col[c];col[c]=o}}
async function apagaConta(id){if(sb)return Nuvem.apagaTudo();for(const e of[...(g.envios[id]?.lista||[]),...(g.social[id]?.posts||[]),...(g.social[id]?.videos||[])])if(e.fic)await idb('readwrite',s=>s.delete(e.id)).catch(()=>{});delete g.envios[id];delete g.cors[id];delete g.social[id];delete g.partilha[id];delete g.convites[id];grava()}
/* leva para a conta da turma o que uma conta deste telefone tinha. Nada se apaga daqui e nada se repete */
async function traz(de,passo){const l=le(),n={ok:0,mal:0},faz=async f=>{try{await f();n.ok++}catch{n.mal++}passo?.(n)},leva=async(e,i)=>{if(!e?.fic)return{};const b=await idb('readonly',s=>s.get(e.id));if(!b)throw 0;const{asset}=await guardaF(i||e.id,b);return{asset}};
 if(dono){for(const[i,a]of Object.entries(l.atletas||{}))if(!col.atletas[i])await faz(async()=>{const{conta,foto,...d}=a;if(foto){const f=await leva(foto,'at'+i).catch(()=>null);if(f?.asset)d.foto=f;else n.mal++}await poe('atletas',i,d)});for(const c of['aulas','plano'])for(const[i,d]of Object.entries(l[c]||{}))if(!col[c][i])await faz(()=>poe(c,i,d))}
 for(const[i,d]of Object.entries(l.locais||{}))if(!col.locais[i]&&(Nuvem.eu.admin||/^l[a-z0-9]{8}$/.test(i)&&!d.fora))await faz(()=>poe('locais',i,d));
 const s=l.social?.[de];if(s){if(s.bio&&!doc.social[uid]?.bio)await faz(()=>mexe('social',uid,d=>{d.bio=s.bio}));for(const k of['posts','videos'])for(const e of[...(s[k]||[])].reverse())if(!doc.social[uid]?.[k]?.some(x=>x.id===e.id))await faz(async()=>{const{fic,...o}=e,f=await leva(e);await mexe('social',uid,d=>{d[k]=[{...o,...f},...(d[k]||[])].sort((a,b)=>a.q<b.q?1:-1).slice(0,100)})})}
 return n}
const temLocal=de=>{const l=le(),s=l.social?.[de]||{};return!!(Object.keys(l.atletas||{}).length||s.posts?.length||s.videos?.length)};
if(modo==='local')abreLocal();
const ERR={too_large:'O vídeo ainda está grande. Escolhe um pedaço mais curto, só com a passagem.',unsupported_type:'Este tipo de vídeo não é aceite. Grava em MP4 e tenta de novo.',quota_or_state:'O espaço da turma está cheio. Avisa o treinador para apagar vídeos antigos.',quota_exceeded:'O espaço da turma está cheio. Avisa o treinador.',rate_limited:'Muitos envios seguidos. Espera um minuto e tenta de novo.',not_granted:'A tua conta não tem permissão para enviar ficheiros. Podes enviar um link.',capability_disabled:'O envio de ficheiros não está disponível agora. Podes enviar um link.',QuotaExceededError:'Este aparelho está sem espaço.'};
const erro=x=>ERR[x?.code]||ERR[x?.name]||'O envio falhou. Vê a ligação à internet e tenta de novo. O teu vídeo continua escolhido.';

/* prepara o ficheiro: corta e encolhe só quando é preciso */
const abre=f=>new Promise((ok,er)=>{const v=document.createElement('video');v.muted=v.playsInline=true;v.preload='auto';v.src=URL.createObjectURL(f);const t=setTimeout(()=>er({code:'x'}),20000);v.onerror=()=>{clearTimeout(t);er({code:'x'})};v.onloadeddata=async()=>{clearTimeout(t);if(!isFinite(v.duration)){v.currentTime=1e7;await new Promise(r=>{v.ondurationchange=()=>isFinite(v.duration)&&r();setTimeout(r,3000)});v.currentTime=0}ok(v)}});
async function prepara(f,a,b,dur,passo){
 const tipo=f.type.split(';')[0],inteiro=a<=.15&&b>=dur-.15,serve=tipo==='video/mp4'||tipo==='video/webm';
 if(inteiro&&serve&&f.size<12*1024*1024)return{f,dur};
 const mt=['video/mp4;codecs=avc1.42E01F','video/mp4','video/webm;codecs=vp9','video/webm'].find(t=>self.MediaRecorder?.isTypeSupported(t));
 if(!mt||!HTMLCanvasElement.prototype.captureStream){if(inteiro&&serve)return{f,dur};throw{code:'unsupported_type'}}
 const v=await abre(f),k=Math.min(1,1280/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement('canvas');c.width=Math.round(v.videoWidth*k/2)*2;c.height=Math.round(v.videoHeight*k/2)*2;const g=c.getContext('2d');
 v.currentTime=a;await new Promise(r=>{v.onseeked=r;setTimeout(r,3000)});g.drawImage(v,0,0,c.width,c.height);
 const st=c.captureStream(30),rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:3e6}),ps=[];rec.ondataavailable=e=>e.data.size&&ps.push(e.data);const fim=new Promise(r=>rec.onstop=r);
 rec.start(500);try{await v.play()}catch{rec.stop();throw{code:'unavailable'}}
 await new Promise((ok,er)=>{let ult=v.currentTime,quando=Date.now();const t=setInterval(()=>{g.drawImage(v,0,0,c.width,c.height);passo?.(Math.min(1,(v.currentTime-a)/(b-a)));if(v.currentTime!==ult){ult=v.currentTime;quando=Date.now()}if(v.currentTime>=b||v.ended){clearInterval(t);ok()}else if(Date.now()-quando>15000){clearInterval(t);er({code:'unavailable'})}},33)}).finally(()=>{v.pause();rec.state!=='inactive'&&rec.stop();URL.revokeObjectURL(v.src)});
 await fim;st.getTracks().forEach(t=>t.stop());return{f:new Blob(ps,{type:mt.split(';')[0]}),dur:b-a}}
const naSocial=id=>{for(const u in doc.social)for(const k of['posts','videos']){const l=doc.social[u]?.[k],e=Array.isArray(l)&&l.find(x=>x?.id===id);if(e)return e}};
/* vídeos guardados só para mim: ficam sempre no aparelho */
const guardaK=(id,b)=>idb('readwrite',s=>s.put(b,id)),leK=id=>idb('readonly',s=>s.get(id)),apagaK=async id=>{if(urls[id]){URL.revokeObjectURL(urls[id]);delete urls[id]}await idb('readwrite',s=>s.delete(id))};
return{liga,usa,traz,temLocal,fora,get naNuvem(){return sb},get admin(){return sb?Nuvem.eu.admin:dono},get espera(){return sb&&modo==='sem'&&!!Nuvem.eu.visto},podeLocal:id=>modo==='local'?null:sb?Nuvem.eu.admin||modo==='nuvem'&&(id===undefined||Nuvem.autor(id)===uid):dono,poe,guardaK,leK,apagaK,mexe,guardaF,apagaF,guardaP,apagaP,get uid(){return uid},get social(){return doc.social},get partilhas(){return doc.partilha},get convites(){return col.convites},apagaConta,envia,apaga,corrige,local:(id,d)=>poe('locais',id,d),fonte,prepara,abre,erro,ouvir:f=>ouvinte=f,get modo(){return modo},get dono(){return dono},get meus(){return meu.lista||[]},get cor(){return cor},get nome(){return meu.nome},get locais(){return col.locais},get atletas(){return col.atletas},get aulas(){return col.aulas},get plano(){return col.plano},
 acha:id=>/^k\d+$/.test(id)?{fic:1,id}:meu.lista?.find(e=>e.id===id)||todos.find(e=>e.id===id)||naSocial(id),porCorrigir:()=>todos.filter(e=>!cors[e.uid]?.[e.id]),todos:()=>todos,corDe:e=>cors[e.uid]?.[e.id]}
})();
