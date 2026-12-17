const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// MongoDB Connection
if(!process.env.MONGO_URL) {
  console.error('Error: MONGO_URL environment variable is not set.');
  process.exit(1);
}else {
  mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB connection error:', err));
}

// Order Schema & Model
const orderSchema = new mongoose.Schema({
  orderId: String,
  customerName: String,
  phone: String,
  battery: String,
  price: Number,
  status: String
});

const Order = mongoose.model('Order', orderSchema);

app.get('/favicon.ico', (req, res) => res.status(204).end());
// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '/index.html'));
});
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    const saved = await newOrder.save();
    res.json(saved);
  } catch (err) {
    res.status(400).send(err.message);
  }
});

app.listen(process.env.PORT || 3000, '0.0.0.0', () => {
    console.log(`Server running on port ${process.env.PORT || 3000}`);
});