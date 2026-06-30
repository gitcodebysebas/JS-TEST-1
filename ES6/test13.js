// Usando la función anterior beneficiate de poder conocer el indice del array 
// para crear una función llamada removeItem que pasandole un array y un texto 
// como parametros (los mismos parametros que en el anterior ejercicio) llame a 
// la función anteriormente creada findArrayIndex y obten el indice para 
// posteriormente usar la función de javascript .splice() para eliminar el 
// elemento del array.

// Finalmente retorna el array.

// De nuevo haz varios ejemplos para practicar y comprueba que funcionan 
// correctamente.

const mainCharacters = [
    "Luke",
    "Leia",
    "Han Solo",
    "Chewbacca",
    "Rey",
    "Anakin",
    "Obi-Wan",
];

function findArrayIndex(array, text) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === text) {
            return i;
        }
    }
    return -1;
}

// 2. Creamos la nueva función removeItem
function removeItem(array, text) {
    // Llamamos a la función anterior para obtener el índice
    const index = findArrayIndex(array, text);

    // Si el índice es diferente de -1, significa que el elemento sí existe
    if (index !== -1) {
        // .splice() recibe: (posición desde donde empezar, cuántos elementos borrar)
        array.splice(index, 1);
    } else {
        console.log(`⚠️ El elemento "${text}" no se encontró en el array.`);
    }

    // Finalmente retornamos el array modificado
    return array;
}

console.log("Array original:", mainCharacters);
console.log("Eliminando 'Rey':", removeItem(mainCharacters, "Rey"));
console.log("Array después de eliminar 'Rey':", mainCharacters);
console.log("Intentando eliminar 'Yoda':", removeItem(mainCharacters, "Yoda")); 