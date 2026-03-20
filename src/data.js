// Product image map (Unsplash)
export const IMG_MAP = {
  "Laptop Pro 15":       "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80",
  "Wireless Mouse":      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
  "Ergonomic Chair":     "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&q=80",
  "USB-C Hub 7-in-1":   "https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=400&q=80",
  "Notebook Pack":       "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80",
  "LED Desk Lamp":       "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80",
  "Mechanical Keyboard": "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80",
  "Steel Water Bottle":  "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80",
  "Office Desk":         "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&q=80",
  "Wireless Headphones": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
};

export const CAT_EMOJI = {
  "Electronics": "💻",
  "Furniture": "🪑",
  "Clothing": "👕",
  "Stationery": "✏️",
  "Tools & Hardware": "🔧",
  "Food & FMCG": "🍱",
  "Other": "📦",
};

export function getProductImg(name, imgUrl) {
  if (imgUrl && imgUrl.startsWith("http")) return imgUrl;
  return IMG_MAP[name] || null;
}

export function getFallback(cat) {
  return CAT_EMOJI[cat] || "📦";
}

export const INITIAL_PRODUCTS = [
  { id:1,  name:"Laptop Pro 15",       cat:"Electronics",      price:54999, stock:12, brand:"Dell",     sku:"ELEC-001", alert:5,  imgUrl:"", desc:"High performance laptop, 16GB RAM and 512GB SSD." },
  { id:2,  name:"Wireless Mouse",       cat:"Electronics",      price:899,   stock:45, brand:"Logitech", sku:"ELEC-002", alert:10, imgUrl:"", desc:"Ergonomic wireless mouse with 1 year battery life." },
  { id:3,  name:"Ergonomic Chair",      cat:"Furniture",        price:8499,  stock:6,  brand:"Godrej",   sku:"FURN-001", alert:3,  imgUrl:"", desc:"Fully adjustable lumbar support chair for office use." },
  { id:4,  name:"USB-C Hub 7-in-1",    cat:"Electronics",      price:1299,  stock:30, brand:"Anker",    sku:"ELEC-003", alert:8,  imgUrl:"", desc:"7 port hub with HDMI USB 3.0 and SD card slot." },
  { id:5,  name:"Notebook Pack",        cat:"Stationery",       price:249,   stock:100,brand:"Classmate",sku:"STAT-001", alert:20, imgUrl:"", desc:"Pack of 5 A4 ruled spiral notebooks." },
  { id:6,  name:"LED Desk Lamp",        cat:"Furniture",        price:1199,  stock:3,  brand:"Philips",  sku:"FURN-002", alert:5,  imgUrl:"", desc:"Touch control LED lamp with 3 brightness settings." },
  { id:7,  name:"Mechanical Keyboard",  cat:"Electronics",      price:3299,  stock:18, brand:"Corsair",  sku:"ELEC-004", alert:5,  imgUrl:"", desc:"Mechanical keyboard with tactile switches and RGB." },
  { id:8,  name:"Steel Water Bottle",   cat:"Other",            price:499,   stock:0,  brand:"Milton",   sku:"OTH-001",  alert:10, imgUrl:"", desc:"750ml insulated stainless steel water bottle." },
  { id:9,  name:"Office Desk",          cat:"Furniture",        price:12999, stock:4,  brand:"IKEA",     sku:"FURN-003", alert:2,  imgUrl:"", desc:"Modern desk with built-in cable management." },
  { id:10, name:"Wireless Headphones",  cat:"Electronics",      price:4999,  stock:9,  brand:"Sony",     sku:"ELEC-005", alert:5,  imgUrl:"", desc:"Over ear wireless headphones with ANC." },
];

export const CATEGORIES = [
  "Electronics", "Furniture", "Clothing",
  "Stationery", "Tools & Hardware", "Food & FMCG", "Other"
];

export const VALID_USER = "admin";
export const VALID_PASS = "nithish123";
