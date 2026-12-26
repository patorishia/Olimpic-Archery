class Flecha {
  constructor(x, y) { this.x = x; this.y = y; this.t = 0; }

  // Anima o voo; devolve true quando chega ao alvo
  atualizar() {
    this.t = min(1, this.t + deltaTime / 550);
    return this.t === 1;
  }

  desenhar() {
    const x = lerp(width / 2, this.x, this.t);
    const y = lerp(height * 0.8, this.y, this.t) - sin(this.t * PI) * 60;
    stroke('#fff'); strokeWeight(lerp(8, 2, this.t));
    line(x, y, x, y + lerp(70, 10, this.t));
  }

  static cravada(x,y,l){ // flecha cravada, vista por trás
  stroke(30); strokeWeight(3); line(x,y,x+l*.25,y+l*.35); noStroke();
  fill('#ff4d9d'); triangle(x+l*.25,y+l*.35,x+l*.5,y+l*.4,x+l*.32,y+l*.6); fill('#111'); circle(x,y,4);
}
}
