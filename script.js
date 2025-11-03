const imagens = [
  "carta1.png", "carta2.png", "carta3.png", "carta4.png",
  "carta5.png", "carta6.png", "carta7.png", "carta8.png",
  "carta9.png", "carta10.png", "carta11.png", "carta12.png"
];

const verso = "verso.png";

let paresEncontrados = 0;
let tentativas = 0;

// Variáveis de Tempo
let segundos = 0;
let cronometroInterval;

const tabuleiro = document.getElementById("tabuleiro");
const tentativasSpan = document.getElementById("tentativas");
const tempoSpan = document.getElementById("tempo"); 

let cartaVirada = null;
let travado = false;

// Função para iniciar e atualizar o cronômetro
function iniciarCronometro() {
  segundos = 0;
  if (cronometroInterval) {
    clearInterval(cronometroInterval);
  }
  
  tempoSpan.textContent = "00:00"; 
  
  cronometroInterval = setInterval(() => {
    segundos++;
    const minutos = Math.floor(segundos / 60);
    const segundosRestantes = segundos % 60;
    
    // Formata para 'MM:SS'
    const tempoFormatado = 
      `${minutos.toString().padStart(2, '0')}:${segundosRestantes.toString().padStart(2, '0')}`;
    
    tempoSpan.textContent = tempoFormatado;
  }, 1000);
}

function carregarJogo() {
  tabuleiro.innerHTML = "";
  paresEncontrados = 0;
  tentativas = 0;
  atualizarPainel();
  iniciarCronometro(); // Inicia o cronômetro

  const cartas = [...imagens, ...imagens].sort(() => Math.random() - 0.5);

  cartas.forEach((imagem) => {
    const carta = document.createElement("div");
    carta.className = "carta";
    carta.dataset.imagem = imagem;

    carta.innerHTML = `
      <img class="verso" src="${verso}" alt="Verso" />
      <img class="frente" src="${imagem}" alt="Frente" />
    `;

    carta.addEventListener("click", () => {
      if (travado || carta.classList.contains("virada")) return;

      carta.classList.add("virada");

      if (!cartaVirada) {
        cartaVirada = carta;
      } else {
        const segundaCarta = carta;
        tentativas++; 
        atualizarPainel();

        if (cartaVirada.dataset.imagem === segundaCarta.dataset.imagem) {
          paresEncontrados++;
          cartaVirada = null;

          if (paresEncontrados === 12) {
            clearInterval(cronometroInterval); // Para o cronômetro
            const tempoFinal = tempoSpan.textContent;
            setTimeout(() => {
              alert(`🎉 Parabéns! Você encontrou todos os pares em ${tentativas} movimentos e no tempo de ${tempoFinal}!`);
            }, 500);
          }
        } else {
          travado = true;
          setTimeout(() => {
            cartaVirada.classList.remove("virada");
            segundaCarta.classList.remove("virada");
            cartaVirada = null;
            travado = false;
          }, 1000);
        }
      }
    });

    tabuleiro.appendChild(carta);
  });
}

function atualizarPainel() {
  tentativasSpan.textContent = tentativas; // Atualiza Movimentos
  // O Tempo é atualizado pelo cronômetro
}

function reiniciarJogo() {
  cartaVirada = null;
  travado = false;
  clearInterval(cronometroInterval); 
  carregarJogo();
}

carregarJogo();