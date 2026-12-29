const STORE_CONFIG = {
  "brandName": "SRINIVASA HANDLOOMS",
  "logoImage": "",
  "eyebrow": "NEW COLLECTION",
  "headlineLine1": "BUILT DIFFERENT.",
  "headlineLine2": "MADE TO",
  "headlineHighlight": "STAND OUT.",
  "subtitle": "Quality sarees, dresses, shirting & panting, kids wear, towels & bedsheets.",
  "heroImage": "",
  "announcementLeft": "🚚 FREE SHIPPING ON ORDERS OVER ₹2999",
  "announcementCenter": "🔥 Extra 10% OFF YOUR FIRST ORDER | CODE: WELCOME10",
  "currency": "₹"
};

const MAIN_CATEGORIES = [
  "ALL",
  "Men",
  "Women",
  "Child",
  "Home"
];

const CATEGORIES = [
  {
    "name": "Sarees",
    "main": "Women",
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
  },
  {
    "name": "Dresses",
    "main": "Women",
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
  },
  {
    "name": "Shirting",
    "main": "Men",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    "name": "Panting",
    "main": "Men",
    "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80"
  },
  {
    "name": "Kids Wear",
    "main": "Child",
    "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80"
  },
  {
    "name": "Towels",
    "main": "Home",
    "image": "https://images.unsplash.com/photo-1583845112203-29329902332e?auto=format&fit=crop&w=600&q=80"
  },
  {
    "name": "Bedsheets",
    "main": "Home",
    "image": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80"
  }
];

const PRODUCTS = [
  {
    "id": 1,
    "name": "SILK SAREE - RED GOLD",
    "price": 1499,
    "mainCategory": "Women",
    "category": "Sarees",
    "image": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
    "colors": [
      "#b91c1c",
      "#eab308"
    ]
  },
  {
    "id": 2,
    "name": "COTTON DRESS - FLORAL",
    "price": 899,
    "mainCategory": "Women",
    "category": "Dresses",
    "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
    "colors": [
      "#f43f5e",
      "#ffffff"
    ]
  },
  {
    "id": 3,
    "name": "COTTON SHIRTING - WHITE",
    "price": 699,
    "mainCategory": "Men",
    "category": "Shirting",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
    "colors": [
      "#ffffff",
      "#111111"
    ]
  },
  {
    "id": 4,
    "name": "FORMAL PANTING - CHARCOAL",
    "price": 899,
    "mainCategory": "Men",
    "category": "Panting",
    "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80",
    "colors": [
      "#333333",
      "#1e293b"
    ]
  },
  {
    "id": 5,
    "name": "KIDS CASUAL SET",
    "price": 599,
    "mainCategory": "Child",
    "category": "Kids Wear",
    "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
    "colors": [
      "#3b82f6",
      "#f59e0b"
    ]
  },
  {
    "id": 6,
    "name": "SOFT COTTON TOWEL SET",
    "price": 399,
    "mainCategory": "Home",
    "category": "Towels",
    "image": "https://images.unsplash.com/photo-1583845112203-29329902332e?auto=format&fit=crop&w=600&q=80",
    "colors": [
      "#e5e7eb",
      "#64748b"
    ]
  },
  {
    "id": 7,
    "name": "KING SIZE BEDSHEET SET",
    "price": 1199,
    "mainCategory": "Home",
    "category": "Bedsheets",
    "image": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80",
    "colors": [
      "#f8fafc",
      "#475569"
    ]
  },
  {
    "id": 8,
    "name": "MANGALAGIRI PATTU",
    "price": 1400,
    "mainCategory": "Women",
    "category": "Sarees",
    "image": "images/sarees/mangalagiri pattu - 1400 - saree.jpg",
    "colors": [
      "#111111",
      "#d4ff32"
    ]
  },
  {
    "id": 9,
    "name": "LENION WORK",
    "price": 1000,
    "mainCategory": "Women",
    "category": "Dresses",
    "image": "images/dresses/lenion work - 1000 - dresses.jpg",
    "colors": [
      "#111111",
      "#d4ff32"
    ]
  },
  {
    "id": 10,
    "name": "COTTON SHIRT",
    "price": 800,
    "mainCategory": "Men",
    "category": "Shirting",
    "image": "images/shirting/cotton shirt - 800 - shirting.jpg",
    "colors": [
      "#111111",
      "#d4ff32"
    ]
  }
];

const AUTO_IMAGE_FILES = [];
function mapCategoryAlias(rawCat) {
  const s = (rawCat || "").toLowerCase().trim();
  if (s.includes("saree") || s.includes("sari") || s.includes("pattu")) return { category: "Sarees", mainCategory: "Women", folder: "sarees" };
  if (s.includes("dress") || s.includes("kurti") || s.includes("material") || s.includes("meterial") || s.includes("chudidar")) return { category: "Dresses", mainCategory: "Women", folder: "dresses" };
  if (s.includes("shirt")) return { category: "Shirting", mainCategory: "Men", folder: "shirting" };
  if (s.includes("pant") || s.includes("trouser") || s.includes("suiting")) return { category: "Panting", mainCategory: "Men", folder: "panting" };
  if (s.includes("kid") || s.includes("child") || s.includes("baby")) return { category: "Kids Wear", mainCategory: "Child", folder: "kids" };
  if (s.includes("towel") || s.includes("napkin") || s.includes("lungi")) return { category: "Towels", mainCategory: "Home", folder: "towels" };
  if (s.includes("bed") || s.includes("sheet") || s.includes("pillow")) return { category: "Bedsheets", mainCategory: "Home", folder: "bedsheets" };
  return { category: "Sarees", mainCategory: "Women", folder: "sarees" };
}

function parseImageFileToProduct(entry, nextId) {
  // Strip leading images/ if user pasted it
  const cleanEntry = entry.replace(/^images\//i, "").trim();
  const hasFolder = cleanEntry.includes("/");
  const fileNameOnly = hasFolder ? cleanEntry.split("/").pop() : cleanEntry;
  const folderFromPath = hasFolder ? cleanEntry.split("/")[0] : "";

  // Remove file extension (.jpg, .png, .webp, .jpeg)
  const baseName = fileNameOnly.replace(/\.(jpg|jpeg|png|webp|gif)$/i, "").trim();

  // Split by "-" -> "mangalagiri pattu - 1400 - saree"
  const parts = baseName.split("-").map(p => p.trim()).filter(Boolean);
  const name = parts[0] ? parts[0].toUpperCase() : "NEW PRODUCT";
  const priceNum = parts[1] ? Number(parts[1].replace(/[^\d.]/g, "")) : 0;
  const catInfo = mapCategoryAlias(parts[2] || folderFromPath);

  const finalFolder = folderFromPath || catInfo.folder;
  return {
    id: nextId,
    name: name,
    price: isNaN(priceNum) ? 0 : priceNum,
    mainCategory: catInfo.mainCategory,
    category: catInfo.category,
    image: `images/${finalFolder}/${fileNameOnly}`,
    colors: ["#111111", "#d4ff32"]
  };
}
