// Dati due array in ingresso ad una funzione ritornare un nuovo array che 
// rappresenti l'intersezione tra i due.
// Esempi:
// intersect([1,2,3], [2,3,4]) -> [2,3]
// intersect([], [1,2,3]) -> []
// intersect([1,2], [1,2]) -> [1,2]

let first = [1,2,3];
let second = [2,3,4];
let third = [];
let forth = [1,2,3];
let fifth = [1,2];
let sixth = [1,2];

function intersect (arr1, arr2) {
    let intersection = [];
    for (let i = 0; i < arr1.length; i++) {
        for (let n = 0; n < arr2.length; n++) {
            if (arr2[n] == arr1[i]){
                intersection.push(arr2[n])
            }
        }
    }
    return intersection;
};

console.log(intersect(first, second));
console.log(intersect(third, forth));
console.log(intersect(fifth, sixth));