//reversion an array

reverseArray = (array) => {

    let arrReverse = [];
    let j = array.length - 1;
    for (let i = 0; i < array.length; i++) {
        // console.log(j);
        if (j >= 0) {
            arrReverse[i] = array[j];
        }
        j--;
    }
    return arrReverse;
};

reverseArrayInPlace = (array) => {
    let j = array.length - 1;
    let aux;

    for (let i = 0; i < array.length; i++) {
        if (j > i) {
            aux = array[i];
            // console.log(aux = array[i]);
            array[i] = array[j];
            // console.log(array[i] = array[j]);
            array[j] = aux;
            // console.log(array[j] = aux);

        }
        j--;
    }

    return array;
}

let arr1 = [3, 5, 6, 7, 8, 9, 10, 12];

console.log(arr1);

console.log(reverseArray(arr1));

console.log(reverseArrayInPlace(arr1));

