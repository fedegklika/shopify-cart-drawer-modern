# 🛒 Shopify Cart Drawer — Modern

Drop-in, dependency-light cart drawer for any Shopify theme (Dawn, Craftsman, custom). Zero jQuery, Alpine.js-powered, smooth animations, upsells, free-shipping progress bar.

![Shopify](https://img.shields.io/badge/Shopify-96BF48?style=for-the-badge&logo=shopify&logoColor=white)
![Liquid](https://img.shields.io/badge/Liquid-4FC08D?style=for-the-badge)
![Size](https://img.shields.io/badge/Bundle-<8KB-blue?style=for-the-badge)
![Alpine.js](https://img.shields.io/badge/Alpine.js-8BC0D0?style=for-the-badge&logo=alpine.js&logoColor=black)

## ✨ Features

- 🧵 Pure Liquid + Alpine.js (no heavy framework)
- ⚡ < 8KB added to theme
- 🎯 Free-shipping progress bar
- 🔁 Upsell slot (recommended products block)
- 📦 Qty update without page reload (Ajax Cart API)
- ♿ Accessible: focus trap, ESC to close, aria-live
- 🎨 CSS variables for full theming

## 🚀 Install

1. Copy `snippets/cart-drawer.liquid` to your theme's `snippets/`
2. Include in `theme.liquid`:
   ```liquid
   {% render 'cart-drawer' %}
   ```
3. Add Alpine.js (if not already): `<script defer src="https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js"></script>`

## 📖 Customizing

See `theme-settings/cart-drawer.json` for merchant-editable settings.

## 🧪 Testing

E2E tests via Playwright. Point at your dev store:

```bash
SHOP_URL=https://your-dev.myshopify.com npx playwright test
```

## 📄 License

MIT

<sub>Built by [Federico Klikaylo](https://klikaylo.dev) · MIT licensed</sub>
