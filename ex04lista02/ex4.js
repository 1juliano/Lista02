
let nome = prompt("Digite seu nome completo:");


if (nome === null || nome.trim() === "") {
    alert("Você não digitou nada!");
} else {

    let nomeSemEspacos = nome.replace(/\s+/g, "");


    let totalLetras = nomeSemEspacos.length;


    alert("Seu nome tem " + totalLetras + " letras.");
}