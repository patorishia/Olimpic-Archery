let ecra='inicio', ronda, flecha, total, hist, cravadas, voo, carga=0, puxar=false, silencio=0,
  vento=0, mx, my, msg='', msgT=0,
  conf=[], sAcerto, sErro, mudo=false;
let zonaBase=.5, ruidoso=0, surdoAte=0, instavel=0, media=0, zonaAtual='', ax=0, ay=0, proximaRajada=0, som=0, pico=0, armado=false;
const ranking = new Ranking();
let efeitos;
const microfone = new Microfone(), alvo = new Alvo();

function preload(){ sAcerto=loadSound('assets/seta2.mp3'); sErro=loadSound('assets/erro.mp3'); }
function setup(){
  createCanvas(windowWidth,windowHeight); efeitos=new Efeitos(); textFont('Trebuchet MS'); mx=width/2; my=height*.42;
}
function windowResized(){
  const fx=windowWidth/width, fy=windowHeight/height;
  resizeCanvas(windowWidth,windowHeight);
  mx*=fx; ax*=fx; my*=fy; ay*=fy;
  if(voo){ voo.x*=fx; voo.y*=fy; }
}
function novoJogo(){ zonaAtual=''; reporPuxada(); ronda=0; total=0; hist=[]; novaRonda(); ecra='jogo'; }
function novaRonda(){ flecha=0; cravadas=[]; voo=null; carga=0; som=0; pico=0; armado=false; puxar=false; novoVento(); efeitos.distancia(); }
function novoVento(){ vento=random(-1,1)*DIFICULDADE.vento[ronda]; }
function reporPuxada(){ carga=0; puxar=false; som=0; pico=0; silencio=0; instavel=0; armado=false; }
function aviso(t){ msg=t; msgT=millis(); }

// A mira oscila como a respiração; puxar demasiado tempo cansa o braço
function mira(){
  const s=millis()/1000, a=alvo.raio*DIFICULDADE.oscilacao[ronda]*(1+max(0,carga-ZONA.min)*1.5)*(1+(som?instavel*VOZ.tremor:0));
  // duas ondas e ruído: o movimento não se consegue decorar
  return { x: ax + a*(sin(s*1.9)*.5 + (noise(s*1.3)-.5)*2),
           y: ay + a*(sin(s*2.7)*.35 + (noise(50+s*1.3)-.5)*1.6) };
}
function disparar(){
  puxar=false;
  if(voo||carga<.1){ carga=0; return; }
  const m=mira(), r=alvo.raio, falha=carga<ZONA.min?carga-ZONA.min:carga>ZONA.max?carga-ZONA.max:0;
  armado=false; som=0; pico=0; silencio=0;
  voo=new Flecha(m.x+vento*r*.75+random(-3,3), m.y-falha*r*4+random(-3,3));
  voo.falha=falha;
  carga=0; puxar=false;
}
function impacto(){
  const c=alvo.centro, p=alvo.pontos(voo.x,voo.y);
  cravadas.push({dx:(voo.x-c.x)/alvo.raio, dy:(voo.y-c.y)/alvo.raio});
  efeitos.acertar(p, voo.falha, voo.x, voo.y);
  total+=p; hist.push(p); flecha++; voo=null;
  const s=p?sAcerto:sErro, toca=!mudo&&s.isLoaded(); if(toca) s.play();
  // o microfone ignora o som do próprio jogo (e o eco) para não disparar sozinho
  surdoAte=millis()+(toca?s.duration()*1000:0)+600;
  if(p>=9) for(let i=0;i<p*12-60;i++) conf.push({x:c.x,y:c.y,vx:random(-7,7),vy:random(-11,2),c:random(CORES.slice(2))});
  novoVento();
  if(flecha==3) setTimeout(()=>{
    if(ronda<2){ ronda++; novaRonda(); }
    else { ecra='fim'; ranking.mostrarFim(total); }
  },1100);
}

