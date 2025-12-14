
document.addEventListener("DOMContentLoaded", () => {

    const cartItems = document.getElementById("cart-items");
    const totalPriceEl = document.getElementById("total-price");
    const clearBtn = document.getElementById("clear-cart");

    let cart = [];

    document.querySelectorAll(".add-to-cart").forEach(button => {
        button.addEventListener("click", e => {
            e.preventDefault();

            const name = button.dataset.name;
            const price = Number(button.dataset.price);

            const item = cart.find(i => i.name === name);

            if (item) {
                item.qty++;
            } else {
                cart.push({ name, price, qty: 1 });
            }

            updateCart();
        });
    });

    function updateCart() {
        cartItems.innerHTML = "";
        let total = 0;

        cart.forEach(item => {
            total += item.price * item.qty;

            const li = document.createElement("li");
            li.innerHTML = `
                ${item.name} × ${item.qty} — ${item.price * item.qty} грн
                <span class="remove-item" data-name="${item.name}">×</span>
            `;
            cartItems.appendChild(li);
        });

        totalPriceEl.textContent = total;

        document.querySelectorAll(".remove-item").forEach(btn => {
            btn.onclick = () => {
                cart = cart.filter(i => i.name !== btn.dataset.name);
                updateCart();
            };
        });
    }

    clearBtn.onclick = () => {
        cart = [];
        updateCart();
    };
});


document.addEventListener("DOMContentLoaded", () => {
  const cartItems = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");
  const clearBtn = document.getElementById("clear-cart");
  const checkoutBtn = document.getElementById("checkout");

  let cart = [];

  document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", e => {
      e.preventDefault();

      const name = button.dataset.name;
      const price = Number(button.dataset.price);

      const item = cart.find(i => i.name === name);

      if (item) {
        item.qty++;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      updateCart();
    });
  });

  function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
      total += item.price * item.qty;

      const li = document.createElement("li");
      li.innerHTML = `
        ${item.name} × ${item.qty} — ${item.price * item.qty} грн
        <span class="remove-item" data-name="${item.name}">×</span>
      `;
      cartItems.appendChild(li);
    });

    totalPriceEl.textContent = total;

    document.querySelectorAll(".remove-item").forEach(btn => {
      btn.onclick = () => {
        cart = cart.filter(i => i.name !== btn.dataset.name);
        updateCart();
      };
    });
  }

  clearBtn.onclick = () => {
    cart = [];
    updateCart();
  };

  checkoutBtn.onclick = () => {
    if (cart.length === 0) {
      alert("Кошик порожній!");
      return;
    }

    alert("Замовлення оформлено! ЦЕ ТЕСТОВА ВЕРСІЯ САЙТ ДО КІНЦЯ НЕ ПРОЦЮЄ!!!. Дякуемо за розумвння ❤️  ");
    cart = [];
    updateCart();
  };
});
