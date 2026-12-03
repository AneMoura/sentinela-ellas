var FRASES = [
  "✨ 'Cuidar de você não é luxo, é o alicerce da sua força em todas as fases.'",
  "🌸 'Pequenos passos todos os dias transformam seu corpo, seu sono e sua energia.'",
  "👑 'Você merece atravessar cada ciclo da vida com leveza, saúde e autoestima.'"
];
if (document.getElementById("frase-capa")) {
  document.getElementById("frase-capa").innerText = FRASES[Math.floor(Math.random() * FRASES.length)];
}

var st = { nome: "Ana", fase: "Fase 2: Travessia (Perimenopausa)", foco: "Metabolismo e Peso", xp: 0, carta: "Priorize proteínas, sono sem telas e exercícios de força.", dia: 1, feitos: [], fj: 1, qIdx: 0, vip: false, imc: "", objetivo: "emagrecer" };

try {
  if (localStorage.getItem("sentinela_st") && document.getElementById("btn-continuar")) {
    document.getElementById("btn-continuar").style.display = "block";
  }
} catch (e) {}

function salvar() {
  try { localStorage.setItem("sentinela_st", JSON.stringify(st)); } catch (e) {}
}

function celebrar(titulo, texto) {
  var pop = document.getElementById("pop-parabens");
  if (!pop) {
    pop = document.createElement("div");
    pop.id = "pop-parabens";
    pop.style.cssText = "position:fixed; top:16px; left:50%; transform:translateX(-50%); width:90%; max-width:390px; background:linear-gradient(135deg,#8e44ad,#c0392b); color:#fff; padding:14px; border-radius:16px; box-shadow:0 10px 25px rgba(0,0,0,0.3); z-index:9999; text-align:center; font-size:13px; border:2px solid #f1c40f;";
    document.body.appendChild(pop);
  }
  pop.innerHTML = "<div style='font-size:24px; margin-bottom:4px;'>🎉🏆🌸</div><b style='font-size:15px;'>" + titulo + "</b><p style='margin:6px 0 10px;'>" + texto + "</p><button onclick=\"document.getElementById('pop-parabens').style.display='none'\" style='background:#fff; color:#8e44ad; border:none; border-radius:8px; padding:6px 14px; font-weight:bold; cursor:pointer;'>Continuar Brilhando ✨</button>";
  pop.style.display = "block";
}

function retomarProgresso() {
  try {
    var salvo = JSON.parse(localStorage.getItem("sentinela_st"));
    if (!salvo) return;
    st = salvo;
  } catch (e) { return; }
  document.getElementById("tela-capa").style.display = "none";
  document.getElementById("app-interno").style.display = "block";
  document.getElementById("tela-triagem").style.display = "none";
  document.getElementById("tela-jogo").style.display = "block";
  document.getElementById("saudacao").innerText = "Bem-vinda de volta, " + st.nome + "! 🌸";
  document.getElementById("subtitulo").innerText = st.fase;
  document.getElementById("txt-fase").innerText = st.fase;
  if (st.vip) {
    document.getElementById("vip-cadeado").style.display = "none";
    document.getElementById("vip-conteudo").style.display = "block";
  }
  loadDia(st.dia); loadFJ(); loadQZ(); addXP(0); iniciarChatAnninha();
}

function verAba(n, b) {
  var p = document.querySelectorAll(".aba-painel");
  for (var i = 0; i < p.length; i++) p[i].style.display = "none";
  var t = document.querySelectorAll(".tab-btn");
  for (var j = 0; j < t.length; j++) t[j].classList.remove("ativa");
  document.getElementById("aba-" + n).style.display = "block";
  b.classList.add("ativa");
  if (n === "chat" && document.getElementById("chat-box").innerHTML === "") iniciarChatAnninha();
}

