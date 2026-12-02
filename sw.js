var st={nome:"Ana",fase:"",foco:"",xp:0,carta:"",dia:1,feitos:[],fj:1,qIdx:0};

function setTxt(id, txt) { var el = document.getElementById(id); if (el) el.innerText = txt; }
function setHtml(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

function verAba(n,b){
  var p=document.querySelectorAll(".aba-painel");
  for(var i=0;i<p.length;i++)p[i].style.display="none";
  var t=document.querySelectorAll(".tab-btn");
  for(var j=0;j<t.length;j++)t[j].classList.remove("ativa");
  var alvo = document.getElementById("aba-"+n);
  if (alvo) alvo.style.display="block";
  if (b) b.classList.add("ativa");
}

function addXP(pts){
  st.xp+=pts;
  var nv=Math.floor(st.xp/100)+1,pr=st.xp%100;
  setTxt("txt-nivel", "⭐ Nível "+nv);
  setTxt("txt-xp", st.xp+" XP ("+pr+"/100)");
  var barra = document.getElementById("barra-xp");
  if (barra) barra.style.width=pr+"%";
  if(nv>=2){
    var c=document.getElementById("box-carta");
    if(c){ c.style.display="block"; c.innerHTML="<b>📜 Carta:</b> "+st.carta; }
  }
  if(nv>=3){
    var p5=document.getElementById("p5");
    if(p5){ p5.innerText="5. Mestra ✨"; p5.classList.add("ativo"); }
  }
}

var DIAS=[
  {t:"Dia 1: Despertar Metabólico",ex:["1. Respiração Costal (3 min)","2. Ponte sobre Ombros (6 min)","3. Marcha Elevada (6 min)"],ouro:"💧 Beba 500 ml de água ao acordar!"},
  {t:"Dia 2: Cintura & Queima Suave",ex:["1. Rotação de Tronco (4 min)","2. Prancha na Parede (5 min)","3. Agachamento + Braços (6 min)"],ouro:"🥚 Inclua proteína no café!"},
  {t:"Dia 3: Assoalho Pélvico",ex:["1. Gato e Vaca (4 min)","2. Perdigueiro Lento (6 min)","3. Ponte Borboleta (5 min)"],ouro:"🍵 Evite cafeína após 15h!"},
  {t:"Dia 4: Força de Pernas",ex:["1. Panturrilha (4 min)","2. Afundo com Apoio (6 min)","3. Chute Lateral (5 min)"],ouro:"🥗 Comece o almoço pela salada!"},
  {t:"Dia 5: Mobilidade & Energia",ex:["1. Círculos de Ombros (4 min)","2. Serra Sentada (5 min)","3. Passo Lateral Cardio (6 min)"],ouro:"☀️ 10 min de sol pela manhã!"},
  {t:"Dia 6: Core & Equilíbrio",ex:["1. Equilíbrio em Um Pé (4 min)","2. Abdominal Pilates (6 min)","3. Agachamento + Pulso (5 min)"],ouro:"🍽️ Jante 2h30 antes de dormir!"},
  {t:"Dia 7: Restauração Total",ex:["1. Posição da Criança (5 min)","2. Alongamento Pernas (5 min)","3. Relaxamento Guiado (5 min)"],ouro:"👑 Semana concluída!"}
];

function loadDia(d){
  st.dia=d;
  var b=document.getElementById("barra-dias");
  if(!b) return;
  b.innerHTML="";
  for(var i=1;i<=7;i++){
    (function(num){
      var btn=document.createElement("button"),ok=st.feitos.indexOf(num)!==-1;
      btn.className="dia-btn"+(num===st.dia?" sel":"")+(ok?" ok":"");
      btn.innerText=ok?"✅"+num:"D"+num;
      btn.onclick=function(){loadDia(num);};
      b.appendChild(btn);
    })(i);
  }
  var p=DIAS[d-1];
  setTxt("dia-titulo", p.t);
  var l=document.getElementById("lista-ex-dia");
  if(l){
    l.innerHTML="";
    for(var j=0;j<p.ex.length;j++)l.innerHTML+="<div class='ex-item'>"+p.ex[j]+"</div>";
  }
  var ok=st.feitos.indexOf(d)!==-1,bt=document.getElementById("btn-dia"),ou=document.getElementById("dica-ouro");
  if(bt){ bt.disabled=ok; bt.innerText=ok?"🎉 Concluído (+80 XP)":"✅ Concluir Dia "+d+" (+80 XP)"; }
  if(ou){ ou.style.display=ok?"block":"none"; ou.innerText=p.ouro; }
}

function concluirVip(){
  if(st.feitos.indexOf(st.dia)===-1){st.feitos.push(st.dia);addXP(80);loadDia(st.dia);}
}

var FASES_J=[
  {d:"Fase 1 (Sono): 22h30 e sem sono. O que abre a porta?",ops:[{t:"📱 Mexer no celular na cama",ok:false,m:"A luz azul atrapalha!"},{t:"🌙 Desligar telas e respirar fundo",ok:true,m:"Porta 1 aberta!"}]},
  {d:"Fase 2 (Metabolismo): Como ativar o corpo após os 40?",ops:[{t:"🥗 Proteínas + Pilates/força",ok:true,m:"Isso! Última fase liberada!"},{t:"🥤 Pular refeições o dia todo",ok:false,m:"Isso trava o metabolismo!"}]},
  {d:"Fase 3 (Mente): Bateu ansiedade no dia. Como agir?",ops:[{t:"🍫 Descontar no doce",ok:false,m:"Respire e escolha o caminho gentil!"},{t:"🌸 Pausa de 5 min e água",ok:true,m:"🏆 VITÓRIA! +100 XP!"}]}
];

function loadFJ(){
  var box=document.getElementById("fj-botoes");
  var des=document.getElementById("fj-desafio");
  if(!des) return;
  if(!box){ box=document.createElement("div"); box.id="fj-botoes"; des.after(box); }
  box.innerHTML="";
  setTxt("fj-msg", "");
  if(st.fj>3){ des.innerText="🏆 Você venceu as 3 Fases!"; return; }
  var f=FASES_J[st.fj-1];
  des.innerText=f.d;
  for(var i=0;i<f.ops.length;i++){
    (function(o){
      var b=document.createElement("button"); b.className="alt-btn"; b.innerText=o.t;
      b.onclick=function(){
        setTxt("fj-msg", o.m);
        if(o.ok){ if(st.fj===3)addXP(100); setTimeout(function(){st.fj++;loadFJ();},1200); }
      };
      box.appendChild(b);
    })(f.ops[i]);
  }
}

var QZ=[
  {q:"Qual hormônio fragmenta o sono na perimenopausa?",a:["A) Progesterona","B) Insulina","C) Adrenalina"],c:0,e:"Progesterona tem efeito calmante natural."},
  {q:"Por que o Pilates ajuda no peso após os 40?",a:["A) Substitui água","B) Preserva massa muscular","C) Impede o sono"],c:1,e:"Músculos ativos queimam mais energia."},
  {q:"O que regula o relógio biológico pela manhã?",a:["A) 5 cafés","B) Quarto escuro","C) 10 min de luz solar"],c:2,e:"A luz solar regula serotonina e melatonina."}
];

function loadQZ(){
  var item=QZ[st.qIdx];
  var qEl=document.getElementById("quiz-q");
  if(!qEl) return;
  qEl.innerText=item.q;
  setTxt("quiz-fb", "");
  var d=document.getElementById("quiz-alts");
  if(!d){ d=document.createElement("div"); d.id="quiz-alts"; qEl.after(d); }
  d.innerHTML="";
  for(var i=0;i<item.a.length;i++){
    (function(idx){
      var b=document.createElement("button"); b.className="alt-btn"; b.innerText=item.a[idx];
      b.onclick=function(){
        var fb=document.getElementById("quiz-fb");
        if(fb){
          if(idx===item.c){ fb.style.color="#1e8449"; fb.innerText="🎉 +30 XP! "+item.e; addXP(30); }
          else{ fb.style.color="#922b21"; fb.innerText="💡 Quase! "+item.e; }
        }
      };
      d.appendChild(b);
    })(i);
  }
}

function proxQuiz(){ st.qIdx=(st.qIdx+1)%QZ.length; loadQZ(); }

function respirar(){
  var c=document.getElementById("circ-resp"),btn=document.getElementById("btn-resp"),n=0;
  if(!c || !btn) return;
  btn.disabled=true;
  function step(){
    if(n>=3){ c.style.transform="scale(1)"; c.innerText="Zen! ✨"; btn.disabled=false; addXP(40); return; }
    n++; c.innerText="Inspire..."; c.style.transform="scale(1.3)";
    setTimeout(function(){ c.innerText="Solte..."; c.style.transform="scale(0.9)"; setTimeout(step,3000); },3000);
  }
  step();
}

function dicaEstilo(tipo,ch){
  var textos={
    look:{trabalho:"Calça de alfaiataria + blusa fluida respirável + blazer leve.",casual:"Vestido midi em algodão ou pantacourt com tênis branco.",festa:"Vestido envelope ou macacão reto em cores que iluminam.",casa:"Conjunto coordenado de malha macia para conforto e autoestima."},
    make:{dia:"BB Cream hidratante + blush cremoso + máscara de cílios.",madura:"Hidratação prévia + base fluida luminosa (sem pós pesados).",noite:"Esfumado marrom quente + batom cremoso rosado."},
    nutri:{cafe:"Ovos mexidos + pão integral + fruta com fibras.",almoco:"50% salada/legumes + 25% proteína + 25% carboidrato integral.",lanche:"Iogurte natural com aveia e canela ou castanhas.",jantar:"Sopa de legumes com frango ou omelete leve 2h30 antes de dormir."}
  };
  setTxt("res-"+tipo, textos[tipo][ch]);
  addXP(10);
}

function ativarApp(){
  var nomeEl=document.getElementById("nome"), idadeEl=document.getElementById("idade"), cicloEl=document.getElementById("ciclo");
  var insEl=document.getElementById("insonia"), humEl=document.getElementById("humor"), pesEl=document.getElementById("peso");
  var nome=nomeEl?nomeEl.value||"Ana":"Ana", idade=idadeEl?+idadeEl.value:40, ciclo=cicloEl?cicloEl.value:"irregular";
  var ins=insEl?+insEl.value:3, hum=humEl?+humEl.value:2, pes=pesEl?+pesEl.value:3;

  var fase="Fase 1: Despertar (Ciclo Fértil)",pid="p1",carta="Constância no sono constrói vitalidade.",mEx={t:"Registrar energia do dia",x:50};
  if(idade>=60){fase="Fase 4: Sabedoria (Maturidade)";pid="p4";carta="Força e vínculos mantêm autonomia.";mEx={t:"Alongamento 10 min + conversar",x:60};}
  else if(ciclo==="ausente"||idade>=52){fase="Fase 3: Renascimento (Menopausa)";pid="p3";carta="Força protege ossos e coração.";mEx={t:"Caminhada ao sol 15 min",x:60};}
  else if(ciclo==="irregular"||(idade>=38&&(ins>=2||hum>=2||pes>=2))){fase="Fase 2: Travessia (Perimenopausa)";pid="p2";carta="Proteínas e sono sem telas protegem seu corpo.";mEx={t:"Proteína no café e jantar",x:50};}

  var ps=document.querySelectorAll(".passo");
  for(var i=0;i<ps.length;i++)ps[i].classList.remove("ativo");
  var passoAt=document.getElementById(pid);
  if(passoAt) passoAt.classList.add("ativo");

  var foco="Higiene do Sono",dica="Horários fixos para dormir e menos telas à noite.";
  if(pes>=ins&&pes>=hum){foco="Metabolismo e Peso";dica="Priorize proteínas, água e exercícios de força.";}
  else if(hum>ins&&hum>pes){foco="Equilíbrio Emocional";dica="Pausas de respiração e sol pela manhã.";}

  st.nome=nome; st.fase=fase; st.foco=foco; st.xp=0; st.carta=carta;
  setTxt("saudacao", "Olá, "+nome+"! Eu sou a Anninha 🌸");
  setTxt("subtitulo", "Com você na "+fase);
  setTxt("txt-fase", fase);
  setHtml("txt-dica", "<b>💡 Dica ("+foco+"):</b> "+dica);

  var ms=[];
  if(ins>=2)ms.push({t:"Desligar telas 30 min antes de deitar",x:50});
  if(pes>=2)ms.push({t:"Caminhada ou alongamento (20 min)",x:60});
  if(hum>=2)ms.push({t:"Respiração profunda (5 min)",x:40});
  ms.push(mEx);

  var box=document.getElementById("lista-missoes");
  if(box){
    box.innerHTML="";
    for(var k=0;k<ms.length;k++){
      (function(m){
        var b=document.createElement("button"); b.className="m-btn"; b.innerText="⬜ "+m.t+" (+"+m.x+" XP)";
