// Demo catalog for ShopSphere. Used when the Laravel controllers do not pass
// data (mode: 'demo') and as the reference shape for your API resources.
// All names, sellers, prices and reviews here are sample data.

export const categories = [
  { slug: 'electronics', name: 'Electronics', icon: 'cpu', color: '#2457ff', tint: '#e7edff', subs: ['Audio', 'Phones', 'Computers', 'Wearables', 'Cameras', 'Accessories'] },
  { slug: 'fashion', name: 'Fashion', icon: 'shirt', color: '#ff3d68', tint: '#ffe6ec', subs: ['Tops', 'Outerwear', 'Bags', 'Eyewear', 'Hats'] },
  { slug: 'footwear', name: 'Footwear', icon: 'shoe', color: '#ff8a00', tint: '#fff0dc', subs: ['Running', 'Lifestyle', 'Boots'] },
  { slug: 'home-living', name: 'Home & Living', icon: 'sofa', color: '#0f9fbf', tint: '#dff4fa', subs: ['Lighting', 'Furniture', 'Decor', 'Plants'] },
  { slug: 'beauty', name: 'Beauty', icon: 'sparkle', color: '#d63ab0', tint: '#fbe3f5', subs: ['Makeup', 'Fragrance', 'Skincare'] },
  { slug: 'sports', name: 'Sports & Outdoors', icon: 'dumbbell', color: '#12a150', tint: '#e1f6ea', subs: ['Fitness', 'Hydration', 'Team Sports', 'Cycling'] },
  { slug: 'kitchen', name: 'Kitchen', icon: 'cup', color: '#b5651d', tint: '#f8ebdd', subs: ['Drinkware', 'Cookware', 'Appliances'] },
  { slug: 'books-stationery', name: 'Books & Stationery', icon: 'book', color: '#7a4dff', tint: '#eee7ff', subs: ['Books', 'Notebooks', 'Writing', 'Toys & Games'] },
];

export const vendors = [
  { id: 1, slug: 'nordwave-audio', name: 'Nordwave Audio', color: '#2457ff', cover: ['#0b1b5c', '#2457ff'], city: 'Oslo, Norway', since: '2019-03-11', rating: 4.8, reviews: 3120, followers: 18400, products: 0, sales: 52300, response: '98%', shipsIn: '1–2 days', verified: true, status: 'active', tagline: 'Studio-grade sound for everyday listening.', owner: 'Ingrid Halvorsen', email: 'hello@nordwave.example', commission: 0.1 },
  { id: 2, slug: 'pixel-forge', name: 'Pixel Forge', color: '#111827', cover: ['#111827', '#4b5563'], city: 'Austin, USA', since: '2018-07-02', rating: 4.7, reviews: 5480, followers: 26100, products: 0, sales: 81200, response: '96%', shipsIn: '1–3 days', verified: true, status: 'active', tagline: 'Gadgets, desk gear and smart tech, tested by makers.', owner: 'Marcus Lee', email: 'team@pixelforge.example', commission: 0.1 },
  { id: 3, slug: 'urban-thread', name: 'Urban Thread Co.', color: '#ff3d68', cover: ['#5c0b25', '#ff3d68'], city: 'Lisbon, Portugal', since: '2020-01-20', rating: 4.6, reviews: 2210, followers: 14200, products: 0, sales: 33900, response: '94%', shipsIn: '2–4 days', verified: true, status: 'active', tagline: 'Small-batch streetwear made from organic cotton.', owner: 'Beatriz Sousa', email: 'studio@urbanthread.example', commission: 0.12 },
  { id: 4, slug: 'stride-athletics', name: 'Stride Athletics', color: '#ff8a00', cover: ['#6b3200', '#ff8a00'], city: 'Portland, USA', since: '2017-05-15', rating: 4.8, reviews: 6890, followers: 31800, products: 0, sales: 97400, response: '99%', shipsIn: '1–2 days', verified: true, status: 'active', tagline: 'Performance footwear and training gear.', owner: 'Dana Whitfield', email: 'support@stride.example', commission: 0.1 },
  { id: 5, slug: 'hearth-home', name: 'Hearth & Home', color: '#0f9fbf', cover: ['#04394a', '#0f9fbf'], city: 'Copenhagen, Denmark', since: '2021-02-08', rating: 4.7, reviews: 1430, followers: 9800, products: 0, sales: 18700, response: '97%', shipsIn: '3–5 days', verified: true, status: 'active', tagline: 'Calm, considered pieces for the home.', owner: 'Freja Nielsen', email: 'hej@hearthhome.example', commission: 0.12 },
  { id: 6, slug: 'lumen-beauty', name: 'Lumen Beauty', color: '#d63ab0', cover: ['#4d0a3d', '#d63ab0'], city: 'Seoul, South Korea', since: '2020-09-30', rating: 4.9, reviews: 4020, followers: 22500, products: 0, sales: 46100, response: '99%', shipsIn: '2–3 days', verified: true, status: 'active', tagline: 'Clean beauty and skincare with short ingredient lists.', owner: 'Ji-woo Park', email: 'care@lumen.example', commission: 0.15 },
  { id: 7, slug: 'kettle-and-crumb', name: 'Kettle & Crumb', color: '#b5651d', cover: ['#3f210a', '#b5651d'], city: 'Melbourne, Australia', since: '2019-11-12', rating: 4.6, reviews: 1870, followers: 8700, products: 0, sales: 21400, response: '95%', shipsIn: '2–4 days', verified: false, status: 'active', tagline: 'Kitchen tools for slow mornings and good coffee.', owner: 'Liam O\u2019Connor', email: 'hello@kettlecrumb.example', commission: 0.1 },
  { id: 8, slug: 'paperhaus', name: 'Paperhaus', color: '#7a4dff', cover: ['#24125c', '#7a4dff'], city: 'Berlin, Germany', since: '2022-04-04', rating: 4.7, reviews: 980, followers: 6100, products: 0, sales: 12600, response: '93%', shipsIn: '2–3 days', verified: true, status: 'active', tagline: 'Books, notebooks and playful objects for curious minds.', owner: 'Jonas Weber', email: 'post@paperhaus.example', commission: 0.1 },
];