function addXP(pts) {
  var nvAntes = Math.floor(st.xp / 100) + 1;
  st.xp += pts;
  var nv = Math.floor(st.xp / 100) + 1, pr = st.xp % 100;
  document.getElementById("txt-nivel").innerText = "⭐ Nível " + nv;
  document.getElementById("txt-xp").innerText = st.xp + " XP (" + pr + "/100)";
  document.getElementById("barra-xp").style.width = pr + "%";

  if (nv >= 2) {
    var c = document.getElementById("box-carta");
    if (c) { c.style.display = "block"; c.innerHTML = "<b>📜 Carta Desbloqueada:</b> " + st.carta; }
    var p4 = document.getElementById("p4");
    if (p4) p4.classList.add("ativo");
  }
  if (nv >= 3) {
    var p5 = document.getElementById("p5");
    if (p5) { p5.innerText = "5. Mestra ✨"; p5.classList.add("ativo"); }
  }
  if (pts > 0 && nv > nvAntes) {
    celebrar("Parabéns, " + st.nome + "! Você alcançou o Nível " + nv + "!", "Sua constância desbloqueou uma nova etapa na Trilha Sentinela Ellas!");
  }
  salvar();
}

function liberarVip() {
  var s = document.getElementById("senha-vip").value.trim().toUpperCase();
  if (s === "ELLASVIP") {
    st.vip = true; salvar();
    document.getElementById("vip-cadeado").style.display = "none";
    document.getElementById("vip-conteudo").style.display = "block";
    celebrar("Acesso VIP Desbloqueado! 👑", "Agora você tem acesso à Avaliação Corporal (IMC) e às 7 Aulas Guiadas de Pilates!");
    addXP(50);
  } else {
    alert("Chave inválida! Para testar agora, digite: ELLASVIP");
  }
}

function calcularPlanoVip() {
  var peso = +document.getElementById("vip-peso").value;
  var alt = +document.getElementById("vip-altura").value / 100;
  var obj = document.getElementById("vip-objetivo").value;
  if (!peso || !alt) return;
  var imc = (peso / (alt * alt)).toFixed(1);
  var cat = imc < 18.5 ? "Abaixo do peso" : (imc < 25 ? "Peso saudável" : (imc < 30 ? "Sobrepeso" : "Obesidade"));
  var agua = Math.round(peso * 35);
  st.imc = imc + " (" + cat + ")"; st.objetivo = obj; salvar();

  var planos = {
    emagrecer: "🔥 <b>Foco Emagrecimento:</b> Faça os 15 min de Pilates + caminhada rápida 3x/sem, priorize proteína no café/almoço e evite açúcar após as 18h.",
    definir: "💪 <b>Foco Definição:</b> Execute os movimentos de Pilates devagar (segurando 3s na contração) e inclua 20g de proteína após o treino.",
    energia: "🌸 <b>Foco Energia & Calma:</b> Foque na respiração costal profunda durante cada exercício e tome 10 min de sol pela manhã."
  };

  var box = document.getElementById("res-imc");
  box.style.display = "block";
  box.innerHTML = "<b>📊 Seu IMC:</b> " + st.imc + "<br><b>💧 Meta de Água:</b> " + agua + " ml/dia<br><br>" + planos[obj];
  addXP(30);
  iniciarChatAnninha();
}

