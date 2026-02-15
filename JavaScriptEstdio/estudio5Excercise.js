class Vec {

    #length;
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    plus(a, b) {
        this.x = this.x + a;
        this.y = this.y + b;

        return `(${this.x}, ${this.y})`;
    }

    minus(a, b) {
        this.x = this.x - a;
        this.y = this.y - b;

        return `(${this.x}, ${this.y})`;

    }

    get length() {
        this.#length = Math.sqrt(Math.pow(this.x, 2) + Math.pow(this.y, 2));
        return this.#length;
    }
}

let vector = new Vec(1, 2);

console.log(vector.plus(5, 5));

console.log(vector.length);

class Group {

    constructor() {
        this.array = [];
    }

    add(element) {
        let esta = false;
        for (let i = 0; i < this.array.length; i++) {
            if (this.array[i] === element) {
                esta = true;
            }
        }
        if (!esta) {
            this.array.push(element);
        }
    }
    delete(element) {
        let j;
        for (let i = 0; i < this.array.length; i++) {
            if (this.array[i] === element) {
                j = i;
                while (j != this.array.lastIndexOf()) {
                    this.array[i] = this.array[j + 1];
                    // console.log(j);
                    i++;
                }
            }
            if (this.array.lastIndexOf(undefined)) {
                this.array.pop();
            }
        }
    }
    has(element) {
        for (let i = 0; i < this.array.length; i++) {
            if (this.array[i] === element) {
                console.log(`esta ${this.array[i]}`);
                break;
            }
        }
    }

    print() {
        console.log(this.array);
    }
}

let group = new Group();

group.add(3);
group.add(3);
group.add(2);

group.has(3);
group.has(2);
group.print();

group.delete(2);
group.print();
group.has(2);
group.add(5);

group.print();
