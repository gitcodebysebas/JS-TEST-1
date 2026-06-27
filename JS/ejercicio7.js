// Completa la función que tomando dos números como argumento devuelva el más alto.


function getMaxNumber(numberOne , numberTwo) {
    return Math.max(numberOne, numberTwo);
}

function getMaxNumber(numberOne, numberTwo){
    if (numberOne > numberTwo) {
        return numberOne;
    } else {
        return numberTwo;
    }
}

console.log(getMaxNumber (10, 15))
console.log(getMaxNumber (1000, 20))