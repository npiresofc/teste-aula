let corpo = document.body;
let cabecalho = document.querySelector("header");
let secaoConteudo = document.querySelector("section");
let secaoConteudo2 = document.getElementById('sobre2');
let secaoConteudo3 = document.getElementById('sobre3');
let botao = document.getElementById("botaoTema");
let modoEscuroAtivo = false;

function mudarTema() {
    if (modoEscuroAtivo === false) {
        corpo.style.backgroundColor = "#121212";
        
        cabecalho.style.backgroundColor = "#1e1e1e";
        cabecalho.style.color = "white";
        
        secaoConteudo.style.backgroundColor = "#1e1e1e";
        secaoConteudo.style.color = "white";

        secaoConteudo2.style.backgroundColor = "#1e1e1e";
        secaoConteudo2.style.color = "white";

        secaoConteudo3.style.backgroundColor = "#1e1e1e";
        secaoConteudo3.style.color = "white";
        
        botao.innerText = "Modo Claro";
        botao.style.color = "white";
        botao.style.borderColor = "white";
        
        modoEscuroAtivo = true;
    } 
    else {
        corpo.style.backgroundColor = "#f0f2f5";
        
        cabecalho.style.backgroundColor = "#fff";
        cabecalho.style.color = "#333";
        
        secaoConteudo.style.backgroundColor = "white";
        secaoConteudo.style.color = "#333";

        secaoConteudo2.style.backgroundColor = "white";
        secaoConteudo2.style.color = "#333";

        secaoConteudo3.style.backgroundColor = "white";
        secaoConteudo3.style.color = "#333";
        
        botao.innerText = "Modo Escuro";
        botao.style.color = "#333";
        botao.style.borderColor = "#333";
        
        modoEscuroAtivo = false;
    }
}