// [name, art, category, sub, vendorId, price, compareAt, rating, reviews, stock, sold, color, tags]
const rows = [
  ['Aurora ANC Wireless Headphones', 'headphones', 'electronics', 'Audio', 1, 189, 249, 4.8, 1284, 42, 3810, '#1f2a44', ['bestseller', 'deal']],
  ['Pulse True Wireless Earbuds', 'earbuds', 'electronics', 'Audio', 1, 79, 99, 4.6, 932, 120, 5120, '#f2f2f2', ['deal']],
  ['Fjord Portable Bluetooth Speaker', 'speaker', 'electronics', 'Audio', 1, 64, null, 4.7, 611, 75, 2210, '#2457ff', ['new']],
  ['Studio Monitor Headphones Pro', 'headphones', 'electronics', 'Audio', 1, 229, null, 4.9, 402, 18, 940, '#b0b6c3', []],
  ['Nova X5 Smartphone 128GB', 'phone', 'electronics', 'Phones', 2, 549, 629, 4.5, 2041, 33, 4100, '#0f1222', ['bestseller', 'deal']],
  ['Vertex 14" Ultrabook', 'laptop', 'electronics', 'Computers', 2, 999, 1149, 4.7, 518, 12, 760, '#9aa3b5', ['deal']],
  ['Orbit Smartwatch Series 3', 'watch', 'electronics', 'Wearables', 2, 199, null, 4.6, 1475, 64, 2880, '#ff3d68', ['bestseller']],
  ['Lumix-style Mirrorless Camera Kit', 'camera', 'electronics', 'Cameras', 2, 749, 849, 4.8, 286, 9, 410, '#20232c', []],
  ['Tactile 75% Mechanical Keyboard', 'keyboard', 'electronics', 'Accessories', 2, 119, null, 4.7, 873, 54, 1990, '#e9e4da', ['new']],
  ['Glide Wireless Mouse', 'mouse', 'electronics', 'Accessories', 2, 39, 49, 4.4, 655, 200, 3300, '#2a2f3d', []],
  ['Organic Heavyweight Tee', 'tshirt', 'fashion', 'Tops', 3, 32, null, 4.6, 742, 310, 6200, '#ffffff', ['bestseller']],
  ['Coastline Linen Shirt', 'tshirt', 'fashion', 'Tops', 3, 58, 72, 4.5, 211, 88, 940, '#cfe3ef', ['deal']],
  ['Harbor Waxed Field Jacket', 'jacket', 'fashion', 'Outerwear', 3, 168, null, 4.8, 190, 26, 520, '#6b5b3e', ['new']],
  ['Everyday Canvas Tote', 'bag', 'fashion', 'Bags', 3, 44, null, 4.7, 388, 140, 2100, '#d8c7a3', []],
  ['Rove Polarized Sunglasses', 'sunglasses', 'fashion', 'Eyewear', 3, 74, 95, 4.4, 265, 70, 1180, '#1b1b1b', ['deal']],
  ['Six-Panel Cotton Cap', 'cap', 'fashion', 'Hats', 3, 26, null, 4.5, 154, 160, 870, '#2457ff', []],
  ['Velocity Road Running Shoe', 'sneaker', 'footwear', 'Running', 4, 129, 150, 4.8, 2310, 95, 7400, '#ff8a00', ['bestseller', 'deal']],
  ['Cloudstep Lifestyle Sneaker', 'sneaker', 'footwear', 'Lifestyle', 4, 98, null, 4.6, 1120, 120, 3900, '#f4f4f4', ['new']],
  ['Ridge Leather Hiking Boot', 'boot', 'footwear', 'Boots', 4, 159, 189, 4.7, 488, 40, 1300, '#7a4a25', []],
  ['Trail Runner GTX', 'sneaker', 'footwear', 'Running', 4, 145, null, 4.7, 702, 58, 1720, '#12a150', []],
  ['Halo Arc Floor Lamp', 'lamp', 'home-living', 'Lighting', 5, 139, 169, 4.7, 233, 22, 610, '#e8c37a', ['deal']],
  ['Nordic Oak Lounge Chair', 'chair', 'home-living', 'Furniture', 5, 349, null, 4.8, 141, 8, 280, '#c49a6c', ['new']],
  ['Monstera in Ceramic Pot', 'plant', 'home-living', 'Plants', 5, 48, null, 4.6, 402, 35, 1650, '#2f8f5b', []],
  ['Stoneware Bud Vase Set', 'vase', 'home-living', 'Decor', 5, 36, 45, 4.5, 176, 66, 720, '#d9d2c5', []],
  ['Bouclé Throw Pillow', 'pillow', 'home-living', 'Decor', 5, 42, null, 4.6, 299, 90, 1100, '#efe7da', ['bestseller']],
  ['Velvet Matte Lipstick', 'lipstick', 'beauty', 'Makeup', 6, 22, null, 4.7, 1890, 400, 9800, '#c2185b', ['bestseller']],
  ['Bloom Eau de Parfum 50ml', 'perfume', 'beauty', 'Fragrance', 6, 86, 110, 4.8, 640, 60, 2300, '#f6c1cf', ['deal']],
  ['Hydra Glow Vitamin C Serum', 'serum', 'beauty', 'Skincare', 6, 34, null, 4.9, 2750, 260, 11200, '#ffb347', ['bestseller', 'new']],
  ['Nude Edit Eyeshadow Palette', 'palette', 'beauty', 'Makeup', 6, 39, 52, 4.6, 812, 110, 3100, '#d9a38a', ['deal']],
  ['Adjustable Dumbbell 24kg', 'dumbbell', 'sports', 'Fitness', 4, 219, 269, 4.7, 530, 30, 1240, '#2a2f3d', ['deal']],
  ['Insulated Steel Bottle 750ml', 'bottle', 'sports', 'Hydration', 4, 29, null, 4.8, 1630, 500, 8700, '#12a150', ['bestseller']],
  ['Pro Match Football', 'ball', 'sports', 'Team Sports', 4, 35, null, 4.5, 388, 150, 1900, '#ffffff', []],
  ['Aero Cycling Helmet', 'helmet', 'sports', 'Cycling', 4, 89, 110, 4.6, 214, 45, 680, '#2457ff', ['new']],
  ['Non-Slip Yoga Mat 6mm', 'mat', 'sports', 'Fitness', 4, 45, null, 4.7, 941, 130, 4300, '#7a4dff', []],
  ['Pour-Over Coffee Kettle', 'kettle', 'kitchen', 'Appliances', 7, 69, 85, 4.7, 455, 48, 1500, '#20232c', ['deal']],
  ['Speckled Ceramic Mug Set', 'mug', 'kitchen', 'Drinkware', 7, 32, null, 4.8, 672, 140, 3600, '#e9e2d6', ['bestseller']],
  ['Cast Iron Skillet 26cm', 'pan', 'kitchen', 'Cookware', 7, 54, null, 4.8, 801, 75, 2900, '#2a2a2a', []],
  ['Chef Knife 20cm Damascus', 'knife', 'kitchen', 'Cookware', 7, 98, 129, 4.7, 318, 25, 920, '#c0c6d2', ['new']],
  ['The Quiet Craft (Hardcover)', 'book', 'books-stationery', 'Books', 8, 24, null, 4.6, 520, 200, 2800, '#7a4dff', []],
  ['Dot Grid Notebook A5', 'notebook', 'books-stationery', 'Notebooks', 8, 18, null, 4.8, 1420, 600, 9100, '#ff3d68', ['bestseller']],
  ['Brass Fountain Pen', 'pen', 'books-stationery', 'Writing', 8, 46, 58, 4.7, 233, 70, 640, '#c9a227', ['deal']],
  ['Wind-Up Tin Robot', 'robot', 'books-stationery', 'Toys & Games', 8, 28, null, 4.5, 190, 85, 770, '#ff8a00', ['new']],
  ['Wooden Stacking Blocks', 'blocks', 'books-stationery', 'Toys & Games', 8, 34, null, 4.8, 288, 90, 1350, '#12a150', []],
  ['Aurora ANC Ear Cushions', 'earbuds', 'electronics', 'Audio', 1, 19, null, 4.3, 120, 300, 800, '#1f2a44', []],
];

