// Valores únicos: Crea una función que reciba por parámetro un
// array y compruebe si existen elementos duplicados, en caso
// que existan los elimina para retornar un array sin los 
// elementos duplicados. Puedes usar este array para probar 
// tu función: pista (cuando eliminamos algo de un array, 
// su longitud se verá afectada)

const duplicates = [
    'sushi',
    'pizza',
    'burger',
    'potatoe',
    'pasta',
    'ice-cream',
    'pizza',
    'chicken',
    'onion rings',
    'pasta',
    'soda'
];
function removeDuplicates(param) {
    const uniqueElemnts = [];
    for (let i = 0; i < param.length; i++){
        if (!uniqueElemnts.includes(param[i])) {
            uniqueElemnts.push(param[i]);
        }
    }
    return uniqueElemnts;
}

const result = removeDuplicates(duplicates);
console.log(result);

