const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "../data/db.json");

// Ensure data directory exists
if (!fs.existsSync(path.dirname(DB_PATH))) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
}

// Initial structure if file doesn't exist
if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify({
    products: [
      { id: 1, name: "FLEX COVER", price: 499, image: "/assets/product1.png", description: "Premium leather cover" },
      { id: 2, name: "MAGSAFE WALLET", price: 129, image: "/assets/product2.png", description: "Magnetic wallet" }
    ],
    banners: [
      { id: 1, name: "FLEX COVER", image: "/assets/product1.png" },
      { id: 2, name: "MAGSAFE WALLET", image: "/assets/product2.png" }
    ],
    categories: [],
    reviews: [],
    orders: [],
    users: [],
    settings: {
      cashOnDelivery: true,
      bankTransfer: false,
      showOffers: false,
      bankDetails: ""
    }
  }, null, 2));
}

const getData = () => {
  const data = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
  // Ensure all essential keys exist to prevent 'undefined' errors
  if (!data.products) data.products = [];
  if (!data.banners) data.banners = [];
  if (!data.categories) data.categories = [];
  if (!data.reviews) data.reviews = [];
  if (!data.orders) data.orders = [];
  if (!data.users) data.users = [];
  if (!data.settings) data.settings = { cashOnDelivery: true, bankTransfer: false, showOffers: false, bankDetails: "" };
  if (data.settings.bankDetails === undefined) data.settings.bankDetails = "";
  return data;
};

const setData = (data) => fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

module.exports = { getData, setData };
