const TEXTOS = {
  "fish": {
    diz: "Os dois pés abrem à volta do cone e voltam a juntar-se.",
    como: ["Começa devagar, com os pés lado a lado e os joelhos fletidos.", "Antes do cone, deixa os pés abrir, um para cada lado.", "Depois do cone, puxa os pés para dentro até quase se tocarem.", "Repete no cone seguinte, sempre com a mesma abertura."],
    erros: ["Abrir demasiado e ficar sem força para fechar.", "Olhar para os pés em vez de olhar para o fim da linha."]
  },
  "snake": {
    diz: "Os dois pés em linha, um atrás do outro, no mesmo caminho.",
    antes: "Fish",
    como: ["Põe um pé à frente do outro, na mesma linha.", "Dobra os joelhos e deixa o peso repartido pelos dois patins.", "Roda a anca para um lado e para o outro. Os pés vão atrás.", "Passa um cone por cada lado, sem pressa."],
    erros: ["Endireitar as pernas a meio da linha.", "Deixar o pé de trás fazer um caminho diferente do da frente."]
  },
  "cross": {
    diz: "Os pés abrem no cone e cruzam entre os cones.",
    antes: "Fish",
    como: ["Treina primeiro sem cones: abre, cruza, abre.", "Nos cones, abre os pés para o cone passar no meio.", "Entre os cones, cruza um pé à frente do outro.", "Alterna o pé que passa à frente, para treinares os dois lados."],
    erros: ["Cruzar tarde e tocar no cone seguinte.", "Cruzar sempre com o mesmo pé."]
  },
  "back fish": {
    diz: "O Fish feito de costas.",
    antes: "Fish",
    como: ["Anda de costas sem cones até te sentires à vontade.", "Olha por cima de um ombro para veres a linha.", "Abre os pés no cone e fecha-os a seguir, como no Fish."],
    erros: ["Olhar só para os pés.", "Inclinar o corpo para trás."]
  },
  "back snake": {
    diz: "O Snake feito de costas.",
    antes: "Snake",
    como: ["Repete o Snake de frente até sair sem pensar.", "De costas, põe os pés em linha e olha por cima do ombro.", "Deixa a anca comandar a curva, com os joelhos fletidos."],
    erros: ["Perder os cones de vista.", "Fazer força com os pés em vez de rodar a anca."]
  },
  "back cross": {
    diz: "O Cross feito de costas.",
    antes: "Back Fish",
    como: ["Treina o cruzamento de costas, sem cones.", "Abre no cone e cruza no espaço entre os cones.", "Olha para trás, por cima do ombro, para acertares o tempo."],
    erros: ["Começar depressa de mais.", "Cruzar em cima do cone."]
  },
  "one foot": {
    diz: "Um pé faz a linha toda, o outro vai no ar.",
    antes: "Snake",
    como: ["Aguenta-te num pé, em linha reta, durante alguns segundos.", "Entra na linha com alguma velocidade.", "Dobra o joelho de apoio e roda a anca de um lado para o outro.", "Começa por três cones. Quando saírem bem, junta mais um."],
    erros: ["Esticar a perna de apoio.", "Balançar muito a perna que vai no ar."]
  },
  "one foot backward": {
    diz: "O One Foot feito de costas.",
    antes: "One Foot",
    como: ["Tem primeiro o One Foot de frente e o Back Snake seguros.", "Entra de costas, com os ombros virados para veres a linha.", "Levanta um pé e continua a curvar com o joelho e a anca."],
    erros: ["Levantar o pé antes de teres equilíbrio.", "Ir com a perna de apoio direita."]
  },
  "nelson": {
    diz: "O pé de trás vai até ao pé da frente e volta a afastar-se.",
    antes: "Snake",
    como: ["Entra com os pés em linha, um à frente do outro.", "Aproxima o pé de trás do pé da frente e deixa-o voltar.", "Escolhe Nelson Snake ou Nelson Cross e mantém a variante até ao fim.", "Procura o mesmo ritmo em toda a linha."],
    erros: ["Mudar de variante a meio.", "Acelerar nos últimos cones."]
  },
  "heel toe": {
    diz: "O pé da frente rola no calcanhar e o de trás na ponta.",
    antes: "Snake",
    como: ["Treina parado: levanta a ponta do pé da frente e o calcanhar do de trás.", "Anda em linha reta nessa posição, com os joelhos fletidos.", "Só depois junta as curvas à volta dos cones."],
    erros: ["Pôr o peso todo num só pé.", "Entrar nos cones antes de aguentar a posição em linha reta."]
  },
  "eagle": {
    diz: "Calcanhar com calcanhar, uma ponta para cada lado.",
    antes: "Cross",
    como: ["Abre as ancas com calma antes de começar.", "Sem cones, desliza com os calcanhares virados um para o outro.", "Quando a posição estiver estável, começa a curvar.", "Se sentires dor nos joelhos, para."],
    erros: ["Forçar os joelhos em vez de abrir as ancas.", "Inclinar o tronco para a frente."]
  },
  "footgun": {
    diz: "Sentado num pé, com a outra perna esticada para a frente.",
    antes: "Small Car",
    como: ["Treina o agachamento num pé, com apoio.", "A rolar, senta-te com os dois pés no chão.", "Estica uma perna para a frente e mantém o peso no patim de apoio."],
    erros: ["Deixar cair o peso para trás.", "Descer depressa de mais."]
  },
  "crab": {
    "diz": "Os pés mudam entre a posição A e a posição V, um para a frente e outro para trás. Prepara os saltos.",
    "antes": "X",
    "como": ["Parado, aprende as duas posições: pontas juntas (A) e calcanhares juntos (V).", "Troca de A para V sem saltar, só a rodar os pés.", "Avança um pé e recua o outro em cada troca.", "Entra nos cones de 50 cm. Se for apertado, usa os de 80 cm."],
    "erros": ["Saltar antes de a troca sair limpa.", "Olhar para os pés em vez da linha."]
  },
  "italian": {
    "diz": "Junta o Back Cross a uma meia-lua, de frente para costas. Cruza e roda no mesmo movimento.",
    "antes": "Mabrouk",
    "como": ["Treina a meia-lua sem cones: roda com os pés abertos, em A e em V.", "Faz o Back Cross e sai logo para a meia-lua.", "Liga as duas partes sem parar.", "Começa nos cones de 80 cm."],
    "erros": ["Parar entre o cruzamento e a rotação.", "Rodar só os pés e deixar os ombros para trás."]
  },
  "8": {
    "diz": "Dois compassos de frente seguidos. O pé que não está na ponta desenha um oito à volta dos cones.",
    "antes": "Volt",
    "como": ["Treina o compasso: um pé na ponta serve de eixo, o outro roda à volta.", "Faz um compasso para cada lado, sem cones.", "Junta os dois e desenha o oito.", "Começa nos cones de 50 cm."],
    "erros": ["Sair de cima da ponta que serve de eixo.", "Fazer um lado maior do que o outro."]
  },
  "x": {
    "diz": "Anda-se de lado na linha, a trocar os pés entre as posições A e V.",
    "antes": "Cross",
    "como": ["Põe-te de lado para a linha.", "Treina parado a troca entre A e V.", "Usa cada troca para avançar um cone.", "Experimenta os cones de 50 e de 80 cm."],
    "erros": ["Virar o corpo para a frente a meio.", "Fazer passos grandes de mais."]
  },
  "sun": {
    "diz": "Uma volta completa: Cross, compasso de frente, compasso de costas e Back Cross.",
    "antes": "Back Cross",
    "como": ["Tem o Cross e o Back Cross seguros.", "Treina os dois compassos sem cones.", "Junta as quatro partes devagar.", "Começa nos cones de 80 cm."],
    "erros": ["Perder o equilíbrio na passagem de frente para costas.", "Acelerar na parte de costas."]
  },
  "mabrouk": {
    "diz": "Uma volta contínua: Cross, meia-lua em V, Back Cross e meia-lua em A.",
    "antes": "Back Cross",
    "como": ["Tem o Cross e o Back Cross seguros.", "Treina as duas meias-luas, em V e em A.", "Junta o Cross no início e o Back Cross no meio.", "Começa nos cones de 120 cm."],
    "erros": ["Fechar pouco as meias-luas e sair da linha.", "Parar antes do Back Cross."]
  },
  "volt": {
    "diz": "A entrada nos giros. Um pé fica na ponta e serve de eixo, o outro roda à volta dele.",
    "antes": "Cross",
    "como": ["Sem cones, levanta um calcanhar e aguenta-te nessa ponta.", "Roda o outro pé à volta, com as rodas todas no chão.", "Quando a volta sair redonda, passa para os cones de 80 cm."],
    "erros": ["Pôr o peso todo na ponta.", "Rodar sem olhar para onde vais."]
  },
  "back nelson": {
    "diz": "O Nelson feito de costas.",
    "antes": "Nelson",
    "como": ["Tem primeiro o Nelson de frente e o Back Snake.", "Olha por cima do ombro para veres os cones.", "Aproxima um pé do outro e deixa-o voltar, sempre no mesmo ritmo."],
    "erros": ["Perder os cones de vista.", "Mudar de variante a meio da linha."]
  },
  "back 8": {
    "diz": "O oito feito de costas, com dois compassos seguidos.",
    "antes": "8",
    "como": ["Repete o 8 de frente para os dois lados.", "Treina o compasso de costas sem cones.", "Junta os dois compassos e desenha o oito."],
    "erros": ["Inclinar o corpo para trás.", "Sair de cima da ponta que serve de eixo."]
  },
  "small car": {
    "diz": "Agachado, com um pé no calcanhar e o outro na ponta, a passar baixo pelos cones.",
    "antes": "Snake",
    "como": ["Treina o agachamento com os dois patins no chão.", "Levanta a ponta de um pé e o calcanhar do outro.", "Abre os braços e desliza em linha reta.", "Só depois entra nos cones."],
    "erros": ["Descer com as costas muito dobradas.", "Entrar nos cones com pouca velocidade."]
  },
  "chap chap": {
    "diz": "Passos curtos e seguidos, com os pés a alternar junto aos cones.",
    "antes": "X",
    "como": ["Faz primeiro o X devagar.", "Encurta os passos e mantém os pés perto dos cones.", "Alterna os pés sempre ao mesmo ritmo.", "Começa com três cones e junta mais quando não tocares em nenhum."],
    "erros": ["Dar passos grandes e perder o ritmo.", "Endireitar os joelhos."]
  },
  "x jump": {
    "diz": "O X com um pequeno salto em cada troca de pés.",
    "antes": "Crab",
    "como": ["Faz o X sem saltar até ficar limpo.", "Junta um salto baixo a cada troca.", "Cai com os joelhos fletidos e os dois pés ao mesmo tempo."],
    "erros": ["Saltar alto de mais.", "Cair com as pernas direitas."]
  },
  "crazy": {
    "diz": "Cross e Back Cross seguidos, sem parar entre um e outro.",
    "antes": "Back Cross",
    "como": ["Tem o Cross e o Back Cross seguros dos dois lados.", "Faz um de cada, devagar, sem cones.", "Liga-os até não haver pausa.", "Começa nos cones de 50 cm e experimenta depois os outros."],
    "erros": ["Parar na passagem de frente para costas.", "Cruzar sempre com o mesmo pé."]
  },
  "brush": {
    "diz": "Um cruzado que avança em linha reta, parecido com o J turn.",
    "antes": "8",
    "como": ["Treina entrar e sair do compasso cruzado na ponta.", "Cruza, apoia a ponta e desfaz logo o cruzamento.", "Avança cone a cone, nos de 80 cm."],
    "erros": ["Ficar preso na posição cruzada.", "Pôr peso de mais na ponta."]
  },
  "mexican": {
    "diz": "Um giro dentro da linha. Entra em Back Nelson e o Cross dá o impulso.",
    "antes": "Back Nelson",
    "como": ["Repete o Back Nelson até controlares o ritmo.", "Treina o giro sem cones.", "Sai do Back Nelson, cruza e deixa o cruzamento puxar o giro.", "Começa nos cones de 80 cm."],
    "erros": ["Forçar o giro com os braços.", "Entrar no giro sem impulso."]
  },
  "crazy sun": {
    "diz": "O Sun feito com trocas rápidas, na ponta, a rodar sem parar.",
    "antes": "Sun",
    "como": ["Tem o Sun a sair sem pausas.", "Repete cada parte na ponta, sem cones.", "Liga as partes duas a duas.", "Aumenta a velocidade só quando a sequência estiver limpa."],
    "erros": ["Acelerar antes de acertar a ordem.", "Baixar o calcanhar a meio."]
  },
  "total cross": {
    "diz": "Cross de frente e de costas ligados por uma rotação, com troca de base ao passar para trás.",
    "antes": "Crazy",
    "como": ["Tem o Crazy a sair sem pausas.", "Treina a rotação entre os dois cruzamentos.", "Troca o pé da base ao passares para costas.", "Usa os cones de 80 cm."],
    "erros": ["Esquecer a troca de base.", "Abrir muito os pés na rotação."]
  },
  "j turn": {
    "diz": "Um giro em compasso: um pé serve de eixo e o outro passa à volta dele.",
    "antes": "Volt",
    "como": ["Tem o Volt e o 8 seguros.", "Treina o giro sem cones, para os dois lados.", "Entra nos cones de 80 cm, um giro de cada vez."],
    "erros": ["Sair de cima do pé que serve de eixo.", "Rodar a anca tarde."]
  },
  "fan volt": {
    "diz": "Um Volt com as rodas dos dois patins no chão, sem usar a ponta como eixo.",
    "antes": "Volt",
    "como": ["Repete o Volt normal.", "Faz a mesma volta com os dois patins assentes.", "Experimenta primeiro os cones de 120 cm."],
    "erros": ["Levantar o calcanhar por hábito.", "Fazer a volta pequena de mais."]
  },
  "crazy leg": {
    "diz": "Movimento rápido de pernas e braços à volta dos cones, quase sem sair do lugar.",
    "antes": "Crab",
    "como": ["Treina em casa, sem cones: roda um pé e depois o outro.", "Junta os braços, do lado contrário às pernas.", "Faz à volta de um cone. Depois avança nos de 50 cm."],
    "erros": ["Ficar com as pernas direitas.", "Ter pressa antes de ter ritmo."]
  },
  "shift flat": {
    "diz": "Um só pé, com as rodas todas no chão, a mudar de direção entre os cones.",
    "antes": "One Foot",
    "como": ["Tem o One Foot seguro.", "Sem cones, avança num pé e muda de direção com o joelho e a anca.", "Mantém as rodas todas no chão.", "Começa com três cones."],
    "erros": ["Usar os ombros para virar.", "Tocar com o outro pé no chão."]
  },
  "wiper": {
    "diz": "Pequenos saltos em que os pés vão de um lado para o outro, como um limpa-vidros.",
    "antes": "X Jump",
    "como": ["Parado, salta de um lado para o outro de uma linha, com os pés juntos.", "Mantém os saltos baixos.", "Junta um pequeno avanço em cada salto.", "Passa para os cones quando caíres sempre com os joelhos fletidos."],
    "erros": ["Saltar alto de mais.", "Cair com um pé antes do outro."]
  },
  "back one foot spin": {
    "diz": "Giro num só pé, a rodar para trás à volta do cone.",
    "antes": "One Foot Backward",
    "como": ["Tem o One Foot Backward seguro.", "Faz círculos largos de costas, num pé, sem cones.", "Põe um cone no meio e fecha o círculo aos poucos.", "Olha para dentro do círculo, por cima do ombro."],
    "erros": ["Fechar o círculo cedo de mais.", "Inclinar o corpo para trás."]
  },
  "toe toe spinning": {
    "diz": "Giro nas pontas dos dois pés, à volta de um só cone.",
    "antes": "Volt",
    "como": ["Treina ficar nas duas pontas, parado.", "Faz meia volta à volta do cone.", "Junta voltas aos poucos."],
    "erros": ["Subir às pontas já desequilibrado.", "Olhar para o cone em vez de olhar em frente."]
  },
  "toe christie": {
    "diz": "Muito baixo, com uma perna dobrada na ponta e a outra esticada.",
    "antes": "Christie",
    "como": ["Tem o Christie a sair com calma.", "Treina ficar na ponta em baixo, com apoio.", "Desliza poucos metros em linha reta.", "Só depois entra nos cones."],
    "erros": ["Levantar o corpo para compensar.", "Deixar o calcanhar descer."]
  },
  "christie": {
    "diz": "Muito baixo, sentado numa perna e com a outra esticada.",
    "antes": "Footgun",
    "como": ["Tem o agachamento num pé controlado.", "Desce devagar, com os braços à frente.", "Estica a outra perna sem a deixar tocar no chão.", "Desliza em linha reta antes de entrares nos cones."],
    "erros": ["Cair para o lado da perna esticada.", "Descer sem aquecer os joelhos."]
  },
  "cobra": {
    "diz": "Pernas cruzadas e juntas, a torcer de um lado para o outro ao longo da linha.",
    "antes": "Crazy",
    "como": ["Cruza as pernas parado e encontra o equilíbrio.", "Torce os dois pés para um lado e depois para o outro.", "Desliza assim em linha reta.", "Entra nos cones com a torção a comandar a curva."],
    "erros": ["Descruzar as pernas a meio.", "Torcer só os pés, sem a anca."]
  },
  "butterfly": {
    "diz": "Torção de nível avançado, com as pernas cruzadas e as ancas bem abertas. Pede alongamento e força.",
    "antes": "Eagle",
    "como": ["Alonga primeiro na posição de Eagle, Z Eagle e J turn.", "Treina a posição com apoio, parado.", "Desliza sem cones.", "Começa nos cones de 120 cm. Se doer, para."],
    "erros": ["Saltar o aquecimento.", "Forçar os joelhos."]
  },
  "seven": {
    "diz": "Num pé, a rodar para a frente e para trás à volta dos cones, com a outra perna no ar.",
    "antes": "Shift Flat",
    "como": ["Tem o One Foot de frente e de costas.", "Sem cones, treina a meia volta num só pé.", "Liga as meias voltas para os dois sentidos.", "Começa com um cone de cada vez."],
    "erros": ["Rodar os ombros tarde.", "Pousar o outro pé."]
  },
  "toe wheeling": {
    "diz": "A linha feita só na roda da frente de um patim.",
    "antes": "One Foot",
    "como": ["Treina ficar na ponta de um pé, com apoio.", "Rola em linha reta só nessa roda.", "Junta curvas quando aguentares alguns metros."],
    "erros": ["Baixar o calcanhar a meio.", "Olhar para baixo."]
  },
  "toe shift": {
    "diz": "Na ponta de um só pé, a mudar de direção entre os cones.",
    "antes": "Toe Wheeling",
    "como": ["Tem o Toe Wheeling seguro.", "Na ponta, muda de direção sem cones.", "Faz mudanças pequenas e regulares.", "Entra nos cones devagar."],
    "erros": ["Baixar o calcanhar.", "Dobrar o tronco para a frente."]
  },
  "heel seven": {
    "diz": "O Seven feito no calcanhar.",
    "antes": "Seven",
    "como": ["Tem o Seven a sair limpo.", "Aguenta-te num calcanhar em linha reta.", "Junta uma meia volta de cada vez.", "Entra nos cones quando ligares três seguidas."],
    "erros": ["Deitar o corpo para trás.", "Esticar o joelho de apoio."]
  },
  "toe seven": {
    "diz": "O Seven feito na ponta.",
    "antes": "Seven",
    "como": ["Tem o Seven e o Toe Wheeling seguros.", "Treina a meia volta na ponta, sem cones.", "Liga as voltas ao mesmo ritmo.", "Começa com poucos cones."],
    "erros": ["Baixar o calcanhar para recuperar o equilíbrio.", "Rodar sem olhar para onde vais."]
  },
  "back toe seven": {
    "diz": "O Toe Seven feito de costas.",
    "antes": "Toe Seven",
    "como": ["Tem o Toe Seven seguro.", "Entra de costas, na ponta, sem cones.", "Faz uma meia volta e para. Repete.", "Liga as voltas quando saírem todas iguais."],
    "erros": ["Olhar para os pés.", "Entrar depressa de mais."]
  },
  "day night": {
    "diz": "Num só pé, a passar de frente para costas ao longo da linha.",
    "antes": "Toe Wheeling",
    "como": ["Tem o One Foot de frente e de costas.", "Treina a passagem de frente para costas num só pé.", "Faz três cones de frente e continua de costas.", "Mantém a mesma velocidade dos dois lados."],
    "erros": ["Travar na mudança.", "Pousar o outro pé ao rodar."]
  },
  "toe machine": {
    "diz": "Giros seguidos na ponta, sem pausa entre os cones.",
    "antes": "Toe Seven",
    "como": ["Tem o Toe Seven para os dois sentidos.", "Liga dois giros sem parar, sem cones.", "Junta mais um giro de cada vez.", "Entra nos cones com o ritmo já certo."],
    "erros": ["Parar entre os giros.", "Subir e descer da ponta."]
  },
  "toe footgun": {
    "diz": "O Footgun feito na ponta: sentado num pé, com a outra perna esticada.",
    "antes": "Footgun",
    "como": ["Tem o Footgun seguro.", "Treina subir à ponta em baixo, com apoio.", "Desliza em linha reta com a outra perna esticada.", "Só depois junta as curvas."],
    "erros": ["Deixar cair o peso para trás.", "Baixar a perna esticada."]
  },
  "eagle cross": {
    "diz": "O Eagle com os pés a cruzar entre os cones.",
    "antes": "Eagle",
    "como": ["Tem o Eagle a deslizar sem esforço.", "Sem cones, aproxima e afasta os pés na posição de Eagle.", "Cruza os caminhos dos pés, sem os deixar tocar.", "Começa nos cones de 120 cm."],
    "erros": ["Forçar os joelhos.", "Perder a posição dos calcanhares."]
  },
  "z eagle": {
    "diz": "Variante avançada do Eagle. Pede ancas soltas e bom aquecimento.",
    "antes": "Eagle",
    "como": ["Aquece bem as ancas.", "Repete o Eagle até estar confortável.", "Procura a posição parado, com apoio.", "Desliza poucos metros. Se doer, para."],
    "erros": ["Saltar o aquecimento.", "Forçar os joelhos em vez das ancas."]
  }
};
const LISTA_BASE = [["Fish", "Snake", "Cross", "Back Fish", "Back Snake", "Back Cross", "Nelson", "Back Nelson", "One Foot", "X", "Chap Chap", "Crazy", "Sun", "Mabrouk", "Mexican", "Crazy sun", "Crab", "X Jump", "Crazy leg", "Italian", "Volt", "One Foot Backward", "8", "Back 8", "Small Car"], ["Fan volt", "Heel Toe", "Eagle", "Eagle Cross", "Total Cross", "Toe Toe Spinning", "J turn", "Brush"], ["Footgun", "Z Eagle", "Wiper", "Toe Wheeling", "Shift Flat", "Cobra", "Christie", "Toe Footgun", "Day Night", "Seven", "Toe Seven", "Toe Shift", "Butterfly", "Back Toe Seven", "Toe Christie"]];
const OFICIAL = {
  "Fish": "E1",
  "Snake": "E1",
  "Cross": "E1",
  "Back Fish": "E1",
  "Back Snake": "E1",
  "Back Cross": "E1",
  "Nelson": "E2",
  "Back Nelson": "E2",
  "One Foot": "E3",
  "X": "E3",
  "Chap Chap": "E3",
  "Crazy": "E4",
  "Double Crazy": "E4",
  "Sun": "E4",
  "Mabrouk": "E4",
  "Stroll": "E5",
  "Back Stroll": "E5",
  "Mexican": "E6",
  "Crazy sun": "E6",
  "Crab Cross": "E7",
  "X Jump": "E8",
  "Crazy leg": "E8",
  "Italian": "E9",
  "Volt": "E9",
  "One Foot Backward": "E9",
  "Back 8": "E9",
  "8": "E10",
  "Small Car": "E10",
  "Fan volt": "D4",
  "Eagle": "D7",
  "Eagle cross": "D7",
  "Total Cross": "D7",
  "J turn": "D9",
  "Brush": "D9",
  "Footgun": "C2",
  "Z Eagle": "C2",
  "Wiper": "C4",
  "Toe Wheeling": "C5",
  "Shift Flat": "C6",
  "Cobra": "C9",
  "Christie": "C10",
  "Toe Footgun": "B10",
  "Day Night": "B10",
  "Toe Seven": "A2",
  "Toe Shift": "A2",
  "Butterfly": "A4",
  "Back Toe Seven": "A4",
  "Toe Christie": "A9"
};