const colorOptions = {
  electronics: [['Midnight', '#1f2a44'], ['Silver', '#c8ccd4'], ['Blue', '#2457ff']],
  fashion: [['Ivory', '#f6f2ea'], ['Black', '#151515'], ['Sage', '#9cb29a'], ['Navy', '#1f2a44']],
  footwear: [['Orange', '#ff8a00'], ['White', '#f4f4f4'], ['Forest', '#12a150'], ['Black', '#151515']],
  sports: [['Green', '#12a150'], ['Blue', '#2457ff'], ['Black', '#151515']],
  'home-living': [['Natural', '#d9c7a8'], ['Charcoal', '#3a3d45']],
  beauty: [],
  kitchen: [['Black', '#20232c'], ['Cream', '#e9e2d6']],
  'books-stationery': [],
};
const sizeOptions = {
  fashion: ['XS', 'S', 'M', 'L', 'XL'],
  footwear: ['39', '40', '41', '42', '43', '44', '45'],
};
const blurbs = {
  electronics: 'Engineered for everyday reliability with a clean, minimal design. Pairs instantly, charges fast and is backed by a 2-year seller warranty.',
  fashion: 'Cut from soft, durable fabric with a relaxed modern fit. Pre-washed to minimise shrinkage and designed to look better with every wear.',
  footwear: 'A responsive midsole, breathable upper and grippy rubber outsole keep you comfortable from the first mile to the last.',
  'home-living': 'Thoughtfully designed to bring warmth and calm to any room. Made from responsibly sourced materials and built to last for years.',
  beauty: 'Formulated with a short list of gentle, skin-loving ingredients. Dermatologist tested, cruelty-free and suitable for sensitive skin.',
  sports: 'Built to handle hard training sessions and long weekends outdoors. Lightweight, durable and easy to clean.',
  kitchen: 'Made for daily use in real kitchens. Balanced, durable and easy to care for — the kind of tool you reach for every morning.',
  'books-stationery': 'Crafted with care for people who love to think on paper. A small everyday object that makes the work feel better.',
};
const specsFor = (cat, p) => ({
  electronics: { Brand: vendors[p.vendorId - 1].name, Connectivity: 'Bluetooth 5.3, USB‑C', Battery: 'Up to 30 hours', Warranty: '2 years', 'In the box': 'Device, USB‑C cable, quick start guide' },
  fashion: { Material: '100% organic cotton', Fit: 'Relaxed', Care: 'Machine wash cold', Origin: 'Made in Portugal' },
  footwear: { Upper: 'Engineered mesh', Midsole: 'EVA foam', Drop: '8 mm', Weight: '265 g (size 42)' },
  'home-living': { Material: 'Oak, steel and linen', Dimensions: 'See product images', Assembly: 'Minimal, tools included', Warranty: '1 year' },
  beauty: { Volume: '30–50 ml', 'Skin type': 'All skin types', 'Cruelty-free': 'Yes', 'Shelf life': '12 months after opening' },
  sports: { Material: 'Steel / TPE', Weight: 'Varies by option', Warranty: '1 year', Use: 'Indoor and outdoor' },
  kitchen: { Material: 'Stainless steel / stoneware', 'Dishwasher safe': 'Yes', Capacity: 'See listing', Warranty: '1 year' },
  'books-stationery': { Pages: '192', Paper: '100 gsm, acid-free', Size: 'A5 (148 × 210 mm)', Binding: 'Lay-flat' },
})[cat];

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const now = Date.now();
const day = 86400000;

