var poderEscolhido = "";
const cadastro = JSON.parse(localStorage.getItem("cadastro"));

function outros(){
    var poderInput = prompt("Seu poder não está lista, digite qual é abaixo");
    cadastro.poderEscolhido = poderInput;
     localStorage.setItem("cadastro", JSON.stringify(cadastro));
    window.location.href = "index_Tela3.html"

}
var poderOpcoes = document.querySelectorAll(".radioInner");

poderOpcoes[0].addEventListener("click", function(){
    cadastro.poderEscolhido = "Superforça";
    localStorage.setItem("cadastro", JSON.stringify(cadastro));
    window.location.href = "index_Tela3.html"

});

poderOpcoes[1].addEventListener("click", function(){
    cadastro.poderEscolhido = "Velocidade";
    localStorage.setItem("cadastro", JSON.stringify(cadastro));
    window.location.href = "index_Tela3.html"

});
poderOpcoes[2].addEventListener("click", function(){
    cadastro.poderEscolhido = "Magias Diversas";
    localStorage.setItem("cadastro", JSON.stringify(cadastro));
    window.location.href = "index_Tela3.html"

});
poderOpcoes[3].addEventListener("click", function(){
    cadastro.poderEscolhido = "Poderers Mentais";
    localStorage.setItem("cadastro", JSON.stringify(cadastro));
    window.location.href = "index_Tela3.html"

});
poderOpcoes[4].addEventListener("click", function(){
    cadastro.poderEscolhido = "Voar";
    localStorage.setItem("cadastro", JSON.stringify(cadastro));
    window.location.href = "index_Tela3.html"
});
