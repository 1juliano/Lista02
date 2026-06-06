
let texto = prompt("Digite uma frase ou palavra:");


if (texto === null || texto.trim() === "") {
    alert("Você não digitou nada!");
} else {

    let textoMinusculo = texto.toLowerCase();


    alert("Texto em minúsculas: " + textoMinusculo);
}