const price = 4000;
if(price >=5000){
    const discount = price * 10/100;
    const payAmount = price - discount;
    console.log (payAmount);
}
else{
    console.log('you will not got any discount')
}