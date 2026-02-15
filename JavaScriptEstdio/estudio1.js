// let x = 5;
// let y = 6;

// // let suma = x + y;
// for (let i = "*"; i.length < 8; i += "*") {
//     console.log(i.length);
//     console.log(i);
// }

// let i = "*";
// while (i.length < 8) {
//     console.log(i);
//     i += "*";
// }

/*
Write a program that uses console.log to print all the numbers from 1
to 100, with two exceptions. For numbers divisible by 3, print "Fizz"
instead of the number, and for numbers divisible by 5 (and not 3), print
"Buzz" instead.
When you have that working, modify your program to print "FizzBuzz
" for numbers that are divisible by both 3 and 5 (and still print "Fizz"
or "Buzz" for numbers divisible by only one of those).
(This is actually an interview question that has been claimed to weed
out a significant percentage of programmer candidates. So if you solved
it, your labor market value just went up.)
*/

// for (let i = 1; i <= 100; i++) {
//     if ((i % 3 == 0) && (i % 5 == 0)) {
//         console.log("fizzbuzz");

//     }
//     else if ((i % 3 == 0)) {
//         console.log(" fizz");
//     } else if ((i % 5 == 0)) {
//         console.log("buzz")
//     }
//     else {
//         console.log(i);
//     }
// }

// var n = 8;
// let espacio = 0, signo = 0;
// let puseEspacio = false, puseSigno = false;
// var cadena = "";
// for (let i = 0; i < n; i++) { //filas
//     for (let j = 0; j < n; j++) { //columnas

//         if ((i + j) % 2 == 0) {
//             cadena = cadena + " ";
//         } else {
//             cadena = cadena + "#";
//         }
//     }
//     cadena = cadena + '\n';
// }

// console.log(cadena);


// let codi = 10; // variable global

// const fun = function (n) {
//     // codi = 10;
//     // console.log(codi);

//     const funDos = function (n) {
//         console.log("n" + n);

//         let element = 0;
//         for (let index = 1; index <= 2; index++) {
//             element = n + index;
//         }


//         console.log("elemento= " + element);
//     };
//     console.log("n" + n);


//     funDos(n);

// };

// fun(codi);


// console.log("hola estamos llamando a una funcion " + parametro());

// function parametro() {
//     return "= hola yo soy la funcion llamada"
// }

// console.log("hola estamos llamando a una funcion " + parametro());

function multiplicador(factor) {

    const funcion = function (number) {
        number = number * factor;

        return number;
    };

    return funcion;
}

let dosPor = multiplicador(2);
let tresPor = multiplicador(3);

console.log(dosPor(2));
console.log(tresPor(2));
console.log(dosPor(32));
