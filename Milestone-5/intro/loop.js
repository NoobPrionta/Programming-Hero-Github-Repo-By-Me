const employee ={
    name :'John Doe',
    age : 30,
    job : 'Developer',
}

for (const key in employee){
    const value = employee[key];
    console.log(key,value);
}