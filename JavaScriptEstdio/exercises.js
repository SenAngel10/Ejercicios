/*
for (let i = 1; i <= 100; i++) {
    console.log(i);
}
*/
/*
for (let i = 1; i <= 100; i++) {
    if (i % 2 != 0) {
        console.log(i);
    }
}
*/
/*
for (let i = 100; i >= 1; i--) {
    console.log(i);
}
*/
/*
let n, suma = 0;
const prompt = require("prompt-sync")();
n = Number(prompt("Dame un numero: "));
for (let i = 1; i <= n; i++) {
    suma = suma + i;
}
console.log(`la suma es ${suma}`);
*/
/*
//calcular el factorial de n
function fact(numero) {

    if (numero == 0) {
        return 1;
    }
    while (numero > 0) {
        return numero * fact(numero - 1);
    }

}

const prompt = require("prompt-sync")();

let n = Number(prompt("Dame un numero: "));
console.log(fact(n));
*/
/*
const prompt = require("prompt-sync")();

let n = Number(prompt("Dme un numero: "));

let cont = 0;
for (let i = 1; i <= n; i++) {
    if (n % i == 0) {
        cont++;
    }

}


if (cont == 2) {
    console.log(`es primo ${n}`)
} else {
    console.log("no es primo");
}
*/

//contardigitos de un numero
/*
let num = 2345;
let cont = 0, num2;
while (num > 0) {
    console.log((num % 10));
    num = (num - (num % 10)) / 10;
    cont++;
}

console.log(cont);
*/

// invertir un numero
/*
let num = 23425;
let aux = 0;

while (num > 0) {
    console.log(num % 10);
    aux = (aux * 10) + (num % 10);
    num = (num - (num % 10)) / 10;
    console.log(num);
}

console.log(aux);
*/
/*
function esPar(numero) {

    if (numero % 2 == 0) {
        return true;
    } else {
        return false;
    }
}

console.log(esPar(27));
*/
/*
const Mayor = (a, b) => {
    if (a > b) {
        return "Mayor " + a;
    } else {
        return "Mayor " + b;
    }
}

console.log(Mayor(32, 5));
*/
/*
function mayorTres(a, b, c) {
    if (a > b && a > c) {
        return "Mayor: " + a;
    } else if (b > a && b > c) {
        return "Mayor: " + b;
    } else {
        return "Mayor: " + c;
    }
}

console.log(mayorTres(35, 444, 5));
*/

//fncion que calcule la potencia sin Math.pow
/*
function potencia(base, potencia) {

    let potenciado = base;
    let n = 1;
    if (potencia == 0) {
        return 1;
    }



    while (n < potencia) {
        base = base * potenciado;
        n++;
    }

    return base;
}


console.log(potencia(5, 5));
*/
/*
function conteoString(cadenaCaracteres, caracter) {
    let cadena = [];
    let count = 0;
    cadena = cadenaCaracteres;

    for (let i = 0; i < cadena.length; i++) {
        if (cadena[i] == caracter) {
            // console.log(cadena[i]);
            count++;
        }
    }

    console.log(count);

}

conteoString("hola como estas", 'o');
*/
/*
function invertirCadena(cadenaString) {
    let cadena = [];
    cadena = cadenaString.split("");// para este ejemplo me convirte una cadena a formato arreglo
    let j = cadena.length - 1;
    for (let i = 0; i < j; i++) {
        if (i != j) {
            // console.log("i " + i + " cadena " + cadena[i]);
            // console.log("j " + j + " cadena " + cadena[j]);

            let aux = cadena[i];
            cadena[i] = cadena[j];
            cadena[j] = aux;
            //console.log(cadena.toString());

        }
        j--;
    }

    return cadena.join(""); // join en este caso me los junta o creamos un separador entwre cada elemento "" o "," pone comas
}

console.log(invertirCadena("hola como estas"));
*/

//sumar todos los elementos de un array
/*
let arr = [2, 5, 7, 9, 6, 4, 2, 232];
let suma = 0;
for (let i = 0; i < arr.length; i++) {
    suma = suma + arr[i];
}

console.log(suma);
*/

//encuentra el mayor y el menor
/*
function busqueda(arr) {
    let mayor, menor;
    mayor = arr[0];
    menor = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > mayor) {
            mayor = arr[i];
        }

        if (arr[i] < menor) {
            menor = arr[i];
        }
    }

    return "mayor " + mayor + " menor " + menor;
}

let arr = [22, 55, 37, 92, 64, 4, 1111, 232];

console.log(busqueda(arr));
*/

