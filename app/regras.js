const Regras = (() => {
  const CONTACTO = 'angolawordslalom@gmail.com',
    IG = 'https://www.instagram.com/angolaslalomseries/';
  const GA = '';
  const USO = [['Respeito', 'Trata bem todas as pessoas. Não há lugar para insultos, ameaças, racismo ou gozo com o corpo ou com o nível de alguém.'], ['O que podes publicar', 'Treinos, fotos, vídeos e dúvidas sobre patins. Publica só o que é teu, ou aquilo que te autorizaram a publicar.'], ['O que não é permitido', 'Nudez ou conteúdo sexual, violência, drogas, burlas, publicidade repetida e dados pessoais de outras pessoas. Qualquer conteúdo que ponha uma criança em risco é apagado, a conta é fechada e as autoridades são avisadas.'], ['Menores de 18 anos', 'Só usam a app com autorização de quem é responsável por eles. Antes de mostrares outra pessoa com menos de 18 anos, pede autorização a quem é responsável por ela.'], ['Denunciar e bloquear', 'Toca nos três pontos ao lado de uma publicação, resposta ou vídeo. A denúncia chega ao administrador da turma. Quem bloqueares deixa de aparecer para ti, e tu para essa pessoa.'], ['O que acontece a quem não cumpre', 'O administrador pode apagar o que foi publicado e tirar a pessoa da turma.'], ['Patinar em segurança', 'Usa capacete e proteções e treina em locais seguros. As manobras da app são uma ajuda e não substituem um treinador ao teu lado.']];
  const PRIV = [['Quem é responsável', 'A Turma Skating ASS é a app da Angola Slalom Series, feita por Victor Nzuzi, em Luanda, Angola.'], ['O que guardamos', 'Ao criares a conta: nome, fotografia, país, província, clube, escalão, telefone, email e palavra-passe. A palavra-passe fica cifrada e ninguém a consegue ler. Se entrares com o Google, ele dá-nos só o teu nome, o teu email e o endereço da tua fotografia de perfil, e nunca a palavra-passe do Google. Se entrares com a Apple, ela dá-nos só o teu email, que podes esconder. Ao usares a app: a biografia, as publicações, as respostas, as avaliações, os vídeos que envias, o teu progresso, os treinos, as notas, os locais que juntas e as denúncias que fazes. Um treinador pode também registar atletas, com nome, fotografia, nível e presenças.'], ['Para que serve', 'Para entrares na tua conta, aprenderes, treinares e falares com a turma, e para o treinador te acompanhar. Não vendemos dados, não há anúncios de redes de publicidade e não seguimos o que fazes noutras apps. Os patrocinadores da turma aparecem no Início só com o nome e o logótipo, e não recebem dados teus.'], ['Mensalidades', 'O pagamento é feito na app do teu banco, fora daqui. A turma guarda o teu plano, o que pagaste e a imagem do comprovativo que enviares, que só tu e o administrador veem. Se és treinador, o administrador vê também o nome dos atletas que registaste, para fazer a conta do ano. O perfil de cada um abre quando o pagamento for validado. Nunca peças nem escrevas aqui códigos ou palavras-passe do banco. Apaga-se tudo com a tua conta.'], ['Turma Pro', 'O Turma Pro paga-se uma vez, da mesma maneira, e fica ligado à tua conta. Sem ele continuas a ter a lista obrigatória, a Iniciação e o Intermédio. Quem não quiser pagar continua na turma como sempre.'], ...(GA ? [['Estatísticas', 'Se aceitares, a Google Analytics conta as páginas da app que são abertas, o tipo de telefone e o país. Não recebe o teu nome, o teu email, nem o que escreves ou mostras, e não serve para anúncios. Está desligado até aceitares, e mudas de ideias em Perfil, Definições.']] : []), ['Quem vê o quê', 'O nome, a fotografia, a biografia, as publicações e os vídeos que mostras são vistos por quem tem conta na turma. Qualquer pessoa pode criar conta como atleta. A província, o clube, o escalão, o telefone e o email só são vistos por ti e pelo administrador. O clube ou escola de um treinador é a exceção: toda a turma vê a página do clube, com os contactos que o treinador lá puser. O progresso e as notas são só teus. O treinador só vê os teus resultados e os vídeos que lhe envias depois de aceitares. Tu vês as avaliações que ele faz das tuas manobras, e só ele as pode mudar. Quando treinas com ele, o relatório do teu treino fica na tua ficha: vês só a tua parte. Quando marcas uma manobra, treinas, envias um vídeo ou respondes a uma aula, o teu treinador recebe um aviso, e tu recebes os dele; apagam-se ao fim de 30 dias. No Android, o telefone pergunta por esses avisos com uma chave que só serve para isso, e podes desligá-los em Perfil, Avisos e lembretes. O administrador recebe todos os vídeos enviados, pode corrigi-los e pode apagar vídeos e publicações. As aulas e os cursos que um treinador marca aparecem a todos. Quando dizes se vais, o teu nome só é visto por esse treinador e pelo administrador; os outros veem apenas quantas pessoas vão. As denúncias só o administrador as vê.'], ['Localização', 'Se tocares para ver a que distância fica um local, ou para marcar um local novo, o telefone pergunta se autorizas. A conta da distância é feita no telefone e a tua posição não é guardada. Se marcares um local, a posição desse local fica visível para a turma.'], ['Onde ficam os dados', 'Na Supabase, o serviço que guarda as contas da turma, em servidores na União Europeia. Os dados viajam sempre cifrados. Uma cópia do que é teu fica também no teu telefone.'], ['Outros serviços', 'Os vídeos das manobras vêm do YouTube, da Google, e o mapa vem do OpenStreetMap. Quando os abres, esses serviços recebem o endereço de internet do teu aparelho, como em qualquer página.'], ['Durante quanto tempo', 'Enquanto tiveres conta. Quando a apagas, saem da turma o perfil, as publicações, as fotografias, os vídeos e o progresso. A ficha que um treinador escreveu sobre um atleta apaga-se a pedido.'], ['Os teus direitos', 'Podes ver e corrigir os teus dados no Perfil, e apagar tudo em Perfil, Apagar esta conta. Também podes apagar a conta pela internet, ou pedir ajuda pelo contacto em baixo.'], ['Menores de 18 anos', 'Precisam da autorização de quem é responsável por eles. O responsável pode pedir para ver ou apagar os dados.']];
  const MOTIVOS = [['ofensa', 'Ofensa ou ameaça'], ['sexual', 'Nudez ou conteúdo sexual'], ['violencia', 'Violência ou perigo'], ['crianca', 'Risco para uma criança'], ['spam', 'Publicidade ou burla'], ['outro', 'Outro motivo']];
  const NOMES = {
    publicacao: 'uma publicação',
    resposta: 'uma resposta',
    video: 'um vídeo',
    avaliacao: 'um conselho',
    pessoa: 'a pessoa'
  };
  let X;
  const contacto = () => `<section class="sec"><h2>Contacto</h2><p style="margin-top:8px">${CONTACTO ? `Escreve para <a href="mailto:${CONTACTO}">${CONTACTO}</a>, ou envia mensagem` : 'Envia mensagem'} à <a href="${IG}" target="_blank" rel="noopener">Angola Slalom Series no Instagram</a>.</p></section>`;
  const corpo = l => `<dl class="regras cx" style="margin-top:12px">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
  const vista = k => X.cab(k === 'uso' ? 'Regras de uso' : 'Privacidade') + `<div style="padding-top:20px"><h1 tabindex="-1">${k === 'uso' ? 'Regras de uso' : 'Privacidade'}</h1><p class="sub">${k === 'uso' ? 'O que combinamos para a turma ser boa para todos.' : 'O que guardamos, quem vê e como apagas.'}</p></div>${corpo(k === 'uso' ? USO : PRIV)}${contacto()}<p style="margin-top:16px"><a href="#${k === 'uso' ? 'privacidade' : 'regras-uso'}">${k === 'uso' ? 'Ver a privacidade' : 'Ver as regras de uso'}</a></p>`;
  const ha = () => Loja.naNuvem && Loja.modo === 'nuvem',
    falta = () => {
      const m = ha() && Nuvem.membros.find(m => m.id === Loja.uid);
      return !!m && 'regras' in m && !m.regras;
    };
  const pede = () => `<div class="cx"><h2>Antes de continuares</h2><p style="margin:6px 0 4px">Para veres e escreveres na turma, aceita as regras. São curtas.</p><ul class="pontos"><li>Respeita toda a gente.</li><li>Publica só o que é teu.</li><li>Nada de nudez, violência ou burlas.</li><li>Com menores de 18 anos, pede sempre autorização.</li></ul><p style="margin:10px 0 16px"><a href="#regras-uso">Regras de uso</a> e <a href="#privacidade">privacidade</a></p><p class="err" id="rgerr" role="alert"></p><button class="btn go cheio" data-act="raceita">Aceito as regras</button></div>`;
  const caixa = () => `<label class="aceito"><input type="checkbox" id="kregras"><span>Aceito as <button type="button" class="liga" data-act="rler" data-v="uso">regras de uso</button> e a <button type="button" class="liga" data-act="rler" data-v="priv">privacidade</button>.</span></label>`;
  const bloq = u => !!(Loja.naNuvem && Nuvem.bloqueados[u]);
  const mais = (u, tipo, ref) => ha() && u !== Loja.uid ? `<button class="ico" data-act="rmais" data-v="${u}|${tipo}|${ref}" aria-label="Denunciar ou bloquear ${X.esc(Social.nomeDe(u))}">${X.ic('pontos')}</button>` : '';
  const naPessoa = u => !ha() || u === Loja.uid ? '' : `<div class="acoes" style="margin:0 0 6px"><button class="btn" data-act="rden" data-v="${u}|pessoa|">Denunciar</button><button class="btn" data-act="${bloq(u) ? 'rdesbl' : 'rbloq'}" data-v="${u}">${bloq(u) ? 'Desbloquear' : 'Bloquear'}</button></div>`;
  const op = (a, v, i, t) => `<button class="op" data-act="${a}" data-v="${v}">${X.ic(i)}<span>${t}</span>${X.ic('seta')}</button>`;
  const novas = () => Loja.naNuvem && Loja.admin ? Nuvem.denuncias.filter(d => !d.tratada).length : 0;
  const nome = u => {
    var _Nuvem$membros$find;
    return X.esc(((_Nuvem$membros$find = Nuvem.membros.find(m => m.id === u)) === null || _Nuvem$membros$find === void 0 ? void 0 : _Nuvem$membros$find.nome) || Social.nomeDe(u));
  };
  const onde = d => {
    var _s$aval;
    const s = Loja.social[d.alvo] || {},
      l = x => Array.isArray(x) ? x : [];
    return d.tipo === 'publicacao' ? l(s.posts).find(e => e.id === d.ref) : d.tipo === 'resposta' ? l(s.resp).find(e => e.id === d.ref) : d.tipo === 'video' ? l(s.videos).find(e => e.id === d.ref) : d.tipo === 'avaliacao' ? (_s$aval = s.aval) === null || _s$aval === void 0 ? void 0 : _s$aval[d.ref] : null;
  };
  function vDenuncias() {
    const l = [...Nuvem.denuncias].sort((a, b) => a.criado < b.criado ? 1 : -1),
      n = l.filter(d => !d.tratada),
      v = l.filter(d => d.tratada).slice(0, 30),
      li = d => {
        var _MOTIVOS$find;
        const o = onde(d),
          m = Nuvem.membros.find(m => m.id === d.alvo);
        return `<li class="cx"><h3>${((_MOTIVOS$find = MOTIVOS.find(m => m[0] === d.motivo)) === null || _MOTIVOS$find === void 0 ? void 0 : _MOTIVOS$find[1]) || 'Outro motivo'}</h3><p class="sub">${nome(d.quem)} denunciou ${NOMES[d.tipo]}${d.tipo === 'pessoa' ? ' ' : ' de '}${nome(d.alvo)}, a ${new Date(d.criado).toLocaleDateString('pt-PT', {
          day: 'numeric',
          month: 'long'
        })}.</p>${d.copia ? `<blockquote class="cop">${X.esc(d.copia)}</blockquote>` : ''}${d.nota ? `<p class="ptxt">${X.esc(d.nota)}</p>` : ''}
 ${o && (o.asset || o.link || o.fic) ? d.tipo === 'publicacao' && o.k === 'foto' ? `<img class="pfoto" data-foto="${o.id}" alt="Fotografia denunciada">` : X.tela('', 'Vídeo denunciado', o.id) + X.comandos : ''}
 ${d.tratada ? `<p class="sub" style="margin-top:8px">${d.tipo === 'pessoa' ? 'Já vista.' : o ? 'Já vista. Continua publicado.' : 'Já vista. Foi apagado.'}</p>` : `<div class="acoes">${o ? `<button class="btn go" data-act="rtira" data-v="${d.id}">Apagar o que foi denunciado</button>` : ''}${m !== null && m !== void 0 && m.aceite && d.alvo !== Loja.uid ? `<button class="btn" data-act="rfora" data-v="${d.id}">Tirar da turma</button>` : ''}<button class="btn" data-act="rvista" data-v="${d.id}">Deixar ficar</button></div>`}</li>`;
      };
    return X.cab('Denúncias') + `<div style="padding-top:20px"><h1 tabindex="-1">Denúncias</h1><p class="sub">Só tu as vês. Responde em 24 horas, se puderes.</p></div><section class="sec"><h2>Por ver</h2>${n.length ? `<ul class="membros">${n.map(li).join('')}</ul>` : '<p class="sub">Nenhuma denúncia por ver.</p>'}</section>${v.length ? `<section class="sec"><h2>Já vistas</h2><ul class="membros">${v.map(li).join('')}</ul></section>` : ''}`;
  }
  const vBloqueados = () => {
    const l = Object.keys(Nuvem.bloqueados);
    return X.cab('Pessoas bloqueadas') + `<div style="padding-top:20px"><h1 tabindex="-1">Pessoas bloqueadas</h1><p class="sub">Não vês o que publicam e elas não veem o que publicas. Não ficam a saber.</p></div>${l.length ? `<ul class="membros">${l.map(u => `<li class="cx entre"><b>${X.esc(Nuvem.bloqueados[u] || 'Pessoa bloqueada')}</b><button class="btn" data-act="rdesbl" data-v="${u}">Desbloquear</button></li>`).join('')}</ul>` : '<p class="sub" style="margin-top:12px">Não bloqueaste ninguém.</p>'}`;
  };
  const den = i => Nuvem.denuncias.find(d => d.id === i),
    mal = 'Não ficou guardado. Vê a ligação à internet e tenta de novo.';
  const trata = async (i, b, f, t) => {
    b.disabled = true;
    try {
      await (f === null || f === void 0 ? void 0 : f(den(i)));
      await Nuvem.trata(i);
      X.manter();
      X.aviso(t);
    } catch {
      b.disabled = false;
      X.aviso(mal);
    }
  };
  const A = {
    async raceita(_, b) {
      b.disabled = true;
      try {
        await Nuvem.aceitaRegras();
        X.manter();
      } catch {
        b.disabled = false;
        X.$('#rgerr').textContent = mal;
      }
    },
    rler(k) {
      X.folha(X.topoF(k === 'uso' ? 'Regras de uso' : 'Privacidade') + corpo(k === 'uso' ? USO : PRIV) + '<button class="btn go cheio" style="margin-top:14px" data-act="fecha">Fechar</button>');
    },
    rmais(v) {
      const [u, tipo] = v.split('|');
      X.folha(X.topoF(nome(u)) + `<div class="menu" style="margin-top:8px">${op('rden', v, 'aviso', 'Denunciar ' + (tipo === 'publicacao' ? 'esta publicação' : tipo === 'resposta' ? 'esta resposta' : tipo === 'video' ? 'este vídeo' : 'este conselho'))}${op('rden', u + '|pessoa|', 'eu', 'Denunciar esta pessoa')}${op('rbloq', u, 'x', 'Bloquear esta pessoa')}</div>`);
    },
    rden(v) {
      const [u, tipo] = v.split('|');
      X.folha(X.topoF('Denunciar') + `<form class="form" data-form="rdenuncia" data-v="${v}" style="margin-top:8px"><fieldset><legend>O que se passa com ${tipo === 'pessoa' ? nome(u) : 'isto'}?</legend>${MOTIVOS.map(([k, t]) => `<label class="aceito"><input type="radio" name="rmot" value="${k}"><span>${t}</span></label>`).join('')}</fieldset><div><label for="rnota">Queres explicar melhor? (opcional)</label><textarea id="rnota" rows="2" maxlength="500"></textarea></div><p class="sub">Só o administrador da turma lê a denúncia. A outra pessoa não fica a saber.</p><p class="err" id="rderr" role="alert"></p><button class="btn go">Enviar denúncia</button></form>`);
    },
    rbloq(u) {
      X.folha(X.topoF('Bloquear ' + nome(u) + '?') + `<p style="margin:10px 0 16px">Deixas de ver o que publica, e essa pessoa deixa de ver o que publicas. Não fica a saber. O administrador continua a poder ajudar.</p><p class="err" id="rberr" role="alert"></p><div style="display:flex;gap:10px"><button class="btn" style="flex:1" data-act="fecha">Cancelar</button><button class="btn go" style="flex:1" data-act="rbloqsim" data-v="${u}">Bloquear</button></div>`);
    },
    async rbloqsim(u, b) {
      b.disabled = true;
      const n = Social.nomeDe(u);
      try {
        await Nuvem.bloqueia(u, n);
        X.fecha();
        if (X.rota() === 's-' + u) X.vai('social');else X.manter();
        X.aviso(`Bloqueaste ${n}.`, 'Anular', () => A.rdesbl(u));
      } catch {
        b.disabled = false;
        X.$('#rberr').textContent = mal;
      }
    },
    async rdesbl(u, b) {
      if (b) b.disabled = true;
      try {
        await Nuvem.desbloqueia(u);
        X.manter();
        X.aviso('Já não está bloqueada.');
      } catch {
        if (b) b.disabled = false;
        X.aviso(mal);
      }
    },
    rvista(i, b) {
      return trata(i, b, null, 'Denúncia vista.');
    },
    rtira(i, b) {
      return trata(i, b, async d => {
        const o = onde(d);
        await Loja.mexe('social', d.alvo, s => {
          const f = k => {
            s[k] = (Array.isArray(s[k]) ? s[k] : []).filter(e => e.id !== d.ref);
          };
          if (d.tipo === 'avaliacao') {
            if (s.aval) delete s.aval[d.ref];
          } else f({
            publicacao: 'posts',
            resposta: 'resp',
            video: 'videos'
          }[d.tipo]);
        });
        if (o !== null && o !== void 0 && o.asset) Loja.apagaF(o).catch(() => {});
      }, 'Apagado da turma.');
    },
    rfora(i, b) {
      return trata(i, b, d => Nuvem.muda(d.alvo, {
        aceite: false
      }), 'Essa pessoa saiu da turma.');
    }
  };
  async function envia(el) {
    var _el$querySelector;
    const [u, tipo, ref] = el.dataset.v.split('|'),
      m = (_el$querySelector = el.querySelector('input:checked')) === null || _el$querySelector === void 0 ? void 0 : _el$querySelector.value,
      er = X.$('#rderr'),
      b = el.querySelector('.go');
    if (!m) {
      er.textContent = 'Escolhe o que se passa.';
      return;
    }
    b.disabled = true;
    er.textContent = '';
    try {
      await Nuvem.denuncia(u, tipo, ref, m, X.$('#rnota').value.trim());
      X.folha(X.topoF('Denúncia enviada') + `<p style="margin:10px 0 16px">Obrigado por avisares. O administrador vai ver.${bloq(u) ? '' : ' Se não queres ver mais esta pessoa, podes bloqueá-la.'}</p><div style="display:flex;gap:10px">${bloq(u) ? '' : `<button class="btn" style="flex:1" data-act="rbloq" data-v="${u}">Bloquear</button>`}<button class="btn go" style="flex:1" data-act="fecha">Fechar</button></div>`);
    } catch {
      b.disabled = false;
      er.textContent = mal;
    }
  }
  return {
    A,
    GA,
    USO,
    PRIV,
    CONTACTO,
    IG,
    vista,
    vDenuncias,
    vBloqueados,
    falta,
    pede,
    caixa,
    bloq,
    mais,
    naPessoa,
    novas,
    envia,
    liga(x) {
      X = x;
    }
  };
})();