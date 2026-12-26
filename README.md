# Olimpic Archery

Um jogo de tiro com arco inspirado no desporto olímpico, feito com HTML, CSS, JavaScript e p5.js. O jogador realiza nove lançamentos em três distâncias — 30, 50 e 70 metros — e tenta obter a maior pontuação possível.

## Como jogar

1. Executa o jogo num servidor local.
2. Introduz o nome do jogador.
3. Aponta com o rato, o dedo ou as teclas de direção.
4. Puxa a corda e lança a flecha.
5. Compensa o vento e a oscilação da mira.

O jogo permite dois modos de lançamento:

- **Com microfone:** faz “aaah” para puxar a corda e fica em silêncio para largar. Uma voz estável melhora a precisão.
- **Sem microfone:** mantém premido o botão esquerdo do rato ou a tecla Espaço e larga quando a barra estiver na zona verde.

Cada distância tem três flechas. Quanto mais perto estiver a flecha do centro do alvo, maior será a pontuação, até 10 pontos por lançamento e 90 pontos no total. À medida que a distância aumenta, o alvo fica menor, a mira oscila mais e o vento ganha força.

## Controles

| Controle | Função |
| --- | --- |
| Rato ou dedo | Aponta |
| Clique esquerdo | Puxa e larga a corda no modo manual |
| Espaço | Puxa e larga a corda no modo manual |
| Setas | Move a mira |
| `M` | Liga ou desliga o microfone |
| `S` | Liga ou desliga o som |

## Executar localmente

Na pasta do projeto, inicia um servidor HTTP:

```bash
python -m http.server 8000
```

Depois abre `http://localhost:8000` no navegador.

O acesso ao microfone requer `localhost` ou uma ligação segura com HTTPS. Se não concederes acesso ao microfone, o jogo continua disponível no modo manual.

## Funcionalidades

- Três distâncias com dificuldade crescente
- Mira que oscila e alvo móvel
- Rajadas de vento
- Controlo por voz com calibração automática do ruído ambiente
- Barra de força com zona verde ajustável
- Pontuação por zona do alvo
- Medalhas de ouro, prata e bronze
- Ranking dos melhores resultados guardado no `localStorage`
- Efeitos sonoros e animações

## Estrutura do projeto

```text
index.html          Interface HTML e ligação dos recursos
css/estilo.css      Estilos das janelas e elementos da interface
js/config.js        Distâncias e parâmetros de dificuldade
js/microfone.js     Captura e calibração da voz
js/alvo.js          Desenho, movimento e pontuação do alvo
js/flecha.js        Animação e representação das flechas
js/cenario.js       Fundo e cenários
js/interface.js     HUD e elementos visuais
js/jogo.js          Regras, estados e ciclo principal
js/entrada.js       Controlo por rato e teclado
js/ranking.js       Ranking e dados guardados no navegador
js/efeitos.js       Sons e efeitos visuais
p5/                 Biblioteca p5.js
assets/             Sons e imagens do jogo
```
