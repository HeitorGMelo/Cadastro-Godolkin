function aviso(){
    alert("Este site foi criado com o proposito de estudos, inspirado na série 'Gen v'");
}


const form = document.getElementById("form");

//Funções para definiçã de gênero
let genero = '';
function masculino(){
    const genero = "Homem"

}
function feminino(){
    const genero = "Mulher"
}

//Captura de valores e envio para próxima tela
form.addEventListener("submit", function(event){
    event.preventDefault();
    var nascimento = document.getElementById("birth").value;
    var nascimento = new Date(nascimento).getFullYear();

    var ano = new Date().getFullYear();
    var idade = ano - nascimento
    
    const cadastro = {
        name: document.getElementById("name").value,
        heroName: document.getElementById("hero_name").value,
        email: document.getElementById("e-mail").value,
        idade: idade,
        genero: genero        
    };
    localStorage.setItem("cadastro", JSON.stringify(cadastro));
    window.location.href = "index_Tela2.html"


});