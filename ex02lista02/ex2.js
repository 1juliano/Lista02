
let texto = prompt("Digite uma frase ou palavra:");


if (texto === null || texto.trim() === "") {
    alert("Você não digitou nada!");
} else {

    let textoMaiusculo = texto.toUpperCase();


    alert("Texto em maiúsculas: " + textoMaiusculo);
}