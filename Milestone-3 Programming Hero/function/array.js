// Objective:Write a function to give me the sum of all numbers in an array



function sumOfNumbers(numbers){
    let sum=0;
    for(const number of numbers){
        console.log(number);
        sum=sum+number;
    }
    return sum;
}
const numbs =[54,34,562,44,4];
const sum = sumOfNumbers(numbs);
console.log("Sum of numbers is", sum);