// PRODUCTS DATA
const products = [
  {id:1,name:"I PHONE 17 PRO MAX",category:"Mobiles",price:134000,img:"I PHONE 17",rating:5},
  {id:2,name:"Samsung Galaxy S25 Ultra",category:"Mobiles",price:99999,img:"26",rating:4.5},
  {id:3,name:"MacBook Pro M5",category:"Laptops",price:239900,img:"14",rating:5},
  {id:4,name:"Lenovo Legion 9I",category:"Laptops",price:450000,img:"Legion",rating:4.5},
  {id:5,name:"Apple Air Pods Max",category:"Accessories",price:59900,img:"pods",rating:5},
  {id:6,name:"Oiled tv\"",category:"TVs",price:137990,img:"tv",rating:5},
  {id:7,name:"lucknow college",category:"Accessories",price:9999999,img:"20",rating:4},
  {id:8,name:"kreo mechnical keyboard\"",category:"TVs",price:6500,img:"21",rating:5},
  {id:9,name:"chips",category:"Laptops",price:6, img:"image.1.jpg"}
];

// CART FUNCTIONS
function getCart(){return JSON.parse(localStorage.getItem("cart"))||[];}
function saveCart(cart){localStorage.setItem("cart",JSON.stringify(cart));updateCartCount();}
function updateCartCount(){const cart=getCart();document.querySelectorAll("#cart-count").forEach(el=>el.textContent=cart.reduce((s,i)=>s+i.qty,0));}

// LOAD PRODUCTS
function loadProducts(filtered=products){
  const container=document.getElementById("product-list");
  container.innerHTML=filtered.map(p=>`
    <div class="product-card">
      <img src="${p.img}" alt="${p.name}">
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="price">₹${p.price}</div>
        <div class="rating">${'★'.repeat(p.rating)}${'☆'.repeat(5-p.rating)}</div>
        <div class="buttons">
          <button class="btn add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
          <button class="btn buy-btn" onclick="buyNow(${p.id})">Buy Now</button>
        </div>
      </div>
    </div>
  `).join('');
  updateCartCount();
}

// FILTER CATEGORY
function filterCategory(cat){
  document.querySelectorAll('.categories button').forEach(b=>b.classList.remove('active'));
  event.target.classList.add('active');
  if(cat==='All'){loadProducts(); return;}
  loadProducts(products.filter(p=>p.category===cat));
}

// SEARCH
function searchProducts(){
  const term=document.getElementById("search").value.toLowerCase();
  loadProducts(products.filter(p=>p.name.toLowerCase().includes(term)));
}

// ADD TO CART & BUY NOW
function addToCart(id){
  const cart=getCart();
  const product=products.find(p=>p.id===id);
  const existing=cart.find(i=>i.id===id);
  if(existing) existing.qty++;
  else cart.push({...product,qty:1});
  saveCart(cart);
  alert(`${product.name} added to cart!`);
}

function buyNow(id){
  addToCart(id);
  window.location.href="cart.html";
}

// INIT
document.addEventListener('DOMContentLoaded',()=>{updateCartCount();});
// LOAD CART PAGE
function loadCartPage(){
  const cart=getCart();
  const container=document.getElementById("cart-items");
  if(cart.length===0){container.innerHTML="<p style='text-align:center;'>Your cart is empty!</p>";return;}
  container.innerHTML=cart.map(item=>`
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}">
      <div class="item-info">
        <h3>${item.name}</h3>
        <div class="price">₹${item.price}</div>
      </div>
      <div class="quantity">
        Qty: <input type="number" min="1" value="${item.qty}" onchange="updateQty(${item.id},this.value)">
      </div>
      <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
    </div>
  `).join('');
  updateCartSummary();
}

// UPDATE QUANTITY
function updateQty(id,value){
  const cart=getCart();
  const item=cart.find(i=>i.id===id);
  item.qty=parseInt(value);
  saveCart(cart);
  updateCartSummary();
}

// REMOVE ITEM
function removeItem(id){
  let cart=getCart();
  cart=cart.filter(i=>i.id!==id);
  saveCart(cart);
  loadCartPage();
}

// UPDATE CART SUMMARY
function updateCartSummary(){
  const cart=getCart();
  const totalItems=cart.reduce((s,i)=>s+i.qty,0);
  const totalPrice=cart.reduce((s,i)=>s+i.price*i.qty,0);
  document.getElementById("total-items").textContent=totalItems;
  document.getElementById("total-price").textContent=totalPrice;
}

// PROCEED TO CHECKOUT
function checkout(){
  if(getCart().length===0){alert("Cart is empty!"); return;}
  window.location.href="checkout.html";
}
// LOAD CHECKOUT PAGE
function loadCheckoutPage(){
  const cart=getCart();
  const summaryContainer=document.getElementById("summary-items");
  if(!cart.length){
    summaryContainer.innerHTML="<p>Your cart is empty!</p>";
    document.getElementById("summary-total-items").textContent="0";
    document.getElementById("summary-total-price").textContent="0";
    return;
  }
  summaryContainer.innerHTML=cart.map(item=>`
    <div class="summary-item">
      <span>${item.name} x ${item.qty}</span>
      <span>₹${item.price*item.qty}</span>
    </div>
  `).join('');
  document.getElementById("summary-total-items").textContent=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById("summary-total-price").textContent=cart.reduce((s,i)=>s+i.price*i.qty,0);

  // Handle form submission
  const form=document.getElementById("checkout-form");
  form.addEventListener("submit",function(e){
    e.preventDefault();
    placeOrder();
  });
}

// PLACE ORDER
function placeOrder(){
  const order={
    items:getCart(),
    totalPrice:getCart().reduce((s,i)=>s+i.price*i.qty,0),
    totalItems:getCart().reduce((s,i)=>s+i.qty,0),
    customer:{
      name:document.getElementById("name").value,
      email:document.getElementById("email").value,
      phone:document.getElementById("phone").value,
      address:document.getElementById("address").value
    }
  };
  localStorage.setItem("lastOrder",JSON.stringify(order));
  localStorage.removeItem("cart"); // empty cart after order
  window.location.href="order-confirmation.html";
}
