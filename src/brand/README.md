# Camada de marca — Os Estagiários

Esta camada reúne o logotipo vetorial, a tela de entrada, o HUD e os estilos da identidade visual.

- `BrandMark.tsx`: símbolo independente em SVG.
- `BrandStartScreen.tsx`: introdução e seleção de avatar.
- `BrandHud.tsx`: barra superior com marca, conexões, hora e atalhos.
- `brand.css`: identidade visual e refinamento da tipografia.

A camada utiliza os tipos e callbacks existentes do jogo. Ela não altera reducer, diálogos, desafio, relatório de RH, movimentação, colisões ou pathfinding.
