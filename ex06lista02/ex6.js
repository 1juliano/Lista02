
let nome = prompt("Digite seu primeiro nome:");


if (nome === null || nome.trim() === "") {
    alert("Você não digitou nada!");
} else {

    let nomeMaiusculo = nome.toUpperCase();


    let quantidadeLetras = nome.trim().length;


    alert("Nome em maiúsculas: " + nomeMaiusculo +
        "\nQuantidade de letras: " + quantidadeLetras);
}