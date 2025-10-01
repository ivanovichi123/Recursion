//Fibonacci iteratively
function fibs(length) {
    let theArray = [];
    let current = 0;
    let previous = 0;
    let newNumber = 0;
    for (let i = 0; i < length; i++) {
        if (i >= 2) {
            current = theArray[i - 1];
            previous = theArray[i - 2];
            newNumber = current + previous;
            theArray.push(newNumber);
        } else {
            theArray.push(i);
        }
    }
    return theArray;
}
console.log(fibs(8));

function fibsRec(length) {
    if (length <= 1) {
        return [0];
    }
    if (length === 2) {
        return [0, 1];
    }
    let prev = fibsRec(length - 1);
    return [...prev, prev[prev.length - 1] + prev[prev.length - 2]];
}

console.log(fibsRec(8));