var DIAS = [
  { t: "Dia 1: Despertar Metabólico (15 min)", ex: [
    { n: "1. Respiração Costal + Powerhouse (3 min)", c: "Deitada com joelhos dobrados, inspire abrindo as costelas e solte o ar puxando o umbigo para dentro (10 repetições)." },
    { n: "2. Ponte sobre os Ombros (6 min)", c: "Inspire parada; solte o ar subindo o quadril vértebra por vértebra até alinhar joelhos e ombros. Segure 2s e desça devagar (3x10)." },
    { n: "3. Marcha Elevada com Braços (6 min)", c: "Em pé, eleve um joelho de cada vez enquanto estende os braços acima da cabeça, mantendo abdômen firme (3 séries de 1 min)." }
  ], ouro: "💧 Beba 500 ml de água ao acordar!" },
  { t: "Dia 2: Cintura & Queima Suave (15 min)", ex: [
    { n: "1. Rotação de Tronco Sentada (4 min)", c: "Sentada com coluna reta, braços abertos, solte o ar girando o tronco para um lado sem mover o quadril (10x cada lado)." },
    { n: "2. Prancha Inclinada na Parede/Sofá (5 min)", c: "Apoie as mãos na parede ou encosto firme, alinhe o corpo e segure o abdômen contraído por 20 a 30 segundos (4 séries)." },
    { n: "3. Agachamento Pilates + Braços (6 min)", c: "Pés na largura do quadril, agache empurrando o quadril para trás enquanto eleva os braços à frente (3x12)." }
  ], ouro: "🥚 Inclua proteína no café da manhã!" },
  { t: "Dia 3: Assoalho Pélvico & Coluna (15 min)", ex: [
    { n: "1. Gato e Vaca na Coluna (4 min)", c: "Em 4 apoios, inspire olhando à frente e arqueando levemente a coluna; solte o ar arredondando as costas (12 repetições)." },
    { n: "2. Perdigueiro Lento (6 min)", c: "Em 4 apoios, estenda braço direito e perna esquerda ao mesmo tempo sem girar o quadril. Alterne os lados (3x8 cada)." },
    { n: "3. Ponte Borboleta (5 min)", c: "Deitada, una as solas dos pés deixando os joelhos abertos e eleve o quadril contraindo glúteos (3x12)." }
  ], ouro: "🍵 Evite cafeína após as 15h!" },
  { t: "Dia 4: Força de Pernas & Metabolismo (15 min)", ex: [
    { n: "1. Elevação de Panturrilha (4 min)", c: "Apoiando as pontas dos dedos na parede, suba na ponta dos pés devagar e desça sem encostar o calcanhar no chão (3x15)." },
    { n: "2. Afundo com Apoio (6 min)", c: "Uma perna à frente e outra atrás, desça flexionando os dois joelhos a 90 graus mantendo o tronco reto (3x10 cada perna)." },
    { n: "3. Chute Lateral Pilates (5 min)", c: "Deitada de lado com pernas estendidas, eleve a perna de cima até a altura do quadril e desça controlando (3x12 cada lado)." }
  ], ouro: "🥗 Comece o almoço pela salada!" },
  { t: "Dia 5: Mobilidade & Postura (15 min)", ex: [
    { n: "1. Círculos de Ombros & Pescoço (4 min)", c: "Gire os ombros para trás amplamente enquanto solta o ar, abrindo o peito e aliviando tensão cervical (15 repetições)." },
    { n: "2. Serra Sentada (5 min)", c: "Sentada com pernas afastadas, gire o tronco e leve a mão direita em direção ao pé esquerdo, soltando todo o ar (8x cada lado)." },
    { n: "3. Passo Lateral Cardio Suave (6 min)", c: "Dê 2 passos rápidos para a direita e 2 para a esquerda flexionando levemente os joelhos (3 séries de 1 min)." }
  ], ouro: "☀️ Tome 10 min de sol pela manhã!" },
  { t: "Dia 6: Core Profundo & Equilíbrio (15 min)", ex: [
    { n: "1. Equilíbrio em Um Pé (4 min)", c: "Tire um pé do chão, fixe o olhar em um ponto à frente e contraia o abdômen por 20s cada lado (3 séries)." },
    { n: "2. Hundred Adaptado / Abdominal Pilates (6 min)", c: "Deitada com joelhos a 90 graus, eleve cabeça e ombros olhando para o umbigo e bombeie os braços ao lado do corpo (5 séries de 10)." },
    { n: "3. Agachamento com Pulso (5 min)", c: "Agache e faça 3 pequenos pulsos lá embaixo antes de subir contraindo glúteos (3x10)." }
  ], ouro: "🍽️ Jante 2h30 antes de dormir!" },
  { t: "Dia 7: Restauração Total (15 min)", ex: [
    { n: "1. Posição da Criança (5 min)", c: "Ajoelhada, sente sobre os calcanhares e estenda os braços à frente apoiando a testa no chão, respirando fundo." },

