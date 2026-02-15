//estructura de datos

function speak(line) {
    console.log(`the ${this.type} rabbit says '${line}'`);
}

function speak2(line) {
    console.log(`the ${this.type} rabbit says '${line} in the ${this.place}'`);
}

let whiteRabbit = {
    type: "White",
    speak
};


let hungryRabbit = {
    type: "Hungry",
    speak
};

let sadRabbit = {
    type: "Hungry",
    place: "bathroom",
    speak2
};


whiteRabbit.speak("ohhh!, soy demasiado blanco");

hungryRabbit.speak("tengo demasiada hambre weoon");

sadRabbit.type = "sadly";

console.log(sadRabbit.type);

sadRabbit.speak2("soy un conejo triste");

speak.call(whiteRabbit, "Hungry");
speak2.call(sadRabbit, "estoy demasiado triste", "bathroom");

let finder = {
    find(array) {
        return array.some(v => v == this.value);
    },
    value: 5
};
console.log(finder.find([4, 5]));
// → true

//Prototypes

let empty = {};
console.log(empty.toString);
// → function toString()…{}
console.log(empty.toString());
// → [object Object]

//crearemos un prototipo

let protoRabbit = {
    speak(line) {
        console.log(`the ${this.type} rabbit says '${line}'`);
    },
    speak2(line) {
        console.log(`the ${this.type} rabbit says '${line}' ${this.place}`);
    }
};

let blackRabbit = Object.create(protoRabbit);

blackRabbit.type = "black";
blackRabbit.place = "leaving"
blackRabbit.speak2("I am fear and darkness");

//class

//contructor de tipo prototipo
function makeRabbit(type) {
    let rabbit = Object.create(protoRabbit);
    rabbit.type = type;
    return rabbit;
}

//class
class Rabbit {
    constructor(type, place) {
        this.type = type;
        this.place = place;
    }
    speak3(line) {
        console.log(`The ${this.type} rabbit says '${line}' ${this.place}`);
    }
}

let killerRabbit = new Rabbit("killer", "kitchen");

console.log(killerRabbit.speak3("soy asesino"));
// console.log(Object.getPrototypeOf(Rabbit) ==
//     Function.prototype);
// // → true
// console.log(Object.getPrototypeOf(killerRabbit) ==
//     Rabbit.prototype);
// // → true
class Particle {
    speed = 0;
    constructor(position) {
        this.position = position;
    }
}

let object = new class {
    getWord() {
        return "hello";
    }
};
console.log(object.getWord());
// → hello

//private properties
class RandomSource {
    #max;

    constructor(max) {
        this.#max = max;
    }

    getNumber() {
        return Math.floor(Math.random() * this.#max);
    }
}

let secreto = new RandomSource(10);

console.log(secreto.getNumber());

class SecretiveObject {
    #getSecret() {
        return "I ate all the plums";
    }
    interrogate() {
        let shallISayIt = this.#getSecret();
        return "never";
    }
}
let secret = new SecretiveObject();

console.log(secret.interrogate());


//overriding derived properties

Rabbit.prototype.teeth = "small";

console.log(killerRabbit.teeth);

killerRabbit.teeth = "long, sharp, and bloody";
console.log(killerRabbit.teeth);

let basicRabbit = new Rabbit("basic", "leaving");

basicRabbit.teeth = "small";
console.log(basicRabbit.teeth);
console.log(Rabbit.prototype.teeth);

//maps

//son maps pero no es bueno hacero con prototipos, simplificacion de prototipos y objetos para hacer maps
let ages = {
    Boris: 39,
    Liang: 22,
    Julia: 62
};

console.log(`Julia is ${ages["Julia"]}`);

console.log(`Julia is ${ages.Julia}`);

console.log("Is jack's age know", "Jack" in ages);

console.log("Is jack's age know", "Liang" in ages);
//no esta en ages directamente, pero si esta en el prototype 
console.log("Is toString's age know?", "toString" in ages);
//por eso java nos ayuda con esto cuando hacemos lo siguiente

let edades = new Map();

edades.set("Boris", 39);
edades.set("Liang", 22);
edades.set("Julia", 62);

