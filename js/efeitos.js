// Reações visuais: alvo a estremecer, público a festejar, mensagens e letreiros
class Efeitos {
  constructor() {
    this.impactoEm = -9999; this.letreiroEm = -9999; this.forca = 0; this.festa = 0;
    this.titulo = ''; this.pontos = 0; this.x = 0; this.y = 0;
    this.calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  distancia() { this.letreiroEm = millis(); this.impactoEm = -9999; this.festa = 0; }

  acertar(pontos, falha, x, y) {
    this.impactoEm = millis(); this.pontos = pontos; this.x = x; this.y = y;
    this.forca = this.calmo ? 0 : pontos === 10 ? 14 : pontos ? 6 : 0;
    this.festa = pontos >= 8 ? 1 : 0;
    this.titulo = pontos === 10 ? 'Na mosca!' : pontos >= 8 ? 'Excelente!'
      : falha < 0 ? 'Muito fraco' : falha > 0 ? 'Força a mais'
      : pontos >= 6 ? 'Bom tiro' : abs(vento) > 0.5 ? 'O vento levou-a' : 'Aponta melhor';
  }

  get idade() { return millis() - this.impactoEm; }
  // vibração que se vai apagando
  abanao() { return sin(this.idade / 18) * this.forca * max(0, 1 - this.idade / 500); }
  salto(i) { return this.festa && this.idade < 1500 && !this.calmo ? abs(sin(millis() / 110 + i)) * 16 : 0; }

  desenhar() {
    if (this.idade < 1400) {
      txt(this.titulo, width / 2, height * 0.17, 38, this.pontos >= 8 ? '#ffd23f' : '#ffffff');
      txt(this.pontos ? `+${this.pontos}` : '0', this.x, this.y - 20 - this.idade * 0.05, 30, '#ffffff');
    }
    if (millis() - this.letreiroEm < 1400) {
      painel(0, height * 0.55, width, 80);
      txt(`${DISTANCIAS[ronda]} metros`, width / 2, height * 0.55 + 40, 44, '#ffd23f');
    }
  }
}
