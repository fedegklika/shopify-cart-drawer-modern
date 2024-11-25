// Alpine.js component for the cart drawer
window.cartDrawer = function() {
  return {
    open: false,
    lines: [],
    subtotal: 0,

    init() {
      this.refresh();
      document.addEventListener('cart:change', () => this.refresh());
    },

    async refresh() {
      const res = await fetch('/cart.js');
      const cart = await res.json();
      this.lines = cart.items;
      this.subtotal = cart.total_price;
    },

    _updateDebounce: null,

    async update(key, qty) {
      await fetch('/cart/change.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: key, quantity: Math.max(0, qty) })
      });
      this.refresh();
    },

    formatMoney(cents) {
      try { return Shopify.formatMoney(cents, "{{ shop.money_format }}"); } catch { return (cents / 100).toFixed(2); }
    },

    close() { this.open = false; }
  };
};

function trapFocus(container) {
  const focusables = container.querySelectorAll('button, a, input, [tabindex]:not([tabindex="-1"])');
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  container.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}
