//criar um programa para mostrar se as notas são a b c ou d( >9.5 é A, entre 9.4 e 8.5 é B, entre 8.4 e 7.0 é C, <6.9 é D)
let nota = 7.1;
if (nota > 9.5) {
    console.log("Nota A");
} else if (nota >= 8.5 && nota <= 9.5) {
    console.log("Nota B");
} else if (nota >= 7.0 && nota <= 8.4) {
    console.log("Nota C");
} else {
    console.log("Nota D");
}