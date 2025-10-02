// this is for active class in navbar
const navLists = document.querySelectorAll('.nav-lis');

navLists.forEach(navList => {
  navList.addEventListener('click', () => {
    document.querySelector('.active')?.classList.remove('active');
    navList.classList.add('active');
  });
});
// end for active class in navbar //


// this is for swiper section
var swiper = new Swiper(".mySwiper", {
  navigation: {
    nextEl: ".next-button",
    prevEl: ".prev-button",
  },
});
// this is the end for swiper section    



// this is for cart-box

const cartIcon = document.querySelector('.cart');
const cartBox = document.querySelector('.cart-box');
const closeBtn = document.querySelector('.close');
const closeBt = document.querySelector('.close-btn');


cartIcon.addEventListener('click', () => {
  cartBox.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
  cartBox.style.display = 'none';
});

closeBt.addEventListener('click', () => {
  cartBox.style.display = 'none';
});

// this is the end for cart-box


let listProductHTML = document.querySelector('.listProduct');
let listCartHTML = document.querySelector('.cart-items');
let iconCartNumber = document.querySelector('.number');
const totalPrice = document.querySelector('.totalPrice');


let listProducts = [];
let carts = [];

const updateTotals = () =>{
if(carts.length > 0){
  let totPrice = 0;
  document.querySelectorAll('.cart-item').forEach(item =>{
    const price = parseFloat(item.querySelector('.itemPrice').textContent.replace('$',''));

    totPrice += price
  });
  totalPrice.textContent= `Total : $${totPrice.toFixed(2)}`
}
else{
  totalPrice.textContent = `Total :$00.00`
}
}


const addDatatoHTML = () => {
  listProductHTML.innerHTML = '';
  if (listProducts.length > 0) {
    listProducts.forEach(product => {
      let newProduct = document.createElement('div');
      newProduct.classList.add('food-item');
      newProduct.dataset.id = product.id;
      newProduct.innerHTML = `
                        <img src="${product.image}" alt="burger" height="250px" width="250px">
                        <h3
                            style="font-family: 'Poppins', sans-serif; font-size: 25px; text-align: center; font-weight: 700; ">${product.name}</h3>
                        <div class="price"style="font-family: 'Poppins', sans-serif; font-size: 20px; text-align: center;   color: #F2BD12;">$${product.price}</div>
                        <button class="addCart">Add to Cart</button>`;
      listProductHTML.appendChild(newProduct);
    })
  }
}
listProductHTML.addEventListener('click', (event) => {
  let positionClicked = event.target;
  if (positionClicked.classList.contains('addCart')) {
    let product_id = positionClicked.parentElement.dataset.id;
    addToCart(product_id);

  }

});
const addToCart = (product_id) => {
  let positionThisProductInCart = carts.findIndex((value) => value.product_id == product_id);
  if (carts.length <= 0) {
    carts = [{
      product_id: product_id,
      quantity: 1
    }]
  } else if (positionThisProductInCart < 0) {
    carts.push({
      product_id: product_id,
      quantity: 1
    })
  }
  else {
    carts[positionThisProductInCart].quantity = carts[positionThisProductInCart].quantity + 1;
  }
  addCartToHTML();
  addCartToMemory();

}
const addCartToMemory = () => {
  localStorage.setItem('cart', JSON.stringify(carts));
}

const addCartToHTML = () => {
  listCartHTML.innerHTML = '';
  let totalQuantity = 0;
  if (carts.length > 0) {
    carts.forEach(cart => {
      totalQuantity = totalQuantity + cart.quantity;
      let newCart = document.createElement('div');
      newCart.classList.add('cart-item');
      newCart.dataset.id = cart.product_id;
      let positionProduct = listProducts.findIndex((value) => value.id == cart.product_id);
      let info =listProducts[positionProduct];
      Price = info.price * cart.quantity;
      
      // document.querySelector('.totalPrice').innerText = '$' + price;
      newCart.innerHTML = `
       <img src="${info.image}" alt="burger" height="80px" width="80px" style="margin-top: 20px;">
                    <div class="item-details">
                        <h3 style="font-family: 'Poppins', sans-serif; font-size: 20px; font-weight: 700; margin-top: -20px;">${info.name}</h3>
                        <p class="itemPrice" style="font-family: 'Poppins', sans-serif; font-size: 15px; padding-top: 8px;width: 50px;">$${Price.toFixed(2)}</p>
                        <div class="quantity-controls">
                            <button class="decrease-qty">-</button>
                            <span class="item-qty">${cart.quantity}</span>
                            <button class="increase-qty">+</button>
                        </div>
                    </div>`;
                    listCartHTML.appendChild(newCart);
                    updateTotals ();
                   
                   
    })
  }
  iconCartNumber.innerText = totalQuantity;
}


listCartHTML.addEventListener('click', (event) => {
  let positionClicked = event.target;
  if (positionClicked.classList.contains('increase-qty') || positionClicked.classList.contains('decrease-qty')){
let product_id = positionClicked.parentElement.parentElement.parentElement.dataset.id;
let type = 'decrease-qty';
if(positionClicked.classList.contains('increase-qty')){
  type = 'increase-qty';
}
changeQuantity(product_id,type);
  } 
});

const changeQuantity = (product_id,type) =>{
  let positionThisProductInCart = carts.findIndex((value) => value.product_id == product_id);
  if(positionThisProductInCart >=0){
    switch(type){
      case 'increase-qty':
        carts[positionThisProductInCart].quantity = carts[positionThisProductInCart].quantity + 1;
        break;
        default:
          let valueChange = carts[positionThisProductInCart].quantity - 1;
          if(valueChange > 0){
            carts[positionThisProductInCart].quantity = valueChange;
          }
          else{
            carts.splice(positionThisProductInCart,1);
          }
          
  }
  updateTotals ();
  addCartToMemory();
  addCartToHTML();
  }
}

const initApp = () => {
  fetch('products.json')
    .then(response => response.json())
    .then(data => {
      listProducts = data;
      addDatatoHTML();

      // get cart from data
      if (localStorage.getItem('cart')) {
        carts = JSON.parse(localStorage.getItem('cart'));
        addCartToHTML();
      }
    })
}
initApp();





const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.querySelector('.line-items'); // The container for mobile nav links


// 2. TOGGLE MOBILE MENU
if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevents the default anchor tag link behavior (page jump)
        
        
        mobileMenu.classList.toggle('active2');
        
        
    });
}






