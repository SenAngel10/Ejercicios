const canMax = 64;
//creacion del  arreglo de dimensional
const filas = 8;
const columnas = 4;
const matriz = new Array(filas);
for (let i = 0; i < filas; i++) {
    matriz[i] = new Array(columnas);
}
//creacion del inventario de matriz, con objetos vacios
function crearInventario() {
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            if (matriz[i][j] == undefined) {
                matriz[i][j] = { item: null, cantidad: 0 };
            }
        }
    }
    return matriz;
}
//creamos el inventario desde el principio
crearInventario()

//llemanos la posicion 2x2
matriz[2][2] = { item: "a", cantidad: 1 };
matriz[2][3] = { item: "a", cantidad: 1 };

//buscamos el item
function buscarItem(item) {
    let posicion = [];
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            if ((matriz[i][j].item == item) && matriz[i][j].cantidad < canMax) {
                posicion.push({ i: i, j: j });
            }
        }
    }
    if (posicion.length != 0) {
        console.log(posicion);
        return posicion;
    } else {
        return null;
    }
    // console.log(Object.values(posicion));
}

//console.log(buscarItem(matriz[2][2].item));

function agregarNuevo(item, cantidad) {
    let cantidadRestante = cantidad;
    //rellenamos objetos existentes
    let busqueda = buscarItem(item);
    if (busqueda != null) {
        cantidadRestante = actualizarObjeto(busqueda, cantidadRestante);
    }
    let mete, creadoStack;
    while (cantidadRestante > 0) {
        //agregarmos un item nuevos
        creadoStack = false;
        for (let i = 0; i < filas; i++) {
            for (let j = 0; j < columnas; j++) {
                //hay algun item existente en ese slot
                if ((matriz[i][j].item == null)) {
                    //si no existe
                    mete = Math.min(cantidadRestante, canMax);
                    matriz[i][j].item = item;
                    matriz[i][j].cantidad = mete;

                    cantidadRestante = cantidadRestante - mete;

                    creadoStack = true;
                    break;
                }
            }
            if (creadoStack == true) {
                break;
            }
        }
        if (creadoStack == false) {
            console.log("inventario Lleno");
            break;
        }
    }
}



function actualizarObjeto(objeto, cantidadNueva) {
    let posiciones, mete;
    while (objeto.length > 0 && cantidadNueva > 0) {
        posiciones = objeto.pop();
        //llenado del arreglo
        let espacioDisponible = canMax - matriz[posiciones.i][posiciones.j].cantidad;

        // 108, 62
        mete = Math.min(cantidadNueva, espacioDisponible);

        matriz[posiciones.i][posiciones.j].cantidad += mete;


        cantidadNueva = cantidadNueva - mete;
    }

    return cantidadNueva;

    // console.log(matriz[objeto.i][objeto.j].cantidad);
}


agregarNuevo("arma", 1);
agregarNuevo("pociones", 1);
agregarNuevo("curatias", 1);
agregarNuevo("ether", 1);
agregarNuevo("a", 1);
agregarNuevo("a", 804);


console.log(matriz);
//matriz[i][j] = { objeto: null, cantidad: 0 };

// let prueba = {}
// if (Object.keys(matriz).length == 0) {
//     console.log("vacio");
// } else {
//     console.log(" no vacio");
// }

// matriz[2][3] = { item: "pepe", cantidad: 1 }
// if (matriz[2][3] == undefined) {
//     console.log("esta vacia");
// } else {
//     console.log(matriz[2][3].item);
//     console.log(matriz[2][3].cantidad);

// }


// console.log(matriz[2][3]);

// console.log(matriz);

