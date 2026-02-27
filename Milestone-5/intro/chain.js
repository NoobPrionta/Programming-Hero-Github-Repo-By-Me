const name = {
    firstName : 'Prionta',
    lastName : 'Saha',
    Address : {
        city : 'Dhaka',
        country : 'Bangladesh',
        division:{
            zela : 'Gazipur',
            upazila : 'Sreepur',
        }
    },
    1 : 'Bangladesh',
    2 : 'India',
    3 : 'Pakistan',
}

console.log(name.Address.division.zela); // it will print the zela property of the division object which is a property of the Address object in the name object