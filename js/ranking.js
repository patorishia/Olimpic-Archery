class Ranking {
  constructor() {
    this.lista = [];
    try { const dados = JSON.parse(localStorage.getItem('ranking')); if (Array.isArray(dados)) this.lista = dados; } catch (e) {}
    this.jogador = '';
  }
  get recorde() { return this.lista[0]?.pontos || 0; }
  get aberto() { return !!document.querySelector('.janela:not([hidden])'); }

  pedirNome() {
    const janela = document.getElementById('janela-nome'), form = janela.querySelector('form');
    form.jogador.value = this.jogador;
    janela.hidden = false;
    setTimeout(() => form.jogador.focus(), 50);
    form.onsubmit = e => {
      e.preventDefault();
      const nome = form.jogador.value.trim();
      if (!nome) return;
      this.jogador = nome; janela.hidden = true; document.activeElement.blur();
      novoJogo();
    };
  }

  mostrarFim(pontos) {
    const atual = { nome: this.jogador, pontos };
    this.lista = [...this.lista, atual].sort((a, b) => b.pontos - a.pontos).slice(0, 10);
    try { localStorage.setItem('ranking', JSON.stringify(this.lista)); } catch (e) {}
    const el = id => document.getElementById(id);
    el('medalha').textContent = pontos >= 65 ? 'Medalha de ouro 🥇' : pontos >= 50 ? 'Medalha de prata 🥈' : pontos >= 35 ? 'Medalha de bronze 🥉' : 'Sem pódio desta vez';
    el('resultado').textContent = `${atual.nome}: ${pontos} / 90`;
    const corpo = document.querySelector('#janela-fim tbody');
    corpo.replaceChildren();
    this.lista.forEach((r, i) => {
      const linha = corpo.insertRow();
      if (r === atual) linha.className = 'atual';
      [i + 1, r.nome, r.pontos].forEach(v => linha.insertCell().textContent = v);
    });
    el('janela-fim').hidden = false;
    el('outra').onclick = () => { el('janela-fim').hidden = true; ecra = 'inicio'; this.pedirNome(); };
  }
}
