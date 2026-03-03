// Criar um programa que classifique uma pessoa como "Criança", "Adolescente", "Adulto" ou "Idoso" com base na idade.
let idade = 10;
if (idade >= 0 && idade <= 12) {
    console.log("Criança");
} else if (idade > 12 && idade <= 18) {
    console.log("Adolescente");
} else if (idade > 18 && idade <= 60) {
    console.log("Adulto");
}