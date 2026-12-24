# URBANX Streetwear Online Shopping Website

## Files Included
- `index.html` — Main website structure
- `style.css` — All styling, colors, and responsive layout
- `products.js` — **Edit this file** to change item names, prices, images, and currency
- `app.js` — Handles filtering, search, wishlist, and shopping cart
- `images/` — Folder where you can drop your own local product photos

## How to Run
1. Unzip `urbanx-streetwear-store.zip`.
2. Double-click `index.html` to open it in any web browser.

## How to Easily Change Item Names, Prices & Images
Open `products.js` in any text editor (Notepad, VS Code, etc.):
```js
const CURRENCY = "$"; // Change to "₹", "€", etc.

const PRODUCTS = [
  {
    id: 1,
    name: "CHAOS TEE - BLACK",
    price: 49.00,
    category: "T-Shirts",
    image: "images/my-tshirt.jpg", // or paste any image URL
    colors: ["#111111", "#ffffff"]
  }
];
```
Save `products.js` and refresh your browser to see your changes instantly!
