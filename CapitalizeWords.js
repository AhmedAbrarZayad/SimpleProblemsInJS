function capitalizeWords(str) {
    let result = '';
    let capitalizeNext = true; 
    
    for (let i = 0; i < str.length; i++) {
        let currentChar = str[i];
        
        if (capitalizeNext && currentChar !== ' ') {
            result += currentChar.toUpperCase();
            capitalizeNext = false;
        } else {
            result += currentChar;
        }
        
        if (currentChar === ' ') {
            capitalizeNext = true;
        }
    }
    
    return result;
}

console.log(capitalizeWords("hello world"));
console.log(capitalizeWords("javascript programming"));
console.log(capitalizeWords("the quick brown fox"));
console.log(capitalizeWords("a"));
