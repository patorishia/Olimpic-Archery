function txt(t,x,y,s,c=255,a=CENTER){ noStroke(); fill(c); textAlign(a,CENTER); textStyle(BOLD); textSize(min(s,width*s/520)); text(t,x,y); }
function painel(x,y,w,h){ noStroke(); fill(9,24,44,215); rect(x,y,w,h,14); }

function hud(){
  painel(12,12,width-24,66);
  txt(`${total} pts`,28,34,24,'#ffd23f',LEFT);
  txt(`${DISTANCIAS[ronda]} m, flecha ${min(flecha+1,3)} de 3`,28,60,14,255,LEFT);
  const forca=abs(vento)*10;
  txt(`Vento ${forca.toFixed(1)} ${vento>0?'→':'←'}`,width-28,34,18,255,RIGHT);
  txt(hist.slice(-3).join('   '),width-28,60,14,255,RIGHT);
  const w=min(320,width-60), x=(width-w)/2, y=height-34;
  painel(x-10,y-12,w+20,34); fill(255,50); rect(x,y,w,10,5);
  fill('#4be38a'); rect(x+w*ZONA.min,y-4,w*(ZONA.max-ZONA.min),18,4);
  fill(carga>ZONA.max?'#e8384f':'#ffd23f'); rect(x,y,w*carga,10,5);
  txt(microfone.ativo&&millis()<surdoAte?'Espera…':microfone.ativo?(microfone.aCalibrar?'A ouvir o ambiente… silêncio':'Mantém “aaah” até ao verde e cala-te (o rato só aponta)'):'Segura o clique até ao verde e larga  (M: usar voz)',width/2,y-28,14);
}
function botao(t,y){ fill('#ffd23f'); noStroke(); rect(width/2-130,y-26,260,52,26); txt(t,width/2,y,17,'#0d2b4e'); }
