const cadastro = JSON.parse(localStorage.getItem("cadastro"));
document.getElementById("nome").innerHTML = cadastro.name
document.getElementById("nomeHeroi").innerHTML = cadastro.heroName
document.getElementById("e-mail").innerHTML = cadastro.email
document.getElementById("idade").innerHTML  = cadastro.idade
document.getElementById("poder").innerHTML  = cadastro.poderEscolhido
document.getElementById("objetivo").innerHTML  = cadastro.objetivoEscolhido;
