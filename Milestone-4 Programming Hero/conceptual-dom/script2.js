const buyBtn = document.querySelectorAll('.buy-btn');
const countProduct = document.getElementById('count');
let count =0;

buyBtn.forEach(btn =>{
    btn.addEventListener('click',function(){
        count++;
        countProduct.innerText= count;
    })
})

const addToCartBtn =document.querySelectorAll('.add-to-cart-btn');

addToCartBtn.forEach(btn=>{
    btn.addEventListener('click',function(e){
        const card = e.target.closest('.product');
        console.log(card);
    })
})