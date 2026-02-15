// let list = {
//     value: 1,
//     referencia: {
//         value: 2,
//         referencia: {
//             value: 3,
//             referencia: null
//         }
//     }
// }

// let list2 = {
//     value: 0,
//     referencia: list
// }

// console.log(list.referencia.referencia.referencia);
// console.log(list2);

// console.log(list2.referencia);

/*
arrayToList = (array) => {

    let list = null;
    for (let i = array.length - 1; i >= 0; i--) {
        list = {
            number: array[i],
            referencia: list
        };
    }

    return list;

};

listToArray = (list) => {

    let arr = [];

    for (let node = list; node; node = node.referencia) {
        arr.push(node.number);
    }
    return arr;
};

prepend = (element, list) => {
    return { element, list: list };
};

nth = (list, n) => {
    if (!list) {
        return undefined;
    } else if (n == 0) {
        return list.number;
    } else {
        return nth(list.referencia, n - 1);
    }
};

console.log(arrayToList([10, 20, 30]));

console.log(listToArray(arrayToList([10, 20, 30])));

console.log(prepend(10, prepend(20, null)));

console.log(nth(arrayToList([10, 20, 30]), 2));

*/

function deepEqual(thing1, thing2) {

    //si son exactamente el mismo valor o la misma referencia
    if (thing1 === thing2) {
        return true;
    }

    //si alguno no es un objeto o (null/undifined) ya no puede ser deepequal
    if (thing1 == null || typeof thing1 != 'object' || thing2 == null || typeof thing2 != 'object') {
        return false;
    }

    //comparamos llaves
    let keysA = Object.keys(thing1);
    let keysB = Object.keys(thing2);

    if (keysA.length != keysB.length) {
        return false;
    }

    for (let i = 0; i < keysA.length; i++) {

        const key = keysA[i];

        //encontrada
        let encontrada = false;

        //se recorrera toda la llave en todo keysB

        for (let j = 0; j < keysB.length; j++) {
            if (key === keysB[j]) {
                encontrada = true;
                break;
            }
        }

        if (!encontrada) {
            return false;
        }

        //comaprar valores recursivamente
        const iguales = deepEqual(thing1[key], thing2[key]);

        if (!iguales) {
            return false;
        }
    }

    return true;
}

let obj1 = { value: { is: 'an' }, obj2: 2 };

console.log(deepEqual(obj1, obj1));


console.log(deepEqual(obj1, { here: 1, object: 2 }));

console.log(deepEqual(obj1, { value: { is: 'an' }, obj2: 2 }));
