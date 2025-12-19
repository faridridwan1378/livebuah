const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/freshfruitmart', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// Product Schema
const productSchema = new mongoose.Schema({
  id: Number,
  nama: String,
  harga: Number,
  satuan: String,
  stok: Number,
  foto: String
});

const Product = mongoose.model('Product', productSchema);

// Order Schema
const orderSchema = new mongoose.Schema({
  waktu: String,
  nama: String,
  wa: String,
  alamat: String,
  kota: String,
  catatan: String,
  total: Number,
  items: Array,
  sumber: { type: String, default: 'Web' }
});

const Order = mongoose.model('Order', orderSchema);

// Routes

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add/Update product
app.post('/api/products', async (req, res) => {
  try {
    const { id, ...productData } = req.body;
    const product = await Product.findOneAndUpdate(
      { id },
      { ...productData, id },
      { upsert: true, new: true }
    );
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete product
app.delete('/api/products/:id', async (req, res) => {
  try {
    await Product.findOneAndDelete({ id: parseInt(req.params.id) });
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all orders
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ _id: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add order
app.post('/api/orders', async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Initialize default products if none exist
const initializeProducts = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    const defaultProducts = [
      {id:1, nama:"Jeruk Medan Premium", harga:25000, satuan:"kg", stok:50, foto:"https://images.unsplash.com/photo-1547514701-42782101795e?w=600"},
      {id:2, nama:"Mangga Harum Manis", harga:35000, satuan:"kg", stok:30, foto:"https://images.unsplash.com/photo-1553279768-865429fa0078?w=600"},
      {id:3, nama:"Alpukat Mentega", harga:45000, satuan:"kg", stok:20, foto:"https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=600"},
      {id:4, nama:"Semangka Merah", harga:18000, satuan:"kg", stok:40, foto:"https://images.unsplash.com/photo-1571576237785-5c8f2e5d6639?w=600"},
      {id:5, nama:"Pisang Cavendish", harga:15000, satuan:"sisir", stok:80, foto:"https://images.unsplash.com/photo-1571771894821-ce9b9c5bcca9?w=600"}
    ];

    await Product.insertMany(defaultProducts);
    console.log('Default products initialized');
  }
};

initializeProducts();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
