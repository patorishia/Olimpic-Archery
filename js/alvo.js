class Alvo {
  get centro() {
    const i = ronda || 0;
    const desvio = sin(millis() / 1000 * DIFICULDADE.velocidadeAlvo[i]) * DIFICULDADE.alvoMovel[i] * this.raio;
    return { x: width / 2 + desvio, y: height * 0.42 };
  }
  get raio() { return min(width, height) * [0.17, 0.13, 0.1][ronda || 0]; }

  pontos(x, y) {
    const d = dist(x, y, this.centro.x, this.centro.y) / this.raio;
    return d > 1 ? 0 : 10 - floor(d * 10);
  }

  desenhar(){
    const c=this.centro, r=this.raio;
    stroke('#6b4a2f'); strokeWeight(r*.09); line(c.x,c.y,c.x-r*.8,c.y+r*1.7); line(c.x,c.y,c.x+r*.8,c.y+r*1.7);
    noStroke(); fill('#d8b26e'); circle(c.x,c.y,r*2.25);
    for(let i=10;i>0;i--){ stroke(i==3||i==4?120:40); strokeWeight(.7); fill(CORES[floor((10-i)/2)]); circle(c.x,c.y,r*2*i/10); }
    for(const f of cravadas) Flecha.cravada(c.x+f.dx*r,c.y+f.dy*r,r*.45);
  }
  }
