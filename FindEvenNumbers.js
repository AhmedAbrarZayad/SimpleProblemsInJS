function findEvenNumbers(arr) {
    let evenNumbers = [];
    
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evenNumbers.push(arr[i]);
        }
    }
    
    return evenNumbers;
}

console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log(findEvenNumbers([10, 15, 20, 25, 30]));
console.log(findEvenNumbers([1, 3, 5, 7]));
console.log(findEvenNumbers([0, 2, 4, 6, 8]));
