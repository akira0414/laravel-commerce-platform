import '../resources/scss/common.scss';
import '../resources/scss/pages/storefront.scss';
import './preview.css';
import productImage from '../public/assets/images/product-placeholder.svg';

const products = [
  { id: 1, name: 'Black T-Shirt / M', sku: 'TSHIRT-BLK-M', price: 79000, stock: 28 },
  { id: 2, name: 'Grey Hoodie / L', sku: 'HOODIE-GRY-L', price: 168000, stock: 14 },
  { id: 3, name: 'Navy Cap', sku: 'CAP-NVY', price: 59000, stock: 50 },
];
const cart = new Map();
let feedbackTimer;
const money = value => `NT$ ${new Intl.NumberFormat('zh-TW').format(value / 100)}`;
const cartDialog = document.getElementById('cart-dialog');
const loginDialog = document.getElementById('login-dialog');

document.getElementById('product-list').innerHTML = products.map(product => `
  <article class="product-card"><div class="product-visual"><img src="${productImage}" alt="${product.name}" loading="lazy"><span class="sku">${product.sku}</span></div><div class="product-info"><h3>${product.name}</h3><div class="meta"><span>現貨供應</span><span>示範庫存 ${product.stock} 件</span></div><div class="price">${money(product.price)}</div><button class="add" data-add="${product.id}">加入購物車</button></div></article>
`).join('');

function renderCart() {
  let total = 0;
  let count = 0;
  document.getElementById('cart-items').innerHTML = products.filter(product => cart.has(product.id)).map(product => {
    const quantity = cart.get(product.id);
    total += quantity * product.price;
    count += quantity;
    return `<div class="cart-item"><div><strong>${product.name}</strong><p>${money(product.price)} × ${quantity}</p></div><div class="qty"><button data-adjust="${product.id}" data-change="-1" aria-label="減少 ${product.name} 數量">−</button><span>${quantity}</span><button data-adjust="${product.id}" data-change="1" aria-label="增加 ${product.name} 數量">+</button></div></div>`;
  }).join('') || '<p class="empty-cart">購物車還是空的，來挑選喜歡的商品吧。</p>';
  document.getElementById('cart-count').textContent = count;
  document.getElementById('cart-total').textContent = money(total);
  document.getElementById('preview-checkout').disabled = count === 0;
  document.getElementById('checkout-result').hidden = true;
}

document.getElementById('product-list').addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const product = products.find(item => item.id === Number(button.dataset.add));
  const quantity = cart.get(product.id) || 0;
  if (quantity >= product.stock) return;
  cart.set(product.id, quantity + 1);
  renderCart();
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => { document.getElementById('cart-feedback').textContent = ''; }, 3000);
  document.getElementById('cart-feedback').textContent = `已將 ${product.name} 加入購物車`;
});
document.getElementById('cart-items').addEventListener('click', event => {
  const button = event.target.closest('[data-adjust]');
  if (!button) return;
  const id = Number(button.dataset.adjust);
  const product = products.find(item => item.id === id);
  const quantity = Math.min(product.stock, (cart.get(id) || 0) + Number(button.dataset.change));
  if (quantity <= 0) cart.delete(id);
  else cart.set(id, quantity);
  renderCart();
});
document.getElementById('open-cart').addEventListener('click', () => cartDialog.showModal());
document.getElementById('preview-login').addEventListener('click', () => loginDialog.showModal());
document.querySelector('.preview-account').addEventListener('click', () => loginDialog.close());
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.close).close()));
document.getElementById('preview-checkout').addEventListener('click', () => {
  cart.clear();
  renderCart();
  document.getElementById('checkout-result').hidden = false;
});
renderCart();
