// ===== VARIÁVEIS DO JOGO =====
var biscoitos = 0;
var porClique = 1;

// quantas construções o jogador tem
var qtdCursor = 0;
var qtdVovo = 0;
var qtdFazenda = 0;
var qtdMina = 0;

// multiplicadores (as melhorias mudam esses valores)
var multCursor = 1;
var multVovo = 1;
var multFazenda = 1;

// ===== FUNÇÕES AUXILIARES =====

// mostra o número sem casas decimais, no formato brasileiro (ex: 1.250)
function formatar(numero) {
  return Math.floor(numero).toLocaleString("pt-BR");
}

// cada compra deixa a construção 15% mais cara
function custoCursor() {
  return Math.ceil(2 * Math.pow(1.15, qtdCursor));
}
function custoVovo() {
  return Math.ceil(10 * Math.pow(1.15, qtdVovo));
}
function custoFazenda() {
  return Math.ceil(20 * Math.pow(1.15, qtdFazenda));
}
function custoMina() {
  return Math.ceil(30 * Math.pow(1.15, qtdMina));
}

// quantos biscoitos por segundo o jogador produz
function producaoPorSegundo() {
  var total = 0;
  total = total + qtdCursor * 0.1 * multCursor;
  total = total + qtdVovo * 1 * multVovo;
  total = total + qtdFazenda * 8 * multFazenda;
  total = total + qtdMina * 47;
  return total;
}

// liga ou desliga um botão, dependendo se dá para pagar
function atualizarBotao(idBotao, custo) {
  if (biscoitos >= custo) {
    document.getElementById(idBotao).disabled = false;
  } else {
    document.getElementById(idBotao).disabled = true;
  }
}

// ===== ATUALIZAR A TELA =====
function atualizar() {
  document.getElementById("contador").innerHTML = formatar(biscoitos) + " biscoitos";

  var cps = Math.round(producaoPorSegundo() * 10) / 10;
  document.getElementById("porSegundo").innerHTML = "por segundo: " + cps;

  // quantidade de cada construção
  document.getElementById("txtCursor").innerHTML = qtdCursor;
  document.getElementById("txtVovo").innerHTML = qtdVovo;
  document.getElementById("txtFazenda").innerHTML = qtdFazenda;
  document.getElementById("txtMina").innerHTML = qtdMina;

  // custo de cada construção
  document.getElementById("subCursor").innerHTML = "Custo: " + formatar(custoCursor());
  document.getElementById("subVovo").innerHTML = "Custo: " + formatar(custoVovo());
  document.getElementById("subFazenda").innerHTML = "Custo: " + formatar(custoFazenda());
  document.getElementById("subMina").innerHTML = "Custo: " + formatar(custoMina());

  // desliga os botões que o jogador não consegue pagar
  atualizarBotao("btnCursor", custoCursor());
  atualizarBotao("btnVovo", custoVovo());
  atualizarBotao("btnFazenda", custoFazenda());
  atualizarBotao("btnMina", custoMina());
  atualizarBotao("btnDedo", 100);
  atualizarBotao("btnMelCursor", 150);
  atualizarBotao("btnMelVovo", 1000);
  atualizarBotao("btnMelFazenda", 11000);
}

// ===== CLIQUE NO BISCOITO =====
function clicarBiscoito() {
  biscoitos = biscoitos + porClique;
  atualizar();
}

// ===== COMPRAR CONSTRUÇÕES =====
function comprarCursor() {
  var custo = custoCursor();
  if (biscoitos >= custo) {
    biscoitos = biscoitos - custo;
    qtdCursor = qtdCursor + 1;
    atualizar();
  }
}
function comprarVovo() {
  var custo = custoVovo();
  if (biscoitos >= custo) {
    biscoitos = biscoitos - custo;
    qtdVovo = qtdVovo + 1;
    atualizar();
  }
}
function comprarFazenda() {
  var custo = custoFazenda();
  if (biscoitos >= custo) {
    biscoitos = biscoitos - custo;
    qtdFazenda = qtdFazenda + 1;
    atualizar();
  }
}
function comprarMina() {
  var custo = custoMina();
  if (biscoitos >= custo) {
    biscoitos = biscoitos - custo;
    qtdMina = qtdMina + 1;
    atualizar();
  }
}

// ===== COMPRAR MELHORIAS =====
// depois de comprada, a melhoria some da tela (display = "none")
function comprarDedo() {
  if (biscoitos >= 100) {
    biscoitos = biscoitos - 100;
    porClique = porClique * 2;
    document.getElementById("btnDedo").style.display = "none";
    atualizar();
  }
}
function comprarMelCursor() {
  if (biscoitos >= 150) {
    biscoitos = biscoitos - 150;
    multCursor = multCursor * 2;
    document.getElementById("btnMelCursor").style.display = "none";
    atualizar();
  }
}
function comprarMelVovo() {
  if (biscoitos >= 1000) {
    biscoitos = biscoitos - 1000;
    multVovo = multVovo * 2;
    document.getElementById("btnMelVovo").style.display = "none";
    atualizar();
  }
}
function comprarMelFazenda() {
  if (biscoitos >= 11000) {
    biscoitos = biscoitos - 11000;
    multFazenda = multFazenda * 2;
    document.getElementById("btnMelFazenda").style.display = "none";
    atualizar();
  }
}

// ===== O TEMPO PASSANDO =====
// a cada 100 ms (0,1 segundo) entra 1/10 da produção por segundo
function passarTempo() {
  biscoitos = biscoitos + producaoPorSegundo() / 10;
  atualizar();
}
setInterval(passarTempo, 100);

// desenha a tela pela primeira vez
atualizar();