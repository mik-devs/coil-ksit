// Shopping cart array and DOM references
let cart = [];

const cartList = document.getElementById("cart-items");
const totalEl = document.getElementById("total");
const countEl = document.getElementById("cart-count");
const emptyMsg = document.getElementById("empty-msg");

// Add product to cart (increase quantity if already in cart)
document.querySelectorAll(".card .add-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card");
    const id = card.dataset.id;
    const item = cart.find(p => p.id === id);

    if (item) {
      item.qty++;
    } else {
      cart.push({
        id,
        name: card.dataset.name,
        price: Number(card.dataset.price),
        img: card.dataset.img || card.querySelector("img").getAttribute("src"),
        qty: 1
      });
    }

    render();
  });
});

// Toggle favorite heart button between outline and red filled heart
document.querySelectorAll(".heart-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const isLiked = btn.classList.toggle("liked");
    btn.textContent = isLiked ? "♥" : "♡";
  });
});

// Update item quantity (+1 or -1); remove item if quantity reaches 0
function changeQty(id, delta) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeItem(id);
  } else {
    render();
  }
}

// Remove product from the cart array
function removeItem(id) {
  cart = cart.filter(p => p.id !== id);
  render();
}

// Rebuild cart list, calculate subtotals, total price, and navbar item count
function render() {
  cartList.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(p => {
    const subtotal = p.price * p.qty;
    total += subtotal;
    count += p.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <span class="cart-item-name">${p.name} <small>($${p.price})</small></span>
      <span class="qty-controls">
        <button type="button" onclick="changeQty('${p.id}', -1)">-</button>
        <span>${p.qty}</span>
        <button type="button" onclick="changeQty('${p.id}', 1)">+</button>
      </span>
      <span class="cart-sub">$${subtotal}</span>
      <button type="button" class="remove-btn" onclick="removeItem('${p.id}')">Remove</button>
    `;
    cartList.appendChild(li);
  });

  totalEl.textContent = total;
  countEl.textContent = count;
  emptyMsg.style.display = cart.length === 0 ? "block" : "none";
}

// Initial render on page load
render();