function novaZona(){
  const chave=`${ronda}-${flecha}-${microfone.ativo}`;
  if(chave===zonaAtual) return;
  zonaAtual=chave;
  // a zona verde muda de sítio a cada flecha
  zonaBase=microfone.ativo?random(.51,.75):random(.3,.75);
}
function moverZona(){
  ZONA.min=zonaBase+sin(millis()/1000*ZONA_VERDE.velocidade[ronda])*ZONA_VERDE.deslize[ronda];
  ZONA.max=ZONA.min+(microfone.ativo?VOZ:{larguraZona:ZONA_VERDE.larguraRato}).larguraZona[ronda];
}
function controlos(){
  novaZona();
  ax=lerp(ax||mx,mx,DIFICULDADE.seguimento); ay=lerp(ay||my,my,DIFICULDADE.seguimento);
  if(millis()>proximaRajada && !voo){ novoVento(); proximaRajada=millis()+random(2500,4500); } // rajadas
  if(voo||flecha>=3) return; // a zona fica parada depois do disparo
  moverZona();
  if(microfone.ativo && !puxar) {
    const n=microfone.ler();
    if(microfone.aCalibrar) return;
    if(millis()<surdoAte){ som=0; silencio=0; pico=0; carga=0; armado=false; return; }
    const voz = n>microfone.limiar && (som===0 || n>pico*MICROFONE.queda);
    if(!armado){
      ruidoso=voz?ruidoso+deltaTime:0;
      if(ruidoso>3000){ microfone.ruido=n; ruidoso=0; aviso('A ajustar ao ruído da sala'); }
      if(voz) silencio=0; else silencio+=deltaTime; armado=silencio>200; if(!voz) microfone.adaptar(); return; }
    if(voz){
      som+=deltaTime; silencio=0; pico=max(pico*.995,n);
      carga=min(1,som/VOZ.encherMs[ronda]);
      media=som>deltaTime?lerp(media,n,.08):n;
      instavel=lerp(instavel,min(1,abs(n-media)/max(media,.001)),.08);
      // som que não pára é ruído, não é voz: cancela sem disparar
      if(som>VOZ.encherMs[ronda]+1500){ som=0; pico=0; carga=0; armado=false; microfone.ruido=n; aviso('Muito ruído: puxa outra vez'); }
    } else if(som>0){
      silencio+=deltaTime;
      if(silencio>MICROFONE.silencioMs){
        if(som>=MICROFONE.somMinimoMs) disparar(); else carga=0;
        som=0; pico=0;
      }
    } else microfone.adaptar();
  } else if(puxar) carga=min(1,carga+deltaTime/1500);
  if(keyIsDown(LEFT_ARROW)) mx-=4; if(keyIsDown(RIGHT_ARROW)) mx+=4;
  if(keyIsDown(UP_ARROW)) my-=4; if(keyIsDown(DOWN_ARROW)) my+=4;
}

function draw(){
  cenario();
  if(ecra=='inicio'){
    painel(width/2-min(230,width/2-10),height*.1,min(460,width-20),height*.8);
    txt('Olimpic Archery',width/2,height*.22,46,'#ffd23f');
    txt('A tua voz puxa a corda.',width/2,height*.32,19);
    txt('Aponta com o rato ou o dedo.\nContraria o vento. 3 distâncias, 9 flechas.',width/2,height*.45,14);
    botao(microfone.ativo?'Microfone ligado ✓':'Ligar microfone',height*.57); botao('Começar',height*.68); botao('Como jogar',height*.79);
    txt(`Recorde: ${ranking.recorde} / 90`,width/2,height*.87,13);
    return;
  }
  if(ecra=='jogo') controlos();
  push(); translate(efeitos.abanao(),0); alvo.desenhar(); pop();
  if(voo){
    const chegou=voo.atualizar(); voo.desenhar();
    if(chegou) impacto();
  }
  if(ecra=='jogo'){
    if(!voo&&flecha<3){ const m=mira(); noFill(); stroke(255); strokeWeight(2); circle(m.x,m.y,28); line(m.x-22,m.y,m.x+22,m.y); line(m.x,m.y-22,m.x,m.y+22); }
    arco(); hud(); efeitos.desenhar();
  }
  for(const p of conf){ p.x+=p.vx; p.y+=p.vy; p.vy+=.3; noStroke(); fill(p.c); rect(p.x,p.y,8,5); }
  conf=conf.filter(p=>p.y<height);
  if(millis()-msgT<1300) txt(msg,width/2,height*.17,34);
}