console.log(`Julia is ${edades.get("Julia")}`);

console.log("Is Jack's age know?", edades.has("Jack"));
//no esta por que map esta al nivel de un prototype
console.log(edades.has("toString"));

//tener cuidado a la hora de usa
console.log(Object.hasOwn({ x: 1 }, "x"));
// → true
console.log(Object.hasOwn({ x: 1 }, "toString"));
// → false


//polimorfismo

Rabbit.prototype.toString = function () {
    return `a ${this.type} rabbit`;
};

console.log(String(killerRabbit));

//getters
//objeto
let varyingSize = {
    //metodo get
    get size() {
        return Math.floor(Math.random() * 100);
    }
};

console.log(varyingSize.size);
console.log(varyingSize.size);

//setters
console.log("setters");
class Temperature {
    //este es el constructor
    constructor(celsius) {
        this.celsius = celsius;
    }
    //obtenemos el valor que le pasamos desde el contructor
    get fahrenheitget() {
        return this.celsius * 1.8 + 32;
    }
    //pasamos el valor y lo gurdamos como el nuevo celsius
    set fahrenheitset(value) {
        this.celsius = (value - 32) / 1.8;
    }

    static fromFahrenheitstatic(value) {
        return new Temperature((value - 32) / 1.8);
    }
}

let temp = new Temperature(22);


console.log(temp.celsius);
//get o set o cualquiera que no tenga static se pueden llamar desde las instancias
console.log(temp.fahrenheitget);
console.log(temp.celsius);
temp.fahrenheitset = 86;

console.log(temp.fahrenheitget);

console.log(temp.celsius);
//es un metodo estatico que solo se puede llamar por medio de la clase
console.log(Temperature.fromFahrenheitstatic(90));

//creo una instancia que va a conectarse con la clase entonces por eso puedo usar sus metodos 
let boil = Temperature.fromFahrenheitstatic(212);

console.log(boil.celsius)


//symbol

//es una forma de usar palabras resservadas una llave unica 

let sym = Symbol("name");
console.log(sym == Symbol("name"));//son cosas diferentes

//declaracion de un symbol lo pasa directamente a String
let sum = Symbol();

//se puede cambiar dentro  de un objeto
let symbolPrototype = {
    [sum]: 11,
    sum: 1
};
//vemos que se queda con 11
console.log(symbolPrototype[sum]);

//se cambia el valor
symbolPrototype[sum] = 10;

//declaracion directa al prototipo, no se puede en variables normales
Rabbit.prototype[sym] = 55;
//llamar a un type symbol
console.log(killerRabbit[sym]);
//imprimimos el nuevo valor de sum
console.log(symbolPrototype[sum]);

const length = Symbol("length");

Array.prototype[length] = 0;

console.log([1, 2].length);

console.log([1, 2][length]);

console.log(symbolPrototype.sum, symbolPrototype[sum]);

//iterator interface

let okIterator = "OK"[Symbol.iterator]();

console.log(okIterator.next());
console.log(okIterator.next());
console.log(okIterator.next());

//ejemplo de una estrucutra de datos iterable

class List {
    constructor(value, rest) {
        this.value = value;
        this.rest = rest;
    }

    get length() {
        let count = 1;

        if (this.rest !== null) {
            count = count + this.rest.length;
        }
        return count;
    }

    static fromArray(array) {
        let result = null;

        for (let i = array.length - 1; i >= 0; i--) {
            result = new this(array[i], result);
        }
        return result;
    }
}

class ListIterator {
    constructor(list) {
        this.list = list;
    }
    next() {
        if (this.list == null) {
            return {
                done: true
            };
        }

        let value = this.list.value;
        this.list = this.list.rest;

        return {
            value,
            done: false
        };
    }
}

List.prototype[Symbol.iterator] = function () {
    return new ListIterator(this);
};

let list = List.fromArray([1, 3, 4]);

for (let element of list) {
    console.log(element);
}


//inheritance

class lengthList extends List {
    #length;

    constructor(value, rest) {
        super(value, rest);
        this.#length = super.length;
    }

    get length() {
        return this.#length;
    }
}

console.log(lengthList.fromArray([1, 2, 3]).length);

