document.addEventListener('DOMContentLoaded', () => {
  const cart = [];
  const cartBadge = document.getElementById('cartBadge');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartTotalEl = document.getElementById('cartTotal');
  const clearCartBtn = document.getElementById('clearCartBtn');
  const toastEl = document.getElementById('cartToast');
  const toastMsgEl = document.getElementById('cartToastMessage');
  const cartToast = toastEl ? new bootstrap.Toast(toastEl, { delay: 2200 }) : null;

  // Render cart items and total inside the modal
  const renderCart = () => {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartBadge) {
      cartBadge.firstChild.nodeValue = `${totalCount} `;
    }

    if (!cartItemsList || !cartTotalEl) return;

    if (cart.length === 0) {
      cartItemsList.innerHTML =
        '<li class="list-group-item text-muted text-center py-3">Your cart is currently empty.</li>';
      cartTotalEl.textContent = 'RM 0.00';
      return;
    }

    let totalPrice = 0;
    cartItemsList.innerHTML = cart
      .map((item) => {
        const subtotal = item.price * item.qty;
        totalPrice += subtotal;
        return `
          <li class="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <span class="fw-semibold">${item.name}</span>
              <span class="text-muted small ms-2">x${item.qty}</span>
            </div>
            <span class="fw-semibold">RM ${subtotal.toFixed(2)}</span>
          </li>
        `;
      })
      .join('');

    cartTotalEl.textContent = `RM ${totalPrice.toFixed(2)}`;
  };

  // Add to Cart button click handler
  document.querySelectorAll('.add-to-cart-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const name = button.getAttribute('data-name');
      const price = parseFloat(button.getAttribute('data-price'));

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();

      if (toastMsgEl && cartToast) {
        toastMsgEl.textContent = `Added "${name}" (RM ${price.toFixed(2)}) to cart.`;
        cartToast.show();
      }
    });
  });

  // Clear Cart handler
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      cart.length = 0;
      renderCart();
    });
  }

  // Contact form submission feedback
  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.reset();
      if (contactSuccess) {
        contactSuccess.classList.remove('d-none');
      }
    });
  }
});