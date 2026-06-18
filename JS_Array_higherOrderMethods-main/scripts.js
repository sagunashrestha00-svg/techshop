const catalog = [
  { id: 101, name: "Wireless Mouse", price: 1200, stock: 8 },
  { id: 102, name: "Keyboard", price: 1900, stock: 8 },
  { id: 103, name: "Data Cable", price: 1800, stock: 8 },
  { id: 104, name: "Monitor", price: 1700, stock: 0 },
  { id: 105, name: "Wire", price: 1600, stock: 8 },
  { id: 106, name: "Camera", price: 1500, stock: 0 },
  { id: 107, name: "Headphone", price: 1400, stock: 8 },
  { id: 108, name: "Stylus", price: 1300, stock: 0 },
  { id: 109, name: "CPU", price: 1200, stock: 8 },
  { id: 110, name: "Stand", price: 1100, stock: 8 }
];

let cart = [];

const productsEl = document.getElementById('products');
const cartEl = document.getElementById('cart');
const totalEl = document.getElementById('total');
const filterNote = document.getElementById('filter-note');

function renderProducts() {
  const inStock = catalog.filter(p => p.stock > 0);
  const hidden = catalog.length - inStock.length;

  productsEl.innerHTML = inStock.map(p => `
    <div class="card">
      <div class="name">${p.name}</div>
      <div class="stock">${p.stock} in stock</div>
      <div class="price">Rs.${p.price}</div>
      <button class="add-btn" onclick="addToCart(${p.id})">
        Add to Cart
      </button>
    </div>
  `).join("");
}

function addToCart(productId) {
  const product = catalog.find(p => p.id === productId);
  const existing = cart.find(item => item.productId === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ productId: product.id, qty: 1 });
  }

  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.productId !== productId);
  renderCart();
}

function renderCart() {
  if (cart.length === 0) {
    cartEl.innerHTML =
      '<p class="empty">Your cart is empty - add a product to begin.</p>';
    totalEl.textContent = "Rs.0";
    return;
  }
 const lineItems = cart.map(item => {
      const product = catalog.find(p => p.id === item.productId);
      return {
        id: product.id,
        name: product.name,
        qty: item.qty,
        subtotal: product.price * item.qty,
      };
    });
    const total = lineItems.reduce((sum, item) => sum + item.subtotal, 0);
 cartEl.innerHTML = '';
    lineItems.forEach(item => {
      cartEl.insertAdjacentHTML('beforeend', `
        <div class="line">
          <span><span class="l-name">${item.name}</span><span class="l-qty">x${item.qty}</span></span>
          <span><span class="l-sub">Rs.${item.subtotal}</span>
          <button class="rm" onclick="removeFromCart(${item.id})" title="Remove">×</button></span>
        </div>
      `);
    });

    totalEl.textContent = 'Rs.' + total
  }

renderProducts();
renderCart();