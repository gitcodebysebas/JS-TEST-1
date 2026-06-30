// Crea una función llamada findArrayIndex que reciba como parametros un array de 
// textos y un texto y devuelve la posición del array cuando el valor del array sea 
// igual al valor del texto que enviaste como parametro.

// Haz varios ejemplos y compruebalos.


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

console.log("Posición de 'Luke':", findArrayIndex(mainCharacters, "Luke")); // 0
console.log("Posición de 'Leia':", findArrayIndex(mainCharacters, "Leia")); 
console.log("Posición de 'Rey':", findArrayIndex(mainCharacters, "Rey"));
console.log("Posición de 'Obi-Wan':", findArrayIndex(mainCharacters, "Obi-Wan"));