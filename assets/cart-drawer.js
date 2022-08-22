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

    async update(key, qty) {
      await fetch('/cart/change.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: key, quantity: Math.max(0, qty) })
      });
      this.refresh();
    },

    formatMoney(cents) {
      return Shopify.formatMoney ? Shopify.formatMoney(cents) : (cents / 100).toFixed(2);
    },

    close() { this.open = false; }
  };
};
