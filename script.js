let cart = [];

const cartList = document.getElementById("cart-items");
const totalEl = document.getElementById("total");
const countEl = document.getElementById("cart-count");
const emptyMsg = document.getElementById("empty-msg");

// Add product to cart
document.querySelectorAll(".card .add").forEach(btn => {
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
        img: card.querySelector("img").getAttribute("src"),
        qty: 1
      });
    }
    render();
  });
});

// Change quantity (+1 / -1); reaching 0 removes the item
function changeQty(id, delta) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeItem(id);
  else render();
}

// Remove product from cart
function removeItem(id) {
  cart = cart.filter(p => p.id !== id);
  render();
}

// Display cart, calculate total and cart quantity
function render() {
  cartList.innerHTML = "";
  let total = 0, count = 0;
  cart.forEach(p => {
    const sub = p.price * p.qty;
    total += sub;
    count += p.qty;
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <span class="name">${p.name} <small>($${p.price})</small></span>
      <span class="qty">
        <button onclick="changeQty('${p.id}', -1)">-</button>
        <span>${p.qty}</span>
        <button onclick="changeQty('${p.id}', 1)">+</button>
      </span>
      <span class="sub">$${sub}</span>
      <button class="remove" onclick="removeItem('${p.id}')">Remove</button>`;
    cartList.appendChild(li);
  });
  totalEl.textContent = total;
  countEl.textContent = count;
  emptyMsg.style.display = cart.length ? "none" : "block";
}

render();