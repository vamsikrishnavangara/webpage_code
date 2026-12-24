// =====================================================================
// EASY PRODUCT & CATEGORY EDITOR
// Change item names, prices, images, or add new items right here!
// Tip: For local images, put them in the "images/" folder and use:
//      image: "images/my-shirt.jpg"
// =====================================================================

const CURRENCY = "$"; // Change to "₹", "€", "£", etc.

const CATEGORIES = [
  {
    name: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "T-Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Pants",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Jackets",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80"
  }
  {
    name: "sarees",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80"
  }
];

const PRODUCTS = [
  {
    id: 1,
    name: "Mangalagiri saree",
    price: 1200.00,
    category: "sarees",
    image: "                               ",
    colors: ["#111111", "#ffffff"]
  },
  {
    id: 2,
    name: "WASHED HOODIE - CHARCOAL",
    price: 89.00,
    category: "Hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
    colors: ["#222222", "#6b7280"]
  },
  {
    id: 3,
    name: "UTILITY CARGO PANTS - BLACK",
    price: 99.00,
    category: "Pants",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80",
    colors: ["#111111", "#556b2f"]
  },
  {
    id: 4,
    name: "SKETCH TEE - SAND",
    price: 45.00,
    category: "T-Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
    colors: ["#d6cbb8", "#111111"]
  },
  {
    id: 5,
    name: "URBANX CAP - BLACK",
    price: 45.00,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80",
    colors: ["#111111", "#9ca3af"]
  },
  {
    id: 6,
    name: "SOCIETY HOODIE - OLIVE",
    price: 89.00,
    category: "Hoodies",
    image: "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?auto=format&fit=crop&w=600&q=80",
    colors: ["#4b5320", "#111111"]
  }
];
