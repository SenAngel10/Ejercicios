
// function printsN(n, action) {

//     for (let i = 0; i < n; i++) {
//         action(i);
//     }
// }

// printsN(5, console.log);

const nums = [1, 2, 3, 4, 5, 6];

//quedate con lo que cimplem (regresa un array nuevo)
console.log(nums.filter(n => n % 2 == 0));
//tranforma cada elemento (mismo tramano, nuevo array)
console.log(nums.map(n => n * n));

//combina todo en 1 solo valor (numero, objeto, string, etc)

console.log(nums.reduce((acumulador, current) => acumulador + current, 0));

// function sumar(acumulador, current) {
//     return acumulador + current;
// }

// console.log(nums.reduce(sumar, 0));

//existe algun que cumpla? (||)
console.log(nums.some(n => n > 5));
//todos cumplen? (&&)
console.log(nums.every(n => n > 5));
//dame el primer elemento que cumpla
console.log(nums.find(n => n > 4))

num2 = [[1, 2, 4], [5, 6], [67]];

function flattening(num) {

    const arr = num.reduce(
        (acc, num) => {
            const merge = acc.concat(num);
            return merge;
        }
    );

    return arr;
}

console.log(flattening(num2));

//console.log(num2.reduce((acc, num) => { const merge = acc.concat(num); return merge }));

function loop(value, testFunction, updateFunction, bodyFunction) {

    let current = value; //1
    let suma = 0; // 0
    while (testFunction(current)) { //1 <= 10
        suma = bodyFunction(suma, current); // (0,1) 
        current = updateFunction(current);
    }
    console.log(suma);

}

loop(1, (n) => n < 5, (n) => n + 1, (suma, n) => { return suma = suma + n });

let array3 = [1, 2, 3, 4, 5, 6, 7];

console.log(array3.every(n => n < 10));

function everyOwn(array, test) {
    for (let i = 0; i < array.length; i++) {
        if (!test(array[i])) {
            return false;
        }
    }
    return true;

}

console.log(everyOwn(array3, n => n < 10));