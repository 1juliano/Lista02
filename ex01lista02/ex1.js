
let valor = prompt("Digite um valor numérico:");


valor = parseFloat(valor.replace(",", "."));


if (isNaN(valor)) {
    alert("Valor inválido!");
} else {

    let valorFormatado = valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });


    alert("Valor formatado: " + valorFormatado);
}