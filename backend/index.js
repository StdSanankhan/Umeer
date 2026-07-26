require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Mock Data
let settings = { showSaleBadge: true };

const products = [
  { id: 1, name: "Neon Jacket", price: 199.99, salePrice: 149.99, image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=800&q=80", category: "clothing", badges: ["SALE"] },
  { id: 2, name: "Cyber Sneakers", price: 249.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80", category: "footwear", badges: [] },
  { id: 3, name: "Holographic Bag", price: 89.99, salePrice: 79.99, image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80", category: "accessories", badges: ["SALE"] },
  { id: 4, name: "Void Glasses", price: 129.99, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80", category: "accessories", badges: [] }
];

const categories = [
  { id: "clothing", name: "Clothing", image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?w=800&q=80" },
  { id: "footwear", name: "Footwear", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80" },
  { id: "accessories", name: "Accessories", image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800&q=80" }
];

const reviews = [
  { id: 1, user: "Alex T.", rating: 5, videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", text: "Amazing quality!" },
  { id: 2, user: "Sam R.", rating: 4, videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", text: "Love the neon vibes." },
  { id: 3, user: "Jordan P.", rating: 5, videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", text: "Perfect fit." }
];

// Routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/categories', (req, res) => {
  res.json(categories);
});

app.get('/api/reviews', (req, res) => {
  res.json(reviews);
});

app.get('/api/admin/settings', (req, res) => {
  res.json(settings);
});

app.put('/api/admin/settings', (req, res) => {
  settings = { ...settings, ...req.body };
  res.json(settings);
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
