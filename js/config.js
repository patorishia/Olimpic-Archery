// Valores de afinação do jogo
const DISTANCIAS = [30, 50, 70];
const CORES = ['#f4f4f0', '#222831', '#2196d6', '#e8384f', '#ffd23f'];
// Zona verde da barra: força que acerta a direito (antes 0.62 a 0.82)
const ZONA = { min: 0.30, max: 0.55 };
const MICROFONE = {
  minimo: 0.008,    // quanto acima do ruído já conta como voz (menor = mais sensível)
  queda: 0.45,      // cair abaixo desta fração do pico = calaste-te
  encherMs: 1800,   // tempo de voz para encher a barra
  somMinimoMs: 400, // estalidos mais curtos são ignorados
  silencioMs: 200   // tempo calado até disparar
};
// Dificuldade por distância (30, 50 e 70 m)
const DIFICULDADE = {
  oscilacao: [0.35, 0.55, 0.8],  // tremor da mira, em raios do alvo
  alvoMovel: [0, 0.8, 1.6],      // quanto o alvo se desloca para os lados
  velocidadeAlvo: [0, 0.9, 1.3],
  vento: [0.4, 0.8, 1.2],        // força máxima
  seguimento: 0.06               // a mira segue o rato com atraso (1 = sem atraso)
};
// Dificuldade da voz por distância
const VOZ = {
  larguraZona: [0.12, 0.10, 0.08], // zona verde cada vez mais estreita
  encherMs: [1800, 1450, 1100],    // a barra enche cada vez mais depressa
  tremor: 2.5                      // quanto uma voz irregular abana a mira
};
// Zona verde: fica mais estreita e, a partir dos 50 m, desliza enquanto puxas
const ZONA_VERDE = {
  larguraRato: [0.15, 0.11, 0.08],
  deslize: [0, 0.05, 0.09],   // quanto a zona se desloca na barra
  velocidade: [0, 2.2, 3.2]
};
