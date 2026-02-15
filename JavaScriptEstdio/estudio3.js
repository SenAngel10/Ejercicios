// let objeto1 = {
//     edad: 10,
//     nombre: "brayan"
// };

// let objeto2 = {
//     edad: 14,
//     nombre: "angel"
// };

// let objeto3 = objeto1;

// console.log(objeto1.edad);

// console.log(objeto2.edad);

// console.log(objeto3.edad);

// console.log("\n");
// objeto3.edad = 12;
// console.log(objeto1.edad);

// console.log(objeto2.edad);

// console.log(objeto3.edad);

// Excersises

//the sum of a range

function contarIntervalo(incio, fin) {
    let count = Math.abs(incio - fin) + 1;
    return count;
}

//console.log(contarIntervalo(22, 19));

function llenadoArreglo(incio, fin, step) {
    let number = contarIntervalo(incio, fin);
    //console.log(number);
    let arr = [];

    let cierto = true;

    if (incio > fin) {
        cierto = false;
    }

    //arrglo lleno
    for (let i = 0; i < number; i++) {

        if (step > 0) {

            //caso 1: solo hay un elemento o llegamos al final
            if (incio == fin) {
                arr[i] = fin;
            }

            //caso 2: tenemos varios elementos entre el intervalo
            if ((incio != fin) && (incio <= fin)) {
                arr[i] = incio;
                incio = incio + step;
            }
        } else if (step < 0) {
            //caso 1: solo hay un elemento o llegamos al final
            if (fin == incio) {
                arr[i] = fin;
            }

            //caso 2: tenemos varios elementos entre el intervalo
            if ((fin != incio) && (fin >= incio)) {
                arr[i] = fin;
                fin = fin + step;
            }
        } else {
            //caso 1: solo hay un elemento o llegamos al final
            if (incio == fin) {
                arr[i] = fin;
            }

            if (cierto) {
                //caso 2: tenemos varios elementos entre el intervalo
                if ((incio != fin)) {
                    arr[i] = incio;
                    incio++;
                }

            } else {
                if ((fin != incio)) {
                    arr[i] = incio;
                    incio--;
                }
            }
            //console.log(arr[i] + ' ' + fin + ' ' + incio);
        }
    }
    return arr;
}
function rango(incio, fin, step) {

    let arr = llenadoArreglo(incio, fin, step);

    return arr;
}
console.log(rango(2, 19));
console.log(rango(22, 19));
console.log(rango(2, 19, 3));
console.log(rango(2, 19, -3));




function suma() {
    let arreglo = rango(2, 19);
    let suma = 0;

    for (let i = 0; i < arreglo.length; i++) {
        suma = suma + arreglo[i];
    }
    return suma;
}


console.log(suma());



// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }
