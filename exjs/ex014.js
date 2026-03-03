//Criar um programa que mostre um desconto de 5% para compras maiores que R$100,00
let valorCompra = 150.00; 
if (valorCompra > 100) {
    let desconto = valorCompra * 0.05;
    let valorFinal = valorCompra - desconto;
    console.log(`Valor da compra: R$${valorCompra.toFixed(2)}`);
    console.log(`Desconto: R$${desconto.toFixed(2)}`);
    console.log(`Valor final com desconto: R$${valorFinal.toFixed(2)}`);
}