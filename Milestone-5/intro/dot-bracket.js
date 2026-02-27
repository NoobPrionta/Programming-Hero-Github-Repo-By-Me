const name = {
    firstName : 'Prionta',
    lastName : 'Saha',
    Address : 'Dhaka',
    1 : 'Bangladesh',
    2 : 'India',
    3 : 'Pakistan',
}

name.bow = 'Bow'; // it will add the bow property to the name object

//dot notation
// console.log(name.firstName); // it  will print
// console.log(name.1); // it will print because we are using bracket notation to access the property with a numeric key that has leading zeros

//bracket notation 
console.log(name['firstName']); //this will print
console.log(name['1']);//this will print 