//contar numeros pares e impares
/*
function conteo(arr) {
    let countPar = 0, countImpar = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 == 0) {
            countPar++;
        } else {
            countImpar++;
        }
    }

    return "impares = " + countImpar + " pares = " + countPar;
}
let arr = [22, 55, 37, 92, 64, 4, 1111, 232];
console.log(conteo(arr));
*/
/*
//invertir un arreglo
let arr = [22, 55, 37, 92, 64, 4, 1111, 232];

let j = arr.length - 1;
for (let i = 0; i < j; i++) {
    if (i != j) {
        let aux = arr[i];
        arr[i] = arr[j];
        arr[j] = aux;
    }
    j--;
}

console.log(arr);
*/
/*
//buscar un elemento
function busquedaLineal(arr, elemento) {
    for (let i = 0; i < arr.length; i++) {
        if (elemento == arr[i]) {
            return true;
        }
    }
    return false;
}
let arr = [22, 55, 37, 92, 64, 4, 1111, 232];

console.log(busquedaLineal(arr, 4));
*/
/*
let arr = [22, 55, 37, 92, 64, 4, 1111, 232];

let copia = [];

for (let i = 0; i < arr.length; i++) {
    copia[i] = arr[i];
}

console.log(copia);
*/
/*
let arr = [22, 55, 37, 92, 64, 4, 1111, 232];

console.log(arr.map(x => x * 2));

console.log(arr.filter(x => x % 2 == 0));

console.log(arr.reduce((current, suma) => current + suma));

console.log(arr.reduce((ac, item, index) => {
    index++;
    return index;
}, 0));

let cadena = "hola que tal como estan";

console.log(cadena.toUpperCase());

let arr2 = [3, 0, 4, 5, 6, 76, 56, 7, 5, 6, 9, 0];


console.log(arr2.filter((n, index, arreglo) => {
    for (let i = index + 1; i < arreglo.length; i++) {
        console.log(n + " " + arreglo[i]);
        if (n == arreglo[i]) {
            return false;
        }
    }
    return true;
}));
*/
/*
let objeto1 = {
    palabra: "parangaricutirimicuaro es una buen historia para ver",
    num: [3, 0, 4, 5, 6, 76, 56, 7, 5, 6, 9, 9, 0, 9]
}

console.log(objeto1.palabra.split(" "));
let arr = objeto1.palabra.split(" ");
let contador = 0;
for (let i = 0; i < arr.length; i++) {
    contador++;
}
console.log(contador);
let count = 0;
for (let i = 0; i < objeto1.palabra.length - 1; i++) {
    //objeto1.palabra.charAt(i);
    count++;
}

console.log(count);
console.log(objeto1.palabra.charAt(21));

//contar frecuencia de numeros
let cont2;
let numeros = new Map();
for (let i = 0; i < objeto1.num.length; i++) {

    if (numeros.has(objeto1.num[i])) {
        console.log(numeros.get(objeto1.num[i]));
        cont2 = numeros.get(objeto1.num[i])
        numeros.set(objeto1.num[i], cont2 + 1);
    } else {
        numeros.set(objeto1.num[i], 1);
    }
}
console.log(numeros);
*/

//encontrar la clave con mayor valor
//invertir un objeto es importante si sabemos que hay clves unicas
/*
let numeros = {
    1: 3,
    2: 5,
    5: 6,
    7: [9, 2],
    89: 4,
    8: 2
};

let mayor = 0;
for (let i = 0; i < Object.values(numeros).length; i++) {
    if (Object.values(numeros)[i] > mayor) {
        mayor = Object.values(numeros)[i];
    }
}

console.log("mayor es = " + mayor);

console.log(Object.keys(numeros)); // nos da las llaves
console.log(Object.values(numeros)) // nos da los valores
console.log(Object.values(numeros)[7]); // prueba

//Invertir claves y valores

let aux, llaves, n;

n = Object.values(numeros).length;
llaves = Object.keys(numeros).map(Number);
console.log(Object.keys(numeros).map(Number));
console.log(Object.values(numeros).map(String));

let Copia = {};
let j;
console.log(Object.values(numeros)[1]);
for (let i = 0; i < n; i++) {
    j = Object.values(numeros)[i].toString(); // 1
    Copia[j] = llaves[i]// 1
}


console.log(numeros);
console.log(Copia);
*/

//Fusionar dos objetos

let objeto1 = {
    2: 4,
    5: 4,
    3: 5,
    8: 3,
    7: 3,
    9: 1,
    9: 3
}

let objeto2 = {
    1: 9,
    3: 8,
    6: 4,
    8: 1,
    9: 2,
    5: 3
}


//let objeto3 = Object.assign(objeto1, objeto2);
let copy = {};
// 1 pbjeto no se puede unir aunque sea el mismo 9:2 no se puede si esta en eel mismo objeto de 9:1 
let n;
let j;
//copeo objeto 1 en copy
for (let i = 0; i < Object.keys(objeto1).length; i++) {
    j = Object.values(objeto1)[i];
    n = Object.keys(objeto1)[i];
    copy[n] = j;

}
//copeo objeto 2 en copy, pero checo que si hay uno igual, entonces sumamos
console.log(copy);

let valuesObj2;
let keysObj2;
for (let i = 0; i < Object.keys(objeto2).length; i++) {
    valuesObj2 = Object.values(objeto2)[i];
    keysObj2 = Object.keys(objeto2)[i];
    if (keysObj2 in copy) {
        copy[keysObj2] = valuesObj2 + copy[keysObj2];
    } else {
        copy[keysObj2] = valuesObj2;
    }

}
//console.log(objeto1);
console.log(objeto2);

console.log(copy);

//console.log(objeto3);