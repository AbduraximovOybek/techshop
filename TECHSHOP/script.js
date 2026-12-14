const ADMIN_PASSWORD="87654321";
const defaultProducts=[
{id:1,name:"iPhone 16 Pro",price:14500000,category:"Telefon",image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600"},
{id:2,name:"Samsung Galaxy S25",price:12000000,category:"Telefon",image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"},
{id:3,name:"MacBook Air M3",price:16000000,category:"Noutbuk",image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"},
{id:4,name:"Gaming Laptop",price:13500000,category:"Noutbuk",image:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600"},
{id:5,name:"AirPods Pro",price:2500000,category:"Aksessuar",image:"https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=600"},
{id:6,name:"Gaming Keyboard",price:850000,category:"Aksessuar",image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"},
{id:7,name:"Gaming PC",price:18000000,category:"Kompyuter",image:"https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600"},
{id:8,name:"Smartphone",price:5500000,category:"Telefon",image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600"}
];
function load(key,fallback){try{const value=JSON.parse(localStorage.getItem(key));return value??fallback}catch{return fallback}}
let products=load("techProducts",null);
if(!Array.isArray(products)){products=defaultProducts;saveProducts()}
let cart=load("techCart",[]),orders=load("techOrders",[]);
if(!Array.isArray(cart))cart=[];if(!Array.isArray(orders))orders=[];
function saveProducts(){localStorage.setItem("techProducts",JSON.stringify(products))}
function saveCart(){localStorage.setItem("techCart",JSON.stringify(cart))}
function saveOrders(){localStorage.setItem("techOrders",JSON.stringify(orders))}
const $=id=>document.getElementById(id);
const productsGrid=$("productsGrid"),cartModal=$("cartModal"),loginModal=$("loginModal"),adminModal=$("adminModal");
function money(n){return Number(n).toLocaleString("uz-UZ")}
function safeText(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderProducts(){
 const search=$("searchInput").value.toLowerCase().trim(),category=$("categoryFilter").value;
 const filtered=products.filter(p=>p.name.toLowerCase().includes(search)&&(category==="all"||p.category===category));
 productsGrid.innerHTML=filtered.length?filtered.map(p=>`
 <article class="product-card"><div class="product-image"><img src="${safeText(p.image||"")}" alt="${safeText(p.name)}" onerror="this.onerror=null;this.src='https://placehold.co/400x300?text=TECHSHOP'"></div>
 <div class="product-info"><small>${safeText(p.category)}</small><h3>${safeText(p.name)}</h3><p class="price">${money(p.price)} so'm</p>
 <button class="add-btn" onclick="addToCart(${Number(p.id)})">🛒 Savatga qo'shish</button></div></article>`).join(""):'<p class="empty">Mahsulot topilmadi 😔</p>';
}
$("searchInput").addEventListener("input",renderProducts);$("categoryFilter").addEventListener("change",renderProducts);
function addToCart(id){const p=products.find(x=>x.id===id);if(!p)return;const item=cart.find(x=>x.id===id);if(item)item.quantity++;else cart.push({id,quantity:1});saveCart();renderCart();alert(p.name+" savatchaga qo'shildi!")}
function renderCart(){
 let total=0,count=0;
 if(!cart.length)$("cartItems").innerHTML='<p class="empty">Savatchangiz hozircha bo‘sh.</p>';
 else $("cartItems").innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);if(!p)return "";total+=p.price*item.quantity;count+=item.quantity;return `<div class="cart-item"><div><strong>${safeText(p.name)}</strong><p>${money(p.price)} so'm</p><small>Soni: ${item.quantity}</small></div><div><button onclick="changeQuantity(${item.id},-1)">−</button><button onclick="changeQuantity(${item.id},1)">+</button><button onclick="removeFromCart(${item.id})">✕</button></div></div>`}).join("");
 $("cartTotal").textContent=money(total);$("cartCount").textContent=count;saveCart();
}
function changeQuantity(id,amount){const item=cart.find(x=>x.id===id);if(!item)return;item.quantity+=amount;if(item.quantity<=0)cart=cart.filter(x=>x.id!==id);renderCart()}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);renderCart()}
$("cartBtn").addEventListener("click",()=>{cartModal.classList.add("show");renderCart()});
$("closeCart").addEventListener("click",()=>cartModal.classList.remove("show"));
$("orderBtn").addEventListener("click",()=>{
 if(!cart.length){alert("Avval savatchaga mahsulot qo'shing!");return}
 const name=prompt("Ismingizni kiriting:");if(!name||!name.trim())return;
 const phone=prompt("Telefon raqamingizni kiriting:");if(!phone||!phone.trim())return;
 const orderProducts=cart.map(item=>{const p=products.find(x=>x.id===item.id);return{name:p.name,price:p.price,quantity:item.quantity}});
 const total=orderProducts.reduce((sum,p)=>sum+p.price*p.quantity,0);
 orders.push({id:Date.now(),name:name.trim(),phone:phone.trim(),products:orderProducts,total,date:new Date().toLocaleString("uz-UZ"),status:"Yangi"});
 saveOrders();cart=[];saveCart();renderCart();cartModal.classList.remove("show");alert("Buyurtmangiz qabul qilindi! Rahmat 😊");
});
$("adminBtn").addEventListener("click",()=>{loginModal.classList.add("show");$("adminPassword").value="";$("loginError").textContent=""});
$("closeLogin").addEventListener("click",()=>loginModal.classList.remove("show"));
$("loginBtn").addEventListener("click",loginAdmin);
$("adminPassword").addEventListener("keydown",e=>{if(e.key==="Enter")loginAdmin()});
function loginAdmin(){if($("adminPassword").value===ADMIN_PASSWORD){loginModal.classList.remove("show");adminModal.classList.add("show");$("adminPassword").value="";renderAdmin()}else $("loginError").textContent="Parol noto'g'ri! Qaytadan urinib ko'ring."}
$("closeAdmin").addEventListener("click",()=>adminModal.classList.remove("show"));
$("logoutBtn").addEventListener("click",()=>{adminModal.classList.remove("show");resetProductForm()});
function renderAdmin(){$("productCount").textContent=products.length;$("orderCount").textContent=orders.length;renderAdminProducts();renderAdminOrders()}
function renderAdminProducts(){
 const el=$("adminProducts");if(!products.length){el.innerHTML='<p class="empty">Mahsulot yo‘q.</p>';return}
 el.innerHTML=products.map(p=>`<div class="admin-item"><div><strong>${safeText(p.name)}</strong><p>${money(p.price)} so'm</p></div><div><button onclick="editProduct(${Number(p.id)})">✏️ Tahrirlash</button><button class="delete-btn" onclick="deleteProduct(${Number(p.id)})">🗑️ O'chirish</button></div></div>`).join("");
}
$("productForm").addEventListener("submit",e=>{
 e.preventDefault();const editId=$("editId").value,name=$("productName").value.trim(),price=Number($("productPrice").value),category=$("productCategory").value,image=$("productImage").value.trim();
 if(!name||!Number.isFinite(price)||price<=0){alert("Ma'lumotlarni to'g'ri kiriting!");return}
 if(editId){const p=products.find(x=>x.id===Number(editId));if(!p)return;Object.assign(p,{name,price,category,image:image||p.image});alert("Mahsulot yangilandi!")}
 else{products.push({id:Date.now(),name,price,category,image});alert("Yangi mahsulot qo'shildi!")}
 saveProducts();resetProductForm();renderProducts();renderAdmin();
});
function editProduct(id){const p=products.find(x=>x.id===id);if(!p)return;$("editId").value=p.id;$("productName").value=p.name;$("productPrice").value=p.price;$("productCategory").value=p.category;$("productImage").value=p.image||"";$("formTitle").textContent="Mahsulotni tahrirlash";$("saveProduct").textContent="O'zgarishlarni saqlash";$("cancelEdit").hidden=false;$("productForm").scrollIntoView({behavior:"smooth"})}
function deleteProduct(id){const p=products.find(x=>x.id===id);if(!p)return;if(confirm(p.name+" mahsulotini o'chirmoqchimisiz?")){products=products.filter(x=>x.id!==id);cart=cart.filter(x=>x.id!==id);saveProducts();saveCart();renderProducts();renderCart();renderAdmin()}}
function resetProductForm(){$("productForm").reset();$("editId").value="";$("formTitle").textContent="Yangi mahsulot qo‘shish";$("saveProduct").textContent="Mahsulot qo‘shish";$("cancelEdit").hidden=true}
$("cancelEdit").addEventListener("click",resetProductForm);
function renderAdminOrders(){const el=$("adminOrders");if(!orders.length){el.innerHTML='<p class="empty">Hozircha buyurtmalar yo‘q.</p>';return}
 el.innerHTML=orders.map(o=>`<div class="order-item"><div><strong>Buyurtma #${o.id}</strong><p>Mijoz: ${safeText(o.name)}</p><p>Telefon: ${safeText(o.phone)}</p><p>Jami: ${money(o.total)} so'm</p><p>Sana: ${safeText(o.date)}</p><p>Status: ${safeText(o.status)}</p><p>Mahsulotlar:</p>${o.products.map(p=>`<small>${safeText(p.name)} × ${p.quantity}</small><br>`).join("")}</div><div><button onclick="completeOrder(${Number(o.id)})">✓ Bajarildi</button><button class="delete-btn" onclick="deleteOrder(${Number(o.id)})">✕</button></div></div>`).join("");
}
function completeOrder(id){const o=orders.find(x=>x.id===id);if(!o)return;o.status="Bajarildi";saveOrders();renderAdmin()}
function deleteOrder(id){if(confirm("Buyurtmani o'chirmoqchimisiz?")){orders=orders.filter(x=>x.id!==id);saveOrders();renderAdmin()}}
const themeBtn=$("themeBtn");
function updateThemeIcon(){themeBtn.textContent=document.body.classList.contains("light")?"🌙":"☀️"}
if(localStorage.getItem("techTheme")==="light")document.body.classList.add("light");
updateThemeIcon();
themeBtn.addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("techTheme",document.body.classList.contains("light")?"light":"dark");updateThemeIcon()});
renderProducts();renderCart();
