function fizzBuzz (x) {
    for(let i = 1; i <=x; i++) {
        if (i === 0 || i === 100) {
            console.log("ERROR");
        } else if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else {
            console.log(i);
        }
    }
}

fizzBuzz(16)


// Given a string
// Return the lowercase letter AND the number of times it occurs
// 
// 
// 
// 
// 
// 

function letterOccurance(word) {
if (typeof word !== "string") {
    console.log("ERROR")
    return;
}

const alpha = "abcdefghijklmnopqrstuvwxyz";

for (const letter of word) {
    if (!alpha.includes(letter.toLowerCase())){ 
        console.log("ERROR");
        return;
    }
}

let countedLetter = {};

for(let letter of word) {
    let lowerCase = letter.toLowerCase();
    if(countedLetter[lowerCase] !== undefined) {
        countedLetter[lowerCase]++;
    } else {
        countedLetter[lowerCase] = 1;
    }
}
return countedLetter;
}

console.log(letterOccurance("Lollipop"));