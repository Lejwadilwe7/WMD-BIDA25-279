let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));

  showToast("Item added to cart ✅");
}

function displayCart() {
  const cartItems = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");

  if (!cartItems) return;

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";

    li.innerHTML = `
      ${item.name} - P${item.price}
      <button class="btn btn-sm btn-danger" onclick="removeItem(${index})">Remove</button>
    `;

    cartItems.appendChild(li);
  });

  totalDisplay.textContent = total;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  displayCart();
}

function placeOrder() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;

  let message = `New Order:%0AName: ${name}%0APhone: ${phone}%0AAddress: ${address}%0AItems:%0A`;

  cart.forEach(item => {
    message += `- ${item.name} (P${item.price})%0A`;
  });

  window.open(`https://wa.me/26774334279?text=${message}`);

  clearCart();
}

function showToast(msg) {
  alert(msg); // simple but clean for now
}

displayCart();