THE FIRST DAY — ABRIR NO CELULAR PARA A APRESENTACAO

JEITO MAIS RAPIDO (WINDOWS)
1. Extraia o ZIP inteiro para uma pasta no computador. Nao abra os arquivos de dentro do ZIP.
2. Conecte o computador e o celular a mesma rede Wi-Fi.
3. No computador, de dois cliques em scripts/ABRIR-NO-CELULAR.bat.
4. Na primeira execucao, o script instala as dependencias. Isso exige internet e pode levar alguns minutos.
5. Quando aparecer a tela do Vite, procure uma linha parecida com:
      Network: http://192.168.0.15:5173/
6. Digite exatamente esse endereco no Chrome/Safari do celular.
7. Mantenha o computador ligado e a janela preta aberta durante toda a apresentacao.

IMPORTANTE
- O endereco usa o IP local do SEU computador; ele muda conforme a rede. Use o que aparecer no seu terminal, nao o exemplo acima.
- Se o Windows mostrar um aviso do Firewall, permita o acesso em redes privadas.
- Nao use Wi-Fi de convidado. Algumas redes bloqueiam a comunicacao entre dispositivos.
- Se nao houver Wi-Fi, ative o roteador/hotspot do celular, conecte o computador a ele e use o endereco Network que o Vite mostrar.
- Se o navegador do celular nao abrir, confirme que os dois aparelhos estao na mesma rede e que a janela do servidor continua aberta.

REQUISITOS
- Windows 10/11
- Node.js LTS instalado: https://nodejs.org/
- Internet na primeira execucao para baixar React, Vite e as dependencias.

O jogo roda no navegador do celular; nao e necessario instalar um aplicativo. O computador hospeda a sessao localmente, portanto precisa permanecer ligado e conectado a rede.
