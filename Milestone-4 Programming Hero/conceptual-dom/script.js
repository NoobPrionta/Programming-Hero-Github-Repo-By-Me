

// const mainText = document.getElementById("mainTitle");
// const mainText = document.querySelector("#mainTitle");
// console.log(mainText);
// console.log(mainText.innerText= "Hello Developer")


// const listItems = document.getElementsByClassName("list-item");
// console.log(listItems[0]);
// console.log(listItems[2].innerText = "Hello Dip");

// const mainDiv = document.querySelector("#mainDiv")
// console.log(mainDiv.children[1]);

// const img = document.querySelector('img');
// console.log(img);
// img.setAttribute('alt','prionta.jpg')


const listItems = document.getElementsByClassName("list-item");
for(let list of listItems){
    list.style.color = 'red';
}

const btn = document.getElementById('btn');

const countText = document.getElementById('count');

btn.addEventListener('click',function(){
    let currentCount = parseInt(countText.innerText);
    currentCount=currentCount+1;
    countText.innerText = currentCount
})

const wishListBtns = document.querySelectorAll('.wishlist-btn-card');

let count =0;

wishListBtns.forEach(btn => {
    btn.addEventListener('click',function(){
        let wishCount = (document.getElementById('wish-count'));

         count++
        wishCount.innerText=count;
    })
})

const buttons = document.querySelectorAll('.add-to-cart-btn');

let cart = [];

buttons.forEach(btn=>{
    btn.addEventListener('click',function(e){
         const card = e.target.closest('.product-cart')
        const ProductName = card.querySelector('.product-name').textContent;
        const price = card.parseInt(card.querySelector('.product-price').textContent);
        const category = card.querySelector('.category-name').textContent;

        const product = {
            name : ProductName,
            productPrice : price,
            productCategory : category,
            quantity :1,
        }
        addToCart(product);
    })
})

function addToCart(product){
     const existingItem = cart.find(item => item.name == product.Product.name);
     if(existingItem){
        existingItem.quantity++;
     }else{
        cart.push(product)
     }
}

const cartItemsDiv = document.getElementById ('cartItems')

function updateCart(){
    cartItemsDiv.innerHTML ='';

}
//9 number cls e ase conceptual er
