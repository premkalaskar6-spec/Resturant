let cart = [];
let total = 0;

const menuItems = [

/* ===================== 🥟 STARTERS (15) ===================== */

{ name:"Samosa", price:50, category:"Starters", img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80" },
{ name:"Chicken Wings", price:190, category:"Starters", img:"https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=600&q=80" },
{ name:"French Fries", price:90, category:"Starters", img:"https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=600&q=80" },
{ name:"Roasted Buns", price:80, category:"Starters", img:"https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=600&q=80" },
{ name:"Grill Sandwich", price:100, category:"Starters", img:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80" },
{ name:"Club Sandwich", price:180, category:"Starters", img:"https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&w=600&q=80" },
{ name:"Tacos", price:80, category:"Starters", img:"https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80" },
{ name:"Butter Paneer", price:220, category:"Starters", img:"https://images.unsplash.com/photo-1631452180539-96aca7d48617?auto=format&fit=crop&w=600&q=80" },

/* ===================== 🍛 MAIN COURSE (20) ===================== */

{ name:"Red Sauce Pasta", price:210, category:"Main Course", img:"https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=600&q=80" },
{name:"Paneer Butter Masala", price:320, category:"Main Course", img:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=60"},
{ name:"Chicken Biryani", price:320, category:"Main Course", img:"https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?auto=format&fit=crop&w=600&q=80" },
{name:"Palak Paneer", price:290, category:"Main Course", img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=60"},
{ name:"Butter Chicken", price:340, category:"Main Course", img:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80" },
{ name:"Sushi Platter", price:380, category:"Main Course", img:"https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80" },
{ name:"BBQ Ribs", price:400, category:"Main Course", img:"https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80" },
{ name:"Shahi Paneer", price:290, category:"Main Course", img:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80" },

/* ===================== 🍰 DESSERTS (15) ===================== */

{ name:"Chocolate Cake", price:200, category:"Desserts", img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80" },
{ name:"Cheesecake", price:220, category:"Desserts", img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80" },
{ name:"Chicken Zinger", price:170, category:"Desserts", img:"https://images.unsplash.com/photo-1550317138-10000687a72b?auto=format&fit=crop&w=600&q=80" },
{ name:"Tiramisu", price:240, category:"Desserts", img:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80" },
{ name:"Sttrawberry Cake", price:210, category:"Desserts", img:"https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=600&q=80" },
{ name:"Orange Cake", price:200, category:"Desserts", img:"https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=600&q=80" },

/* ===================== 🥤 BEVERAGES (10) ===================== */

{ name:"Latte", price:110, category:"Beverages", img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80" },
{ name:"Hot Coffee", price:140, category:"Beverages", img:"https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80" },
{ name:"Coke Float", price:150, category:"Beverages", img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80" },
{ name:"Oreo Milkshake", price:100, category:"Beverages", img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80" },
{ name:"Fruit Shakes", price:140, category:"Beverages", img:"https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=600&q=80" },
{ name:"Donught", price:80, category:"Beverages", img:"https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80" },
{ name:"Choco cookies", price:70, category:"Beverages", img:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80" },
{ name:"strawberry Shake", price:100, category:"Beverages", img:"https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80" }

];
const container = document.getElementById("menu-container");

menuItems.forEach((item,index)=>{
    const card = document.createElement("div");
    card.className="card";
    card.innerHTML=`
    <img src="${item.img}?auto=format&fit=crop&w=600&q=80">
    <div class="card-content">
        <h3>${item.name}</h3>
        <p class="price">₹${item.price}</p>
        <button onclick="addToCart(${index})">Add to Cart</button>
    </div>
    `;
    container.appendChild(card);
});

function addToCart(index){
    const item = menuItems[index];
    const existing = cart.find(i => i.name === item.name);

    if(existing){
        existing.qty++;
    }else{
        cart.push({...item, qty:1});
    }
    updateCart();
}

function updateCart(){
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML="";
    total=0;

    cart.forEach((item,i)=>{
        total += item.price * item.qty;

        cartItems.innerHTML+=`
        <li>
        ${item.name} 
        <div>
        <button class="qty-btn" onclick="changeQty(${i},-1)">-</button>
        ${item.qty}
        <button class="qty-btn" onclick="changeQty(${i},1)">+</button>
        </div>
        ₹${item.price * item.qty}
        </li>`;
    });

    document.getElementById("total").innerText=total;
    document.getElementById("cart-count").innerText=cart.length;
}

function changeQty(index,delta){
    cart[index].qty += delta;
    if(cart[index].qty <= 0){
        cart.splice(index,1);
    }
    updateCart();
}

function toggleCart(){
    document.getElementById("cart").classList.toggle("active");
}

function checkout(){
    if(cart.length===0){
        alert("Your cart is empty!");
        return;
    }
    alert("Thank you for choosing Bites & Brilliance! 🎉");
    cart=[];
    updateCart();
}