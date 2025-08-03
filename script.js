// Add to Cart + Update Count
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart!`);
}

// Count total items in cart
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const counterEl = document.getElementById("cart-count");
  if (counterEl) counterEl.textContent = count;
}

// Run on page load
document.addEventListener("DOMContentLoaded", updateCartCount);








// Render Cart Page
if (window.location.pathname.includes("cart.html")) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartBody = document.getElementById("cart-body");
  const grandTotalEl = document.getElementById("grand-total");

  function renderCart() {
    cartBody.innerHTML = "";
    let grandTotal = 0;

    cart.forEach((item, index) => {
      const subTotal = item.price * item.quantity;
      grandTotal += subTotal;

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${item.name}</td>
        <td>${item.price}</td>
        <td>
          <input type="number" min="1" value="${item.quantity}" onchange="updateQuantity(${index}, this.value)">
        </td>
        <td>${subTotal}</td>
        <td><button onclick="removeItem(${index})">Cancel</button></td>
      `;
      cartBody.appendChild(row);
    });

    grandTotalEl.textContent = grandTotal;
    localStorage.setItem("cart", JSON.stringify(cart)); // sync updates
  }

  window.updateQuantity = function(index, newQty) {
    cart[index].quantity = parseInt(newQty);
    renderCart();
  }

  window.removeItem = function(index) {
    cart.splice(index, 1);
    renderCart();
  }

  renderCart();
}

// Render Checkout Page
if (window.location.pathname.includes("checkout.html")) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const checkoutItems = document.getElementById("checkout-items");
  const checkoutTotal = document.getElementById("checkout-total");

  let total = 0;

  cart.forEach(item => {
    const div = document.createElement("div");
    const subTotal = item.price * item.quantity;
    total += subTotal;

    div.innerHTML = `<p>${item.name} (x${item.quantity}) - ₦${subTotal}</p>`;
    checkoutItems.appendChild(div);
  });

  checkoutTotal.textContent = total;

  window.completeOrder = function () {
    alert("Order placed! Thank you.");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
  };
}
