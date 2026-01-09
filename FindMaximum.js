function findMaximum(arr) {
    if (arr.length === 0) {
        return undefined;
    }
    
    let max = arr[0];
    
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    
    return max;
}

console.log(findMaximum([5, 1, 9, 3]));
console.log(findMaximum([10, 25, 3, 100, 50]));
console.log(findMaximum([-5, -1, -9, -3]));
console.log(findMaximum([42]));
