let arr = [1, 2, 3, 4, 5, 6];

function remove(arr, elemento) {
    let aux;
    for (let i = 0; i < arr.length; i++) {
        aux = i;
        if (elemento == arr[i]) {
            while (aux < arr.length - 1) {
                arr[i] = arr[aux + 1];
                aux++;
                i++;
            }
            arr.pop();
        }
    }

    return arr;
}

//rest parameters ver como sirven

var x = 500;

{
    var x = 1000;
}

let a = x;//1000

{
    let a = 10000
}
console.log(x);//1000
console.log(remove(arr, 2));

console.log(null == undefined);
//Verificar si es palíndromo
//se lee igual se izquierda a derecha que derecha a izquierda

console.log();
function esPalidromo(palabra) {
    let j = palabra.length - 1;
    for (let i = 0; i < palabra.length; i++) {
        if (palabra.charAt(i) == palabra.charAt(j)) {
            j--;
        } else {
            return false;
        }
    }
    return true;
}

let palabra = "reconocera";
console.log(palabra.charAt(1)); // nos devuelve el caracter en esa posicion 
console.log(palabra.charCodeAt(1)); // te devuelve el codigo ascci de ese caracter
console.log(palabra.codePointAt(1));//te deveulve el valor absoluto de es ascci
console.log(palabra.length);

console.log(esPalidromo(palabra));

console.log();

function contVocals(palabra) {
    let i = 0;
    let count = 0;
    do {
        switch (palabra[i]) {
            case 'a':
                count++;
                i++;
                break;
            case 'e':
                count++;
                i++;
                break;
            case 'i':
                count++;
                i++;
                break;
            case 'o':
                count++;
                i++;
                break;
            case 'u':
                count++;
                i++;
                break;
            default:
                i++;
                break;
        }
    } while (i < palabra.length);

    return count;
}

let oracion = "hola como estas a";

console.log(contVocals(oracion));

console.log();

function replaceChar(palabra, char, cambio) {
    let cambioPalabra = palabra.split('');
    for (let i = 0; i < palabra.length; i++) {
        if (cambioPalabra[i] == char) {
            cambioPalabra[i] = cambio;
        }
    }

    return cambioPalabra.join('');
}

console.log(oracion.split(''));
console.log(replaceChar(oracion, 'o', 'a'));

console.log(oracion.codePointAt(''));

function capitalizePhrase(frase) {
    let arrCharOracion = frase.split('');

    if (arrCharOracion[0] != ' ') {
        arrCharOracion[0] = arrCharOracion[0].toUpperCase();
    }

    let estado = false;
    for (let i = 0; i < arrCharOracion.length; i++) {
        if (arrCharOracion[i] == ' ' && estado == false) {
            estado = true;
            continue;
        }
        if (estado == true) {
            arrCharOracion[i] = arrCharOracion[i].toUpperCase();
            estado = false;
        }
    }
    return arrCharOracion.join('');
}

let prueba = " hola como has estado ";

console.log(capitalizePhrase(prueba));

//Encontrar la palabra más larga

function wordMostLarge(sentence) {
    let arrWords = sentence.split(' ');
    let aux, mayor = 0, estado;
    for (let i = 0; i < arrWords.length; i++) {
        aux = arrWords[i];
        if (aux.length > mayor) {
            mayor = aux.length;
            estado = arrWords[i];
        }
    }

    return estado + " es mayor tiene " + `${mayor}`;

}
let prueba2 = "parangaricutirimicuaro es lo mejor que me ha dado en la vida"
console.log(wordMostLarge(prueba2));