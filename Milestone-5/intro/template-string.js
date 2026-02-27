// const name = 'Prionta';
// const price = '2550tk';
// const description = `This is me ${name} ${price}`

function getCardHTML (name,price,description){
    const div =`<div class="card">
    <h2>${name} Saha</h2>
    <p>${price}</p>
    <p>${description}</p>
    </div>`;
    console.log(div);
}
getCardHTML('Prionta','2550tk','This is me');