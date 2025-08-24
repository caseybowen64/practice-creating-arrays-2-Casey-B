//Array Practice

//establishing a new 7 size array with "Hello" at each index
let newArray = Array(7).fill("Hello");
console.log(newArray);

//altering the array to say "Hi" for indecies 2 through 4
let changedArray = newArray.fill("Hi", 2, 5);
console.log(changedArray);

//using a for loop to populate an array
let forLoopArray = Array(5);
console.log(forLoopArray);
for (let i = 0; i < forLoopArray.length; i++) {
    forLoopArray[i] = i*10;
}
//printing array
console.log(forLoopArray);