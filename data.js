/* ============================================================
   Product Dataset — with live images & descriptions
   Images hotlinked from Unsplash CDN (permitted for embedding)
   ============================================================ */
const PRODUCTS = [
  {
    id: 1, name: "Wireless Headphones", category: "Electronics",
    price: 79.99, oldPrice: 99.99, rating: 4.5, stock: 23,
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    desc: "Immersive over-ear wireless headphones with active noise cancellation and a 30-hour battery life. Plush memory-foam ear cups keep you comfortable for hours, while Bluetooth 5.3 ensures a stable, lag-free connection.",
    features: ["Active Noise Cancellation", "30-hour battery", "Bluetooth 5.3", "Built-in microphone"]
  },
  {
    id: 2, name: "Smart Watch Pro", category: "Electronics",
    price: 199.99, oldPrice: 249.99, rating: 4.2, stock: 12,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    desc: "Track your health and stay connected with this premium smartwatch. Features heart-rate monitoring, GPS, sleep tracking, and a vivid AMOLED display that's readable even in bright sunlight.",
    features: ["Heart-rate & SpO2", "Built-in GPS", "AMOLED display", "5 ATM water resistant"]
  },
  {
    id: 3, name: "Mechanical Keyboard", category: "Electronics",
    price: 119.99, oldPrice: 139.99, rating: 4.8, stock: 40,
    img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
    desc: "A tactile, hot-swappable mechanical keyboard with per-key RGB lighting. Designed for both gamers and typists who crave that satisfying click and rock-solid build quality.",
    features: ["Hot-swappable switches", "Per-key RGB", "Aluminum frame", "USB-C detachable"]
  },
  {
    id: 4, name: "4K Action Camera", category: "Electronics",
    price: 249.00, oldPrice: 299.00, rating: 4.0, stock: 8,
    img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80",
    desc: "Capture every adventure in stunning 4K/60fps. Waterproof to 10m without a case, with electronic image stabilization that keeps your footage buttery smooth.",
    features: ["4K/60fps video", "Waterproof to 10m", "Image stabilization", "Wi-Fi & app control"]
  },
  {
    id: 5, name: "Bluetooth Speaker", category: "Electronics",
    price: 45.50, oldPrice: 59.99, rating: 3.9, stock: 60,
    img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    desc: "Big, room-filling sound in a pocket-sized package. IPX7 waterproofing makes it perfect for the pool or shower, and the 12-hour battery keeps the party going.",
    features: ["360° sound", "IPX7 waterproof", "12-hour battery", "Pairs in stereo"]
  },
  {
    id: 6, name: "Running Shoes", category: "Fashion",
    price: 89.99, oldPrice: 109.99, rating: 4.4, stock: 35,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    desc: "Lightweight running shoes with responsive cushioning and a breathable knit upper. Engineered to reduce fatigue on long runs and everyday wear alike.",
    features: ["Responsive foam midsole", "Breathable knit", "Lightweight 240g", "Durable rubber outsole"]
  },
  {
    id: 7, name: "Leather Backpack", category: "Fashion",
    price: 64.00, oldPrice: 84.00, rating: 4.6, stock: 18,
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    desc: "A timeless full-grain leather backpack with a padded laptop sleeve that fits up to 15\". Ages beautifully and only looks better with time.",
    features: ["Full-grain leather", "Fits 15\" laptop", "Water-resistant lining", "Lifetime hardware"]
  },
  {
    id: 8, name: "Sunglasses Classic", category: "Fashion",
    price: 24.99, oldPrice: 39.99, rating: 3.7, stock: 90,
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
    desc: "Classic polarized sunglasses that cut glare and protect against 100% of UVA/UVB rays. A versatile shape that suits almost any face.",
    features: ["Polarized lenses", "100% UV protection", "Spring hinges", "Includes case"]
  },
  {
    id: 9, name: "Denim Jacket", category: "Fashion",
    price: 59.95, oldPrice: 79.95, rating: 4.1, stock: 22,
    img: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600&q=80",
    desc: "An everyday denim jacket in a relaxed, modern fit. Heavy-weight cotton denim that breaks in perfectly and layers over just about anything.",
    features: ["100% cotton denim", "Relaxed fit", "Button-flap pockets", "Unisex sizing"]
  },
  {
    id: 10, name: "Cotton T-Shirt", category: "Fashion",
    price: 14.99, oldPrice: 19.99, rating: 4.3, stock: 200,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    desc: "A soft, breathable everyday tee made from 100% organic ring-spun cotton. Pre-shrunk so it keeps its shape wash after wash.",
    features: ["Organic cotton", "Pre-shrunk", "Tagless comfort", "10 colors available"]
  },
  {
    id: 11, name: "Non-Stick Pan Set", category: "Home",
    price: 39.99, oldPrice: 54.99, rating: 4.5, stock: 27,
    img: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80",
    desc: "A 3-piece non-stick frying pan set with ergonomic stay-cool handles. The triple-layer coating means you can cook with little to no oil.",
    features: ["Triple-layer coating", "Stay-cool handles", "Dishwasher safe", "PFOA-free"]
  },
  {
    id: 12, name: "Coffee Maker", category: "Home",
    price: 89.00, oldPrice: 119.00, rating: 4.7, stock: 15,
    img: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&q=80",
    desc: "Programmable drip coffee maker with a 12-cup glass carafe and a built-in timer so you wake up to fresh coffee. Keep-warm plate holds the perfect temperature.",
    features: ["12-cup carafe", "Programmable timer", "Keep-warm plate", "Reusable filter"]
  },
  {
    id: 13, name: "Desk Lamp LED", category: "Home",
    price: 29.99, oldPrice: 44.99, rating: 4.0, stock: 50,
    img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    desc: "An adjustable LED desk lamp with three color temperatures and stepless dimming. The USB charging port keeps your phone topped up while you work.",
    features: ["3 color modes", "Stepless dimming", "USB charging port", "Foldable arm"]
  },
  {
    id: 14, name: "Throw Pillow Set", category: "Home",
    price: 22.50, oldPrice: 32.50, rating: 3.8, stock: 70,
    img: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?w=600&q=80",
    desc: "Set of two soft velvet throw pillows that instantly refresh any couch or bed. Hidden zippers make the covers easy to remove and wash.",
    features: ["Soft velvet covers", "Set of 2", "Removable & washable", "Plush filling included"]
  },
  {
    id: 15, name: "Indoor Plant Pot", category: "Home",
    price: 18.00, oldPrice: 26.00, rating: 4.2, stock: 80,
    img: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80",
    desc: "A minimalist ceramic planter with a bamboo drainage tray. Brings a clean, modern touch to any windowsill or desk.",
    features: ["Ceramic finish", "Bamboo drainage tray", "Drainage hole", "Fits 4-5\" plants"]
  },
  {
    id: 16, name: "Yoga Mat Premium", category: "Sports",
    price: 34.99, oldPrice: 49.99, rating: 4.6, stock: 45,
    img: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600&q=80",
    desc: "An extra-thick 6mm yoga mat with a non-slip, double-sided texture. Cushions your joints during floor work and rolls up tight for easy carrying.",
    features: ["6mm cushioning", "Non-slip surface", "Eco-friendly TPE", "Carry strap included"]
  },
  {
    id: 17, name: "Dumbbell Set 20kg", category: "Sports",
    price: 129.00, oldPrice: 169.00, rating: 4.8, stock: 10,
    img: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=600&q=80",
    desc: "An adjustable dumbbell set that replaces a whole rack of weights. Quickly dial in the resistance you need, from light reps to heavy lifts.",
    features: ["Adjustable to 20kg", "Space-saving design", "Quick-dial weight", "Non-slip grip"]
  },
  {
    id: 18, name: "Soccer Ball", category: "Sports",
    price: 27.99, oldPrice: 37.99, rating: 4.1, stock: 65,
    img: "https://images.unsplash.com/photo-1614632537190-23e4146777db?w=600&q=80",
    desc: "A match-quality size-5 soccer ball with a durable, machine-stitched panel construction that holds its shape and air pressure game after game.",
    features: ["Official size 5", "Machine-stitched", "All-weather cover", "Great air retention"]
  },
  {
    id: 19, name: "Tennis Racket", category: "Sports",
    price: 74.50, oldPrice: 99.50, rating: 3.9, stock: 20,
    img: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600&q=80",
    desc: "A lightweight graphite tennis racket with an oversized sweet spot — forgiving for beginners yet responsive enough for improving players.",
    features: ["Graphite frame", "Oversized head", "Pre-strung", "Shock-absorbing grip"]
  },
  {
    id: 20, name: "Mystery Novel", category: "Books",
    price: 12.99, oldPrice: 17.99, rating: 4.4, stock: 120,
    img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80",
    desc: "A gripping page-turner full of twists you won't see coming. The kind of mystery that keeps you up until 2 a.m. just to read one more chapter.",
    features: ["Paperback, 384 pages", "Bestselling author", "Award-nominated", "Book-club favorite"]
  },
  {
    id: 21, name: "Cookbook Deluxe", category: "Books",
    price: 28.00, oldPrice: 38.00, rating: 4.7, stock: 33,
    img: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=600&q=80",
    desc: "Over 150 approachable recipes with a full-color photo for every dish. From weeknight dinners to weekend showstoppers, beautifully presented.",
    features: ["150+ recipes", "Full-color photos", "Hardcover", "Step-by-step guides"]
  },
  {
    id: 22, name: "Sci-Fi Collection", category: "Books",
    price: 45.99, oldPrice: 64.99, rating: 4.9, stock: 14,
    img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80",
    desc: "A boxed set of three landmark science-fiction novels exploring distant worlds and big ideas. A must-have for any serious sci-fi shelf.",
    features: ["3-book boxed set", "Collector's edition", "Bonus artwork", "Premium binding"]
  },
  {
    id: 23, name: "Gaming Mouse", category: "Electronics",
    price: 49.99, oldPrice: 69.99, rating: 4.3, stock: 38,
    img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80",
    desc: "A high-precision gaming mouse with a 16,000 DPI sensor and ultra-light honeycomb shell. Programmable buttons give you the edge in every match.",
    features: ["16,000 DPI sensor", "Lightweight shell", "6 programmable buttons", "RGB lighting"]
  },
  {
    id: 24, name: "Wool Beanie", category: "Fashion",
    price: 16.99, oldPrice: 24.99, rating: 4.0, stock: 110,
    img: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80",
    desc: "A cozy ribbed-knit beanie made from a soft merino-wool blend. Warm without being itchy, and stretchy enough to fit most head sizes.",
    features: ["Merino-wool blend", "Ribbed knit", "One size fits most", "Machine washable"]
  }
];

/* Hero banners for the homepage carousel */
const BANNERS = [
  {
    title: "Sound that moves you",
    subtitle: "Up to 40% off audio gear",
    cta: "Shop Electronics",
    link: "#/category/Electronics",
    img: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1200&q=80"
  },
  {
    title: "Refresh your wardrobe",
    subtitle: "New-season fashion has landed",
    cta: "Shop Fashion",
    link: "#/category/Fashion",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=80"
  },
  {
    title: "Today's hottest deals",
    subtitle: "Limited-time savings across the store",
    cta: "See Deals",
    link: "#/deals",
    img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=80"
  }
];

/* Category tiles for the homepage */
const CATEGORY_TILES = [
  { name: "Electronics", img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80" },
  { name: "Fashion",     img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80" },
  { name: "Home",        img: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&q=80" },
  { name: "Sports",      img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&q=80" },
  { name: "Books",       img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80" }
];