export const products = rows.map((r, i) => {
  const [name, art, category, sub, vendorId, price, compareAt, rating, reviews, stock, sold, color, tags] = r;
  const p = {
    id: i + 1, slug: slug(name), name, art, category, sub, vendorId, price, compareAt, rating, reviewsCount: reviews,
    stock, sold, color, tags, sku: `SS-${String(vendorId).padStart(2, '0')}-${String(1000 + i)}`,
    images: [], // URLs from your API; empty → illustrated placeholders
    colors: colorOptions[category] || [],
    sizes: sizeOptions[category] || [],
    description: blurbs[category],
    status: i % 17 === 9 ? 'pending' : 'active',
    createdAt: new Date(now - (i * 3 + 2) * day).toISOString(),
    dealEndsAt: tags.includes('deal') ? new Date(now + ((i % 4) + 1) * day + 5 * 3600000).toISOString() : null,
  };
  p.specs = specsFor(category, p);
  return p;
});
vendors.forEach(v => { v.products = products.filter(p => p.vendorId === v.id).length; });

export const brandsFor = list => [...new Set(list.map(p => vendors[p.vendorId - 1].name))];

const reviewers = ['Amara O.', 'Daniel K.', 'Priya S.', 'Tomás R.', 'Hannah W.', 'Kenji M.', 'Leila A.', 'Owen B.', 'Sofia G.', 'Rafiq H.', 'Chloe D.', 'Mateo F.'];
const reviewTexts = [
  ['Exactly as described', 'Arrived quickly and well packed. Quality is better than I expected for the price — would buy from this seller again.'],
  ['Great value', 'Does everything I need. The finish feels premium and the seller answered my question within an hour.'],
  ['Love it', 'I have used it daily for a few weeks now and it still feels brand new. Highly recommend.'],
  ['Good, minor nitpick', 'Very happy overall. Packaging could be a little more eco-friendly, but the product itself is excellent.'],
  ['Second purchase', 'Bought one for myself and liked it so much I ordered another as a gift. Fast shipping both times.'],
  ['Solid quality', 'Well made and sturdy. Colour is slightly different from the photos but still looks great.'],
];
export function reviewsFor(product, count = 6) {
  return Array.from({ length: count }, (_, k) => {
    const t = reviewTexts[(product.id + k) % reviewTexts.length];
    const stars = Math.max(3, Math.min(5, Math.round(product.rating + ((k % 3) - 1) * 0.6)));
    return { id: product.id * 100 + k, author: reviewers[(product.id * 3 + k) % reviewers.length], rating: stars, title: t[0], body: t[1], date: new Date(now - (k * 9 + product.id) * day).toISOString(), verified: k % 4 !== 3, helpful: (product.id * 7 + k * 5) % 40, productId: product.id };
  });
}
export function ratingBreakdown(product) {
  const r = product.rating;
  const five = Math.round(40 + (r - 4) * 50);
  const four = Math.round((100 - five) * 0.6);
  const three = Math.round((100 - five - four) * 0.6);
  const two = Math.round((100 - five - four - three) * 0.6);
  return [five, four, three, two, Math.max(0, 100 - five - four - three - two)];
}

