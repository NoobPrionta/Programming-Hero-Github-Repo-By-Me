const king = {
    name: 'king',
    age: 30,
    job: 'Developer',
}
// Object.freeze(king); // it will freeze the king object, so we cannot change any property of the king object
Object.seal(king); // it will seal the king object, so we cannot add or delete any property of the king object, but we can change the value of the existing properties of the king object
delete king.age; // it will delete the age property from the king object
delete king.job; // it will delete the job property from the king object
king.queen = 'Queen'; // it will add the queen property to the king object
king.name = 'Prionta Saha'; // it will change the name property of the king object  
console.log(king);