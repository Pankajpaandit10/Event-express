/**
 * Event Express – Backend Server
 * Node.js + Express + File-based JSON storage
 * =============================================
 * Run: npm install && node server.js
 * Server starts on: http://localhost:3000
 */

const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');

// =============================================
// MIDDLEWARE
// =============================================
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// =============================================
// DATA STORE (JSON file helpers)
// =============================================
const readData = (file) => {
  const fp = path.join(DATA_DIR, file);
  if (!fs.existsSync(fp)) return [];
  return JSON.parse(fs.readFileSync(fp, 'utf-8'));
};

const writeData = (file, data) => {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2));
};

// =============================================
// API ROUTES
// =============================================

// -- VENDORS --
app.get('/api/vendors', (req, res) => {
  const { city, category, budget } = req.query;
  let vendors = readData('vendors.json');
  if (city) vendors = vendors.filter(v => v.city === city);
  if (category) vendors = vendors.filter(v => v.category === category);
  if (budget) vendors = vendors.filter(v => v.budgetMin <= parseInt(budget));
  res.json({ success: true, count: vendors.length, data: vendors });
});

app.get('/api/vendors/:id', (req, res) => {
  const vendors = readData('vendors.json');
  const vendor = vendors.find(v => v.id === parseInt(req.params.id));
  if (!vendor) return res.status(404).json({ success: false, message: 'Vendor not found' });
  res.json({ success: true, data: vendor });
});

// -- BOOKINGS --
app.get('/api/bookings', (req, res) => {
  const bookings = readData('bookings.json');
  res.json({ success: true, count: bookings.length, data: bookings });
});

app.post('/api/bookings', (req, res) => {
  const { eventType, vendorId, vendorName, date, time, location, requirements, amount } = req.body;
  if (!eventType || !vendorName || !date || !time || !location) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }
  const bookings = readData('bookings.json');
  const newBooking = {
    id: 'EVX-' + Date.now().toString(36).toUpperCase(),
    eventType, vendorId, vendorName, date, time, location,
    requirements: requirements || '',
    amount: amount || 0,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  bookings.push(newBooking);
  writeData('bookings.json', bookings);
  res.status(201).json({ success: true, message: 'Booking created', data: newBooking });
});

app.patch('/api/bookings/:id/cancel', (req, res) => {
  const bookings = readData('bookings.json');
  const idx = bookings.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Booking not found' });
  bookings[idx].status = 'cancelled';
  bookings[idx].cancelledAt = new Date().toISOString();
  writeData('bookings.json', bookings);
  res.json({ success: true, message: 'Booking cancelled', data: bookings[idx] });
});

// -- PAYMENTS --
app.post('/api/payments', (req, res) => {
  const { bookingId, amount, method } = req.body;
  if (!bookingId || !amount || !method) {
    return res.status(400).json({ success: false, message: 'Missing payment details' });
  }
  const payments = readData('payments.json');
  const payment = {
    id: 'PAY-' + Date.now().toString(36).toUpperCase(),
    bookingId, amount, method,
    status: 'success',
    transactionId: 'TXN' + Math.random().toString(36).substr(2,10).toUpperCase(),
    paidAt: new Date().toISOString()
  };
  payments.push(payment);
  writeData('payments.json', payments);

  // Update booking status
  const bookings = readData('bookings.json');
  const bIdx = bookings.findIndex(b => b.id === bookingId);
  if (bIdx !== -1) { bookings[bIdx].status = 'confirmed'; bookings[bIdx].paymentId = payment.id; }
  writeData('bookings.json', bookings);

  res.json({ success: true, message: 'Payment successful', data: payment });
});

// -- CONTACT --
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }
  const contacts = readData('contacts.json');
  contacts.push({ id: Date.now(), name, email, subject, message, createdAt: new Date().toISOString() });
  writeData('contacts.json', contacts);
  res.json({ success: true, message: 'Message received. We will get back to you soon!' });
});

// -- USERS --
app.post('/api/auth/signup', (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }
  const users = readData('users.json');
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ success: false, message: 'Email already registered' });
  }
  const user = { id: Date.now(), name, email, phone: phone || '', createdAt: new Date().toISOString() };
  users.push({ ...user, password }); // NOTE: In production, hash the password!
  writeData('users.json', users);
  res.status(201).json({ success: true, message: 'Account created successfully', data: { id: user.id, name, email } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password required' });
  }
  const users = readData('users.json');
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });
  res.json({ success: true, message: 'Login successful', data: { id: user.id, name: user.name, email: user.email } });
});

// -- Catch-all: Serve frontend --
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// =============================================
// START
// =============================================
app.listen(PORT, () => {
  console.log(`\n🎉 Event Express Server Running!`);
  console.log(`   ➜ Local:   http://localhost:${PORT}`);
  console.log(`   ➜ API:     http://localhost:${PORT}/api/vendors`);
  console.log(`   ➜ Status:  Ready\n`);
});

module.exports = app;