export const coupons = [
  { code: 'WELCOME10', type: 'percent', value: 10, min: 0, description: '10% off your first order', active: true, uses: 1824, expires: new Date(now + 60 * day).toISOString() },
  { code: 'SHIPFREE', type: 'shipping', value: 0, min: 30, description: 'Free shipping on orders over $30', active: true, uses: 3310, expires: new Date(now + 30 * day).toISOString() },
  { code: 'SAVE25', type: 'fixed', value: 25, min: 150, description: '$25 off orders over $150', active: true, uses: 642, expires: new Date(now + 14 * day).toISOString() },
  { code: 'SUMMER20', type: 'percent', value: 20, min: 50, description: 'Seasonal 20% off', active: false, uses: 5120, expires: new Date(now - 40 * day).toISOString() },
];

export const shippingMethods = [
  { id: 'standard', name: 'Standard delivery', eta: '4–6 business days', price: 5.99 },
  { id: 'express', name: 'Express delivery', eta: '1–2 business days', price: 14.99 },
  { id: 'pickup', name: 'Pickup point', eta: '3–5 business days', price: 2.99 },
];

export const paymentMethods = [
  { id: 'card', name: 'Credit / debit card', note: 'Visa, Mastercard, Amex — processed by your payment provider' },
  { id: 'wallet', name: 'Digital wallet', note: 'PayPal, Apple Pay or Google Pay' },
  { id: 'cod', name: 'Cash on delivery', note: 'Pay when your parcels arrive (+$2.00 fee)' },
];

// ---------------- Query helpers (client-side; mirror these in your controllers) ----------------
export const vendorById = id => vendors.find(v => v.id === Number(id));
export const vendorBySlug = s => vendors.find(v => v.slug === s);
export const productBySlug = s => products.find(p => p.slug === s);
export const productById = id => products.find(p => p.id === Number(id));
export const categoryBySlug = s => categories.find(c => c.slug === s);

export const SORTS = [
  ['featured', 'Featured'], ['newest', 'Newest'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['rating', 'Top rated'], ['popular', 'Best selling'],
];

export function queryProducts(f = {}) {
  let list = products.filter(p => p.status === 'active' && vendorById(p.vendorId)?.status !== 'suspended');
  if (f.category) list = list.filter(p => p.category === f.category);
  if (f.sub) { const subs = String(f.sub).split(','); list = list.filter(p => subs.includes(p.sub)); }
  if (f.vendor) { const vs = String(f.vendor).split(','); list = list.filter(p => vs.includes(vendorById(p.vendorId).slug)); }
  if (f.q) {
    const terms = String(f.q).toLowerCase().split(/\s+/).filter(Boolean);
    list = list.filter(p => { const hay = `${p.name} ${p.sub} ${p.category} ${vendorById(p.vendorId).name}`.toLowerCase(); return terms.every(t => hay.includes(t)); });
  }
  if (f.min) list = list.filter(p => p.price >= Number(f.min));
  if (f.max) list = list.filter(p => p.price <= Number(f.max));
  if (f.rating) list = list.filter(p => p.rating >= Number(f.rating));
  if (f.deal === '1' || f.deal === true) list = list.filter(p => p.compareAt);
  if (f.stock === '1') list = list.filter(p => p.stock > 0);
  if (f.tag) list = list.filter(p => p.tags.includes(f.tag));
  const s = f.sort || 'featured';
  const by = {
    featured: (a, b) => (b.tags.length - a.tags.length) || (b.sold - a.sold),
    newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount,
    popular: (a, b) => b.sold - a.sold,
  }[s] || (() => 0);
  return [...list].sort(by);
}

export function paginate(list, page = 1, per = 12) {
  const total = list.length;
  const last = Math.max(1, Math.ceil(total / per));
  const current = Math.min(Math.max(1, Number(page) || 1), last);
  return { data: list.slice((current - 1) * per, current * per), total, per, current, last, from: total ? (current - 1) * per + 1 : 0, to: Math.min(total, current * per) };
}

export function relatedTo(product, n = 8) {
  return products.filter(p => p.id !== product.id && p.status === 'active' && (p.category === product.category || p.vendorId === product.vendorId)).sort((a, b) => (b.category === product.category) - (a.category === product.category) || b.sold - a.sold).slice(0, n);
}
