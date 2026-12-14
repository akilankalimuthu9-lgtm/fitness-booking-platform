
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';

dotenv.config();

await connectDB();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL
    ? process.env.CLIENT_URL.split(',').map(url => url.trim())
    : 'http://localhost:5173'
}));

app.use(express.json());

// MongoDB Booking Schema
const bookingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: String,
    required: true
  },
  className: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

const Booking = mongoose.models.Booking ||
  mongoose.model('Booking', bookingSchema);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Fitness Booking API is running' });
});

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'Personalized Fitness Class Booking Platform API'
  });
});

// Get all bookings from MongoDB
app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch bookings'
    });
  }
});

// Save a new booking in MongoDB
app.post('/api/bookings', async (req, res) => {
  try {
    const { name, email, date, className } = req.body;

    if (!name || !email || !date || !className) {
      return res.status(400).json({
        message: 'Please provide name, email, date, and className.'
      });
    }

    const booking = await Booking.create({
      name,
      email,
      date,
      className
    });

    res.status(201).json({
      message: 'Booking submitted successfully!',
      booking
    });
  } catch (error) {
    console.error('Booking error:', error);

    res.status(500).json({
      message: 'Booking could not be saved. Please try again.'
    });
  }
});

// Fitness classes
app.get('/api/classes', (req, res) => {
  const classes = [
    { id: 1, name: 'Yoga', trainer: 'Priya', price: 500 },
    { id: 2, name: 'Strength Training', trainer: 'Rahul', price: 800 },
    { id: 3, name: 'Zumba', trainer: 'Anitha', price: 600 },
    { id: 4, name: 'Cardio Fitness', trainer: 'Karthik', price: 700 }
  ];

  res.json(classes);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
