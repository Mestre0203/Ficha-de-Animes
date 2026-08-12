const personagens = [

{
nome:"Goku",
imagem:"Goku.png",
poder:90,
velocidade:100,
resistencia:90
},

{
nome:"Naruto",
imagem:"Naruto.png",
poder:70,
velocidade:70,
resistencia:60
},

{
nome:"Luffy",
imagem:"Luffy.png",
poder:60,
velocidade:80,
resistencia:80
},

{
nome:"Ichigo",
imagem:"Ichigo.png",
poder:90,
velocidade:70,
resistencia:70
},

{
nome:"Saitama",
imagem:"Saitama.png",
poder:100,
velocidade:100,
resistencia:100
}

];

let atual = 0;

function atualizar(){

const p = personagens[atual];

document.getElementById("imagem").src = p.imagem;
document.getElementById("nome").innerText = p.nome;

document.getElementById("poder").style.width =
p.poder + "%";

document.getElementById("velocidade").style.width =
p.velocidade + "%";

document.getElementById("resistencia").style.width =
p.resistencia + "%";
}

function trocarPersonagem(){

atual++;

if(atual >= personagens.length){
atual = 0;
}

atualizar();
}

function mostrarInfo(){

const info =
document.getElementById("info");

if(info.style.display === "block"){
info.style.display = "none";
}else{
info.style.display = "block";
}

}

atualizar();