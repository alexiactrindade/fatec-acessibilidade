const btnAumentar = document.getElementById('btn-aumentar');
const btnDiminuir = document.getElementById('btn-diminuir');
const root = document.documentElement;

let fontSizeAtual = 16; 
const passo = 2;        
const maxFontSize = 30; 
const minFontSize = 12; 

function atualizarFonte(novoTamanho) {
  fontSizeAtual = novoTamanho;
  root.style.setProperty('--base-font', fontSizeAtual + 'px');
}

btnAumentar.addEventListener('click', () => {
  if (fontSizeAtual < maxFontSize) {
    atualizarFonte(fontSizeAtual + passo);
  }
});

btnDiminuir.addEventListener('click', () => {
  if (fontSizeAtual > minFontSize) {
    atualizarFonte(fontSizeAtual - passo);
  }
});

function ativarContraste() {
    var className = 'contraste',
        el = document.querySelector('body');

    if (el.classList) {
        el.classList.toggle(className); 
    } else {
        el.className += ' ' + className;
    }
}
