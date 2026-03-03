//Criar um programa que mostre qual o tipo do triangulo com base nos lados(Equilatero, Isosceles ou Escaleno)
let lado = 3;
let lado1 = 3;
let lado2 = 3;
let lado3 = 3; 
if (lado1 === lado2 && lado2 === lado3) {
    console.log("Triângulo Equilátero");
} else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
    console.log("Triângulo Isósceles");
} else {
    console.log("Triângulo Escaleno");
}