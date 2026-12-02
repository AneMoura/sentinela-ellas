document.addEventListener("DOMContentLoaded", function() {
  let st = { nome: "Ana", fase: "", foco: "", xp: 0, carta: "", dia: 1, feitos: [], fj: 1, qIdx: 0 };

  document.getElementById("btn-comecar").onclick = function() {
    document.getElementById("tela-capa").style.display = "none";
    document.getElementById("app-interno").style.display = "block";
  };

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.onclick = function() {
      document.querySelectorAll(".aba-painel").forEach(p => p.style.display = "none");
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("ativa"));
      document.getElementById("aba-" + btn.dataset.aba).style.display = "block";
      btn.classList.add("ativa");
    };
  });

  function addXP(pts) {
    st.xp += pts;
    let nv = Math.floor(st.xp / 100) + 1;
    let pr = st.xp % 100;
    document.getElementById("txt-nivel").innerText = "⭐ Nível " + nv;
    document.getElementById("txt-xp").innerText = st.xp + " XP (" + pr + "/100)";
    document.getElementById("barra-xp").style.width = pr + "%";
    if (nv >= 2) {
      let c = document.getElementById("box-carta");
      c.style.display = "block";
      c.innerHTML = "<b>📜 Carta de Sabedoria:</b> " + st.carta;
    }
    if (nv >= 3) {
      let p5 = document.getElementById("p5");
      p5.innerText = "5. Mestra ✨"; p5.classList.add("ativo");
    }
  }

  const DIAS = [
    { t: "Dia 1: Despertar Metabólico", ex: ["1. Respiração Costal + Abdômen (3 min)", "2. Ponte sobre os Ombros (6 min)", "3. Marcha Elevada com Braços (6 min)"], ouro: "💧 Beba 500 ml de água ao acordar!" },
    { t: "Dia 2: Cintura & Queima Suave", ex: ["1. Rotação de Tronco (4 min)", "2. Prancha na Parede/Sofá (5 min)", "3. Agachamento + Braços (6 min)"], ouro: "🥚 Inclua proteína no café da manhã!" },
    { t: "Dia 3: Assoalho Pélvico & Calma", ex: ["1. Gato e Vaca na Coluna (4 min)", "2. Perdigueiro Lento (6 min)", "3. Ponte Borboleta (5 min)"], ouro: "🍵 Evite cafeína após as 15h!" },
    { t: "Dia 4: Força de Pernas", ex: ["1. Elevação de Panturrilha (4 min)", "2. Afundo com Apoio (6 min)", "3. Chute Lateral em Pé (5 min)"], ouro: "🥗 Comece o almoço pela salada!" },
    { t: "Dia 5: Mobilidade & Energia", ex: ["1. Círculos de Ombros (4 min)", "2. Serra Sentada (5 min)", "3. Passo Lateral Cardio (6 min)"], ouro: "☀️ Tome 10 min de sol pela manhã!" },
    { t: "Dia 6: Core & Equilíbrio", ex: ["1. Equilíbrio em Um Pé (4 min)", "2. Abdominal Pilates Suave (6 min)", "3. Agachamento com Pulso (5 min)"], ouro: "🍽️ Jante 2h30 antes de dormir!" },
    { t: "Dia 7: Restauração Total", ex: ["1. Posição da Criança (5 min)", "2. Alongamento de Pernas (5 min)", "3. Relaxamento Guiado (5 min)"], ouro: "👑 Semana concluída! Constância gentil!" }
  ];

  function renderDias() {
    let b = document.getElementById("barra-dias"); b.innerHTML = "";
    for (let d = 1; d <= 7; d++) {
      let btn = document.createElement("button");
      let ok = st.feitos.includes(d);
      btn.className = "dia-btn" + (d === st.dia ? " sel" : "") + (ok ? " ok" : "");
      btn.innerText = ok ? "✅" + d : "D" + d;
      btn.onclick = () => loadDia(d);
      b.appendChild(btn);
    }
  }

  function loadDia(d) {
    st.dia = d; renderDias();
    let p = DIAS[d - 1];
    document.getElementById("dia-titulo").innerText = p.t;
    let l = document.getElementById("lista-ex-dia"); l.innerHTML = "";
    p.ex.forEach(x => l.innerHTML += "<div class='ex-item'>" + x + "</div>");
    let ok = st.feitos.includes(d);
    let bt = document.getElementById("btn-dia");
    let ou = document.getElementById("dica-ouro");
    bt.disabled = ok;
    bt.innerText = ok ? "🎉 Dia Concluído (+80 XP)" : "✅ Concluir Dia " + d + " (+80 XP)";
    ou.style.display = ok ? "block" : "none";
    ou.innerText = p.ouro;
  }

  document.getElementById("btn-dia").onclick = function() {
    if (!st.feitos.includes(st.dia)) { st.feitos.push(st.dia); addXP(80); loadDia(st.dia); }
  };

  const FASES_J = [
    { d: "Fase 1 (Sono): 22h30 e sem sono. O que abre a porta?", ops: [{ t: "📱 Mexer no celular na cama", ok: false, m: "A luz azul atrapalha! Tente de novo." }, { t: "🌙 Desligar telas e respirar fundo", ok: true, m: "Porta 1 aberta! Vamos para o Metabolismo!" }] },
    { d: "Fase 2 (Metabolismo): Como ativar o corpo após os 40?", ops: [{ t: "🥗 Proteínas + Pilates/força", ok: true, m: "Isso! Última fase liberada!" }, { t: "🥤 Pular refeições o dia todo", ok: false, m: "Isso trava o metabolismo! Tente a outra." }] },
    { d: "Fase 3 (Mente): Bateu ansiedade no dia. Como agir?", ops: [{ t: "🍫 Descontar no doce", ok: false, m: "Respire e escolha o caminho gentil!" }, { t: "🌸 Pausa de 5 min e água", ok: true, m: "🏆 VITÓRIA! +100 XP conquistados!" }] }
  ];

  function loadFJ() {
    let box = document.getElementById("fj-botoes");
    if (!box) {
      box = document.createElement("div");
      box.id = "fj-botoes";
      document.getElementById("fj-desafio").after(box);
    }
    box.innerHTML = "";
    document.getElementById("fj-msg").innerText = "";
    if (st.fj > 3) {
      document.getElementById("fj-desafio").innerText = "🏆 Você venceu as 3 Fases do Equilíbrio!";
      return;
    }
    let f = FASES_J[st.fj - 1];
    document.getElementById("fj-desafio").innerText = f.d;
    f.ops.forEach(o => {
      let b = document.createElement("button"); b.className = "alt-btn"; b.innerText = o.t;
      b.onclick = () => {
        document.getElementById("fj-msg").innerText = o.m;
        if (o.ok) { if (st.fj === 3) addXP(100); setTimeout(() => { st.fj++; loadFJ(); }, 1200); }
      };
      box.appendChild(b);
    });
  }

  const QZ = [
    { q: "Qual hormônio, ao oscilar na perimenopausa, fragmenta o sono?", a: ["A) Progesterona", "B) Insulina", "C) Adrenalina"], c: 0, e: "Acertou! A progesterona tem efeito calmante natural." },
    { q: "Por que o Pilates ajuda no peso após os 40 anos?", a: ["A) Substitui água", "B) Preserva massa muscular ativa", "C) Impede o sono"], c: 1, e: "Exato! Músculos ativos queimam mais energia." },
    { q: "O que ajuda a regular o relógio biológico pela manhã?", a: ["A) 5 cafés em jejum", "B) Quarto escuro até 12h", "C) 10 min de luz solar"], c: 2, e: "Perfeito! A luz solar regula serotonina e melatonina." }
  ];

  function loadQZ() {
    let item = QZ[st.qIdx];
    document.getElementById("quiz-q").innerText = item.q;
    document.getElementById("quiz-fb").innerText = "";
    let d = document.getElementById("quiz-alts");
    if (!d) {
      d = document.createElement("div");
      d.id = "quiz-alts";
      document.getElementById("quiz-q").after(d);
    }
    d.innerHTML = "";
    item.a.forEach((txt, i) => {
      let b = document.createElement("button"); b.className = "alt-btn"; b.innerText = txt;
      b.onclick = () => {
        let fb = document.getElementById("quiz-fb");
        if (i === item.c) { fb.style.color = "#1e8449"; fb.innerText = "🎉 +30 XP! " + item.e; addXP(30); }
        else { fb.style.color = "#922b21"; fb.innerText = "💡 Quase! " + item.e; }
      };
      d.appendChild(b);
    });
  }
  document.getElementById("btn-prox-quiz").onclick = () => { st.qIdx = (st.qIdx + 1) % QZ.length; loadQZ(); };

  document.getElementById("btn-resp").onclick = function() {
    let c = document.getElementById("circ-resp"), btn = this, n = 0;
    btn.disabled = true;
    function step() {
      if (n >= 3) { c.style.transform = "scale(1)"; c.innerText = "Zen! ✨"; btn.disabled = false; addXP(40); return; }
      n++; c.innerText = "Inspire..."; c.style.transform = "scale(1.3)";
      setTimeout(() => { c.innerText = "Solte..."; c.style.transform = "scale(0.9)"; setTimeout(step, 3000); }, 3000);
    }
    step();
  };

  document.querySelectorAll("[data-look]").forEach(b => b.onclick = () => {
    const m = { trabalho: "Calça de alfaiataria cintura média + blusa fluida respirável + blazer leve.", casual: "Vestido midi em algodão ou pantacourt com tênis branco confortável.", festa: "Vestido envelope ou macacão reto em cores que iluminam o rosto.", casa: "Conjunto coordenado de malha macia para conforto e autoestima." };
    document.getElementById("res-look").innerText = m[b.dataset.look]; addXP(10);
  });
  document.querySelectorAll("[data-make]").forEach(b => b.onclick = () => {
    const m = { dia: "BB Cream hidratante + blush cremoso + máscara de cílios + lip tint.", madura: "Hidratação prévia + base fluida luminosa (sem pós pesados que marcam linhas).", noite: "Esfumado marrom quente no côncavo + batom cremoso rosado." };
    document.getElementById("res-make").innerText = m[b.dataset.make]; addXP(10);
  });
  document.querySelectorAll("[data-nutri]").forEach(b => b.onclick = () => {
    const m = { cafe: "Ovos mexidos + pão integral + fruta com fibras (mamão/morangos).", almoco: "50% salada/legumes + 25% proteína magra + 25% carboidrato integral.", lanche: "Iogurte natural com aveia e canela ou castanhas com fruta.", jantar: "Sopa de legumes com frango ou omelete leve 2h30 antes de dormir." };
    document.getElementById("res-nutri").innerText = m[b.dataset.nutri]; addXP(10);
  });

  document.getElementById("btn-ativar").onclick = function() {
    let nome = document.getElementById("nome").value || "Ana";
    let idade = +document.getElementById("idade").value;
    let ciclo = document.getElementById("ciclo").value;
    let ins = +document.getElementById("insonia").value;
    let hum = +document.getElementById("humor").value;
    let pes = +document.getElementById("peso").value;

    let fase = "Fase 1: Despertar (Ciclo Fértil)", pid = "p1", carta = "Constância no sono constrói vitalidade.", mEx = { t: "Registrar energia do dia", x: 50 };
    if (idade >= 60) { fase = "Fase 4: Sabedoria (Maturidade)"; pid = "p4"; carta = "Força e vínculos mantêm sua autonomia."; mEx = { t: "Alongamento 10 min + conversar", x: 60 }; }
self.addEventListener('fetch', function(e) {});
