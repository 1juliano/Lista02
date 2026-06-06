
let v1 = prompt("Digite o primeiro valor:");
let v2 = prompt("Digite o segundo valor:");
let v3 = prompt("Digite o terceiro valor:");


v1 = parseFloat(v1.replace(",", "."));
v2 = parseFloat(v2.replace(",", "."));
v3 = parseFloat(v3.replace(",", "."));


if (isNaN(v1) || isNaN(v2) || isNaN(v3)) {
    alert("Um ou mais valores são inválidos!");
} else {

    let media = (v1 + v2 + v3) / 3;


    let mediaFormatada = media.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });


    alert("Média dos valores: " + mediaFormatada);
}