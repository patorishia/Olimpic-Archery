const sobre=y=>abs(mouseY-y)<28&&abs(mouseX-width/2)<130;
function mouseMoved(){ if(ecra=='jogo'){ mx=mouseX; my=mouseY; } }
function mouseDragged(){ mouseMoved(); }
function mousePressed(){
  if(ranking.aberto) return;
  userStartAudio();
  if(ecra=='inicio'){ if(sobre(height*.57)) microfone.alternar(); else if(sobre(height*.68)) ranking.pedirNome(); else if(sobre(height*.79)) document.getElementById('janela-ajuda').hidden=false; }
  else { mouseMoved(); if(!microfone.ativo&&!voo&&flecha<3) puxar=true; }
}
function mouseReleased(){ if(ecra=='jogo'&&puxar){ puxar=false; disparar(); } }
function keyPressed(){
  if(ranking.aberto) return;
  if(key=='m'||key=='M') microfone.alternar();
  if(key=='s'||key=='S') mudo=!mudo;
  if(key==' '){ if(ecra=='inicio') ranking.pedirNome(); else if(!microfone.ativo&&!voo&&flecha<3) puxar=true; }
}
function keyReleased(){ if(key==' ') mouseReleased(); }
