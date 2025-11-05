var objetivos = document.querySelectorAll(".objetivos");
var objetivo = ""
const cadastro = JSON.parse(localStorage.getItem("cadastro"));

objetivos[0].addEventListener("click", function(event){
    event.preventDefault()
    cadastro.objetivoEscolhido = "Atuar em filmes e séries";
    window.location.href = "index_Tela4.html"
    localStorage.setItem("cadastro", JSON.stringify(cadastro));
});

objetivos[1].addEventListener("click", function(event){
    event.preventDefault()
    cadastro.objetivoEscolhido = "Ser um herói da vought"
    window.location.href = "index_Tela4.html"
    localStorage.setItem("cadastro", JSON.stringify(cadastro));


});
objetivos[2].addEventListener("click", function(event){
    event.preventDefault()
    cadastro.objetivoEscolhido = "Ser um influencer da vought"
    window.location.href = "index_Tela4.html"
    localStorage.setItem("cadastro", JSON.stringify(cadastro));



});
objetivos[3].addEventListener("click", function(event){
    event.preventDefault()
    cadastro.objetivoEscolhido = "Ser um treinador/professor Goodolkin"
    window.location.href = "index_Tela4.html"
    localStorage.setItem("cadastro", JSON.stringify(cadastro));


});
objetivos[4].addEventListener("click", function(event){
    event.preventDefault()
    cadastro.objetivoEscolhido = "Ser um herói religioso"
    window.location.href = "index_Tela4.html"
    localStorage.setItem("cadastro", JSON.stringify(cadastro));

});

