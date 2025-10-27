
// app.js - simple static site logic: products, cart, auth, modals, fake AI
let products = []; 
function getImgPath(p){ const jpg = `images/products/${p.id}.jpg`; const png = `images/products/${p.id}.png`; return {prefer: jpg, fallback: p.img, pngFallback: png}; }
fetch('products.json').then(r=>r.json()).then(data=>{
  products = data;
  renderProducts();
  renderPopular();
  updateCartCount();
});

function el(q){return document.querySelector(q)}
function els(q){return Array.from(document.querySelectorAll(q))}

function renderProducts(){
  const container = el('#products');
  container.innerHTML = '';
  products.forEach(p=>{
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <img src="${getImgPath(p).prefer}" alt="${p.name}" onerror="this.onerror=null;this.src=\'${p.img}\';" />
      <h4>${p.name}</h4>
      <div class="small">${p.desc}</div>
      <div class="modal-row">
        <div class="price">${p.price} ₴</div>
        <div><button class="primary btnOpen" data-id="${p.id}">Хочу</button></div>
      </div>
    `;
    container.appendChild(div);
  });
  // attach open handlers
  els('.btnOpen').forEach(btn=>{
    btn.addEventListener('click', ()=> openProduct(+btn.dataset.id));
  });
}

function renderPopular(){
  const pop = el('#popular');
  pop.innerHTML = '';
  products.slice(0,4).forEach(p=>{
    const d = document.createElement('div');
    d.className='card';
    d.innerHTML = `<img src="${getImgPath(p).prefer}" alt="${p.name}" onerror="this.onerror=null;this.src=\'${p.img}\';" /><h4>${p.name}</h4><div class="price">${p.price} ₴</div>`;
    pop.appendChild(d);
    d.addEventListener('click', ()=> openProduct(p.id));
  });
}

function openProduct(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  el('#modalImg').src = p.img;
  el('#modalTitle').textContent = p.name;
  el('#modalDesc').textContent = p.desc;
  el('#modalPrice').textContent = p.price + ' ₴';
  el('#addToCart').dataset.id = p.id;
  showModal('#productModal');
}

function showModal(sel){ el(sel).style.display = 'flex'; }
function closeModal(sel){ el(sel).style.display = 'none'; }

// cart (localStorage)
function getCart(){ return JSON.parse(localStorage.getItem('cart')||'[]'); }
function saveCart(c){ localStorage.setItem('cart', JSON.stringify(c)); updateCartCount(); }
function addToCart(id, qty=1){
  const cart = getCart();
  const item = cart.find(x=>x.id===id);
  if(item) item.qty += qty; else cart.push({id, qty});
  saveCart(cart);
  alert('Додано в кошик');
}
function updateCartCount(){
  const cart = getCart();
  const count = cart.reduce((s,i)=>s+i.qty,0);
  el('#cartCount').textContent = count;
}

el('#addToCart').addEventListener('click', (e)=>{
  const id = +e.target.dataset.id;
  addToCart(id,1);
  closeModal('#productModal');
});

// Cart modal
el('#cartBtn').addEventListener('click', ()=> {
  renderCart();
  showModal('#cartModal');
});
el('#closeCart').addEventListener('click', ()=> closeModal('#cartModal'));
function renderCart(){
  const box = el('#cartItems');
  const cart = getCart();
  if(cart.length===0){ box.innerHTML = '<p>Кошик порожній</p>'; el('#cartTotal').textContent = '0'; return; }
  box.innerHTML = '';
  let total = 0;
  cart.forEach(ci=>{
    const p = products.find(x=>x.id===ci.id);
    const row = document.createElement('div');
    row.className = 'card';
    row.style.display = 'flex';
    row.style.flexDirection = 'row';
    row.style.gap = '12px';
    row.style.alignItems = 'center';
    row.innerHTML = `<img src="${getImgPath(p).prefer}" onerror="this.onerror=null;this.src='${p.img}';" style="width:100px;height:70px;object-fit:cover;border-radius:8px"/>
      <div style="flex:1">
        <strong>${p.name}</strong>
        <div class="small">${p.price} ₴ × <span class="qty">${ci.qty}</span></div>
      </div>
      <div style="text-align:right">
        <div>${p.price*ci.qty} ₴</div>
        <div style="margin-top:8px"><button class="primary btnInc" data-id="${ci.id}">+</button>
        <button class="primary btnDec" data-id="${ci.id}">-</button></div>
      </div>`;
    box.appendChild(row);
    total += p.price*ci.qty;
  });
  el('#cartTotal').textContent = total;
  // attach inc/dec
  els('.btnInc').forEach(b=>b.addEventListener('click', ()=> changeQty(+b.dataset.id,1)));
  els('.btnDec').forEach(b=>b.addEventListener('click', ()=> changeQty(+b.dataset.id,-1)));
}

function changeQty(id, delta){
  const cart = getCart();
  const item = cart.find(x=>x.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty<=0){
    const idx = cart.findIndex(x=>x.id===id); cart.splice(idx,1);
  }
  saveCart(cart);
  renderCart();
}

el('#checkoutBtn').addEventListener('click', ()=>{
  // fake payment flow: open a simple confirmation
  const total = el('#cartTotal').textContent;
  if(total === '0') { alert('Кошик порожній'); return; }
  const ok = confirm('Платіжна симуляція. Підтвердити оплату на суму ' + total + ' ₴?');
  if(ok){
    const cartNow = getCart();
    const order = { id: 'ord_' + Date.now(), date: new Date().toISOString(), items: cartNow, total: el('#cartTotal').textContent };
    const orders = JSON.parse(localStorage.getItem('yum_orders')||'[]');
    orders.push(order);
    localStorage.setItem('yum_orders', JSON.stringify(orders));
    // clear cart
    localStorage.removeItem('cart');
    updateCartCount();
    closeModal('#cartModal');
    alert('Оплачено успішно ✅\nЗамовлення збережено локально. Ви можете експортувати його в JSON.');
  }
});

// Product modal close
el('#closeProduct').addEventListener('click', ()=> closeModal('#productModal'));

// Auth (simple localStorage users)
el('#authBtn').addEventListener('click', ()=> showModal('#authModal'));
el('#closeAuth').addEventListener('click', ()=> closeModal('#authModal'));

const usersKey = 'yum_users';
function getUsers(){ return JSON.parse(localStorage.getItem(usersKey)||'[]'); }
function saveUsers(u){ localStorage.setItem(usersKey, JSON.stringify(u)); }

el('#registerForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = el('#regName').value.trim();
  const email = el('#regEmail').value.trim();
  const pass = el('#regPass').value;
  const users = getUsers();
  if(users.find(x=>x.email===email)){ el('#authMessage').textContent = 'Користувач з таким email вже існує'; return; }
  users.push({name,email,pass});
  saveUsers(users);
  el('#authMessage').textContent = 'Реєстрація успішна. Тепер увійдіть.';
});

el('#loginForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const email = el('#loginEmail').value.trim();
  const pass = el('#loginPass').value;
  const users = getUsers();
  const u = users.find(x=>x.email===email && x.pass===pass);
  if(!u){ el('#authMessage').textContent = 'Невірний email або пароль'; return; }
  localStorage.setItem('yum_current', JSON.stringify(u));
  el('#authMessage').textContent = 'Успішно увійшли';
  closeModal('#authModal');
  el('#authBtn').textContent = u.name;
});

// AI modal (local canned replies)
el('#aiBtn').addEventListener('click', ()=> showModal('#aiModal'));
el('#closeAI').addEventListener('click', ()=> closeModal('#aiModal'));
el('#aiForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const q = el('#aiInput').value.trim();
  if(!q) return;
  const chat = el('#aiChat');
  const userMsg = document.createElement('div'); userMsg.textContent = 'Користувач: ' + q; userMsg.style.fontWeight='700';
  chat.appendChild(userMsg);
  // simple rule-based response
  let resp = 'Вибач, не можу зараз допомогти.';
  if(/ціна|скільки|коштує/i.test(q)) {
    resp = 'Щоб дізнатись ціну — відкрийте потрібну страву або додайте в кошик. Якщо хочеш, можу знайти за назвою.';
  } else if(/доставка|скільки часу|час/i.test(q)){
    resp = 'Середній час доставки 30-60 хвилин.';
  } else if(/меню|паста|бургер|піца/i.test(q)){
    resp = 'Перегляньте меню на головній сторінці — натисніть Меню або скрольте вниз.';
  } else if(/привіт|здравствуй|hello/i.test(q)){
    resp = 'Привіт! Чим можу допомогти?';
  }
  const aiMsg = document.createElement('div'); aiMsg.textContent = 'YumYum: ' + resp; aiMsg.style.marginBottom='8px';
  chat.appendChild(aiMsg);
  chat.scrollTop = chat.scrollHeight;
  el('#aiInput').value = '';
});

// small interactions
el('#menuBtn').addEventListener('click', ()=> window.scrollTo({top:600, behavior:'smooth'}));
el('#toMenu').addEventListener('click', ()=> window.scrollTo({top:600, behavior:'smooth'}));

// close modals when clicking outside content
document.querySelectorAll('.modal').forEach(m=>{
  m.addEventListener('click', (e)=>{ if(e.target === m) m.style.display='none'; });
});

// Orders export and management
el('#exportOrders').addEventListener('click', ()=>{
  const orders = JSON.parse(localStorage.getItem('yum_orders')||'[]');
  if(!orders.length){ alert('Немає збережених замовлень'); return; }
  const blob = new Blob([JSON.stringify(orders, null, 2)], {type: 'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'yumyum_orders.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

el('#clearOrders').addEventListener('click', ()=>{
  if(confirm('Очистити всі збережені замовлення?')){ localStorage.removeItem('yum_orders'); alert('Замовлення видалено'); }
});
