let productsInCart = [];
const parentElement = document.querySelector('#buyItems');
const cartSumPrice = document.querySelector('.sum-prices');
const products = document.querySelectorAll('.product-gallery .product-card');

//Tally price to display in cart items
const countTheSumPrice= function(){
    let sumPrice = 0;
    productsInCart.forEach(product =>{
        sumPrice += product.price;
    });
    return sumPrice;
}

//Change HTML to update cart display
const updateShoppingCartHTML = function(){
    if(productsInCart.length > 0){
        let result = productsInCart.map(product => {
            return `
                <div class="product-card"> 
                    <h3 class="productName">${product.name}</h3>
                    <p class="price">$${product.price.toFixed(2)}</p><span>
                        <button class="btn-add" data-product-id=${product.id}>+</button>
                        <span class="product-amount">${product.count}</span>
                        <button class="btn-sub" data-product-id=${product.id}>-</button>
                </div>
                `
        });
        parentElement.innerHTML = result.join('');
        document.querySelector('.checkout').classList.remove('hidden');
        cartSumPrice.innerHTML = '$' + countTheSumPrice().toFixed(2);
    }
    else{
        document.querySelector('.checkout').classList.add('hidden');
        parentElement.innerHTML = '<h4 class="empty">Your cart is empty</h4>';
        cartSumPrice.innerHTML = '';
    }
}

//Update individual items in cart
function updateProductsInCart(product) {
    for(let i=0; i < productsInCart.length; i++){
        if(productsInCart[i].id == product.id){
            productsInCart[i].count += 1;
            productsInCart[i].price = productsInCart[i].basePrice * productsInCart[i].count
            return;
        }
    }
    productsInCart.push(product);
}

products.forEach(product => {
    product.addEventListener('click', (e) => {
        if (e.target.classList.contains('addToCart')) {
            const productID = e.target.dataset.productId;
            const productName = product.querySelector('.productName').innerHTML;
            const productPrice = product.querySelector('.price').innerHTML;
            let productToCart = {
                name: productName,
                id: productID,
                count: 1,
                price: +productPrice,
                basePrice: +productPrice
            }
            updateProductsInCart(productToCart);
            updateShoppingCartHTML();
        }
    });
});

// Following code updates amount of items in cart when cart buttons are pressed
parentElement.addEventListener('click', (e) => {
    const isPlusButton = e.target.classList.contains('btn-add');
    const isMinusButton = e.target.classList.contains('btn-sub');
    if(isPlusButton  || isMinusButton){
        for(let i= 0; i < productsInCart.length; i++){
            if(productsInCart[i].id === e.target.dataset.productId){
                if(isPlusButton){
                    productsInCart[i].count += 1;
                }
                else if(isMinusButton){
                    productsInCart[i].count -= 1;
                }
                productsInCart[i].price = productsInCart[i].basePrice * productsInCart[i].count;
            }
            if(productsInCart[i].count <= 0){
                productsInCart.splice(i, 1);
            }
        }
        updateShoppingCartHTML();
    }
});