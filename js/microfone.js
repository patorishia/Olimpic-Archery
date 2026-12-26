class Microfone {
  constructor() { this.entrada = null; this.ativo = false; this.ruido = 0.005; this.amostras = []; this.fimCalibracao = 0; }

  alternar() {
    reporPuxada();
    if (this.ativo) { this.ativo = false; this.entrada.stop(); return aviso('Microfone desligado'); }
    userStartAudio();
    this.entrada = this.entrada || new p5.AudioIn();
    this.entrada.start(
      () => { this.ativo = true; this.amostras = []; this.fimCalibracao = millis() + 1200; },
      () => aviso('Sem acesso ao microfone. Usa o rato ou Espaço.'));
  }

  get aCalibrar() { return millis() < this.fimCalibracao; }

  // Lê o microfone e atualiza o nível atual
  ler() {
    this.atual = this.entrada.getLevel();
    if (this.aCalibrar) {
      this.amostras.push(this.atual);
      this.ruido = [...this.amostras].sort((a, b) => a - b)[this.amostras.length >> 1];
    }
    return this.atual;
  }

  get limiar() { return this.ruido * 1.8 + MICROFONE.minimo; }

  // Acompanha mudanças no ruído da sala enquanto ninguém fala
  adaptar() { this.ruido = lerp(this.ruido, this.atual, 0.01); }
}
