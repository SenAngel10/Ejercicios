//algoritmos

//Bubble Sort

let array = [5, 2, 6, 8, 3, 5, 2, 67, 34];
/*
vamos cambiando por parejas, si nuestro apuntador, y su sigueinte, apuntador es mayor que sigueinte entonces intercambiamos
5 > 4 entonces cambia posiciones, ahora seguiimos corriendo 5 y comparando con su siguiente, hasta llevarlo al final si es que es el mayor
despues reinciarmos, pero ahora sin el ultimo ya que este ya esta ordenado
*/
/*
for (let i = 0; i < array.length; i++) {
    //  console.log(array[i]);
    for (let j = 0; j < array.length - 1 - i; j++) {
        //      console.log(array[j] + "> " + array[j + 1]);
        if (array[j] > array[j + 1]) { // 8 > 3
            //console.log(i);
            aux = array[j];
            array[j] = array[j + 1]; //
            array[j + 1] = aux;
        }
        //        console.log(array);
    }
}
//console.log(array);
*/
//Selection Sort
/*
tenemos un arreglo desordenado, pero buscamos el minimo, para despues cambiarlo con la primera psada
esto quiere decir quew tomamos el primer elemento como el minimo, despues otro apuntador que va a buscar en los que sobran el minimo
si el segundo apuntador encuentra el minimo, se actualiza este mismo, despues se intercambia con la posicion del primer apuntador
el primer apuntador no se mueve, minimo si, j recorre
*/
/*
let pos;
for (let i = 0; i < array.length; i++) {
    let minimo = i; // 5
    for (let j = minimo + 1; j < array.length; j++) {
        if (array[minimo] > array[j]) {
            minimo = j;
        }
    }
    console.log("antes " + array[i] + " " + array[minimo]);
    let aux = array[i];
    array[i] = array[minimo];
    array[minimo] = aux;
    console.log("despues " + array[i] + " " + array[minimo]);

}
console.log(array);
*/

//insertion sort
/*
tomaremos un
*/
/*
let j;
for (let i = 0; i < arr.length; i++) {
    j = i + 1;
    if (arr[i] > arr[j]) {
        console.log("j-1 " + arr[j - 1] + " > " + "j " + arr[j]);
        while (arr[j - 1] > arr[j]) { // 4 - 3 -> 8 > 3// 3 - 2 - > 6 > 3 // 2 - 1 - > 5 > 3 // 1 - 0 // 2 > 3 no entra
            console.log("atnes " + arr);
            // 5 , 2
            let aux = arr[j];
            arr[j] = arr[j - 1];
            arr[j - 1] = aux;
            console.log("j " + arr[j] + " j-1 " + arr[j - 1]);
            //2, 5
            console.log("despues " + arr);
            j--;
            console.log(j);
        }
    }
}


console.log(arr);
*/

// merge sort
/*
function dividir(array) {
    let parte1 = [], parte2 = [];

    if (array.length == 1) {
        return array;
    }

    parte1 = dividir(array.slice(0, (array.length / 2)));
    parte2 = dividir(array.slice((array.length / 2)));


    return merge(parte1, parte2);
}

function merge(parte1, parte2) {

    let i = 0, j = 0;
    let arr = [];
    while (i < parte1.length && j < parte2.length) {
        if (parte1[i] > parte2[j]) {
            arr.push(parte2[j]);
            j++;
        } else {
            arr.push(parte1[i]);
            i++;
        }
    }

    //sobrantes en ambas parte

    while (i < parte1.length) {
        arr.push(parte1[i]);
        i++;
    }

    while (j < parte2.length) {
        arr.push(parte2[j]);
        j++;
    }
    return arr;

}

console.log(dividir(array));
*/
