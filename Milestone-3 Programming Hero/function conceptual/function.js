// function blenderMachine(fruit){
    // Your logic
    // console.log("ami fol theke juice banai", fruit);
// }
// blenderMachine("mango");

// let num1= 50;
// let num2= 30;


function checkEvenNumber(num1, num2){
    let sum = num1 + num2;
    if(sum %2 == 0){
        console.log("Yes this is a even number");
        console.log("I do something");
    }
    else{
        console.log("This is not an even number");
    }
}

// checkEvenNumber(50,100);


//return

function sumTwoNumber(num1,num2){
    let sum = num1+num2;
    let result = sum * 5;
    // console.log(result);
    if(result %2 ===0){
        return result;
    }
    else{
        return "sorry the output is not an even number";
    }
}
// let result =sumTwoNumber(5,10);
// console.log(result);


function objectPropertyCount(obj){
    console.log(obj);
    let count = Object.keys(obj).length;
    console.log(count);
}
objectPropertyCount({name:"Uthso",age: 25, roll:25});