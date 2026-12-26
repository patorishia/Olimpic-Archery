function cenario(){
  const g=drawingContext.createLinearGradient(0,0,0,height*.55);
  g.addColorStop(0,'#0d2b4e'); g.addColorStop(.6,'#3d7fb5'); g.addColorStop(1,'#ffd9a0');
  drawingContext.fillStyle=g; noStroke(); rect(0,0,width,height);
  fill('#24485a'); for(let x=0;x<width+80;x+=70) ellipse(x,height*.5,130,70+noise(x)*70); // árvores
  for(let i=0;i<width;i+=22){ fill(['#e8384f','#ffd23f','#2196d6','#fff'][(i/22)%4]); circle(i+9,height*.5+(i%3)*4-efeitos.salto(i),9); } // público
  fill('#3f9a52'); rect(0,height*.53,width,height);
  fill('#4cae60'); for(let i=-6;i<7;i+=2) quad(width/2+i*14,height*.53,width/2+(i+1)*14,height*.53,width/2+(i+1)*width*.13,height,width/2+i*width*.13,height);
}

function arco(){
  const x=width/2+(mx-width/2)*.25, y=height*.82, s=min(width,height)*.3, p=carga*s*.45;
  noFill(); stroke('#16202c'); strokeWeight(14);
  bezier(x-s,y+s*.1,x-s*.6,y-s*.35,x-s*.25,y,x,y); bezier(x,y,x+s*.25,y,x+s*.6,y-s*.35,x+s,y+s*.1);
  stroke(255,220); strokeWeight(2); line(x-s,y+s*.1,x,y+p); line(x,y+p,x+s,y+s*.1);
  if(!voo&&flecha<3){ stroke('#e9eef2'); strokeWeight(5); line(x,y+p,x,y-s*.5+p); noStroke(); fill('#ffd23f'); triangle(x-7,y-s*.5+p,x+7,y-s*.5+p,x,y-s*.5-16+p); }
}
