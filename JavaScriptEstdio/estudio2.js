//recursion

// function exponente(num, elevado) {

//     if (elevado == 0) {
//         return 1;
//     }
//     else {
//         return num * exponente(num, elevado - 1);
//     }
// }

// let a = 2;
// const b = exponente(a, 0);

// console.log(b);

// function imprimirCerosNumeros(cantidad, nombre) {

//     let numberString = String(cantidad);

//     while (numberString.length < 4) {
//         numberString = "0" + numberString;
//     }

//     console.log(`${numberString} ${nombre}`);
// }

// imprimirCerosNumeros(23, "chicken");


// function min(a, b) {

//     if (a > b) {
//         return a;
//     } else {
//         return b;
//     }

// }
// let a = 15;
// let b = 9;
// console.log(min(a, b));


//recursion

// function isEven(number) {

//     if (number == 0) {
//         return "es par";
//     } else if (number == 1) {
//         return "no es par";
//     } else {
//         return (isEven(number - 2));
//     }

// }

// console.log(isEven(55));
// console.log(isEven(56));
// console.log(isEven(63));

//bean counting

const countChar = (frase, character) => {
    let count = 0;

    for (let i = 0; i <= frase.length - 1; i++) {
        if (frase.charAt(i) == character) {
            count++;
        }
    }
    return count;
}

const countBS = (frase) => {
    // console.log(frase.charAt(1));
    return countChar(frase, 'B');
}

const frase = "buenos dias, Beatriz, Bonito el dia de hoy, BuenO a trabajar"
console.log(countBS(frase));