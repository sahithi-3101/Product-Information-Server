const listEl = document.getElementById('product-list');
const form = document.getElementById('addForm');
const msg = document.getElementById('message');

async function fetchProducts() {
  try {
    const res = await fetch('/products');
    const products = await res.json();
    renderProducts(products);
  } catch (e) {
    listEl.textContent = 'Failed to load products.';
    console.error(e);
  }
}

function renderProducts(products) {
  if (!products.length) {
    listEl.textContent = 'No products available.';
    return;
  }
  listEl.innerHTML = '';
  products.forEach(p => {
    const el = document.createElement('div');
    el.className = 'product';
    el.innerHTML = `<div>${p.name}</div><div>₹${p.price.toFixed(2)}</div>`;
    listEl.appendChild(el);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const price = parseFloat(document.getElementById('price').value);
  if (!name || Number.isNaN(price)) {
    msg.textContent = 'Please provide valid name and price.';
    return;
  }
  try {
    const res = await fetch('/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price })
    });
    if (!res.ok) {
      const error = await res.json();
      msg.textContent = 'Error: ' + (error.error || res.statusText);
      return;
    }
    const newP = await res.json();
    msg.textContent = `Added "${newP.name}".`;
    form.reset();
    fetchProducts();
  } catch (err) {
    msg.textContent = 'Network error.';
    console.error(err);
  }
});

fetchProducts();
