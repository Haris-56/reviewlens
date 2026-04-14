const mongoose = require("mongoose");
require('dotenv').config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected");
    } catch (error) {
        console.error('Failed to connect to database', error.message);
    }
};

const newSchema = new mongoose.Schema({
    firstname: String,
    surname: String,
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, required: true },
    imageUrl: String,
    rating: Number,
    reviewsCount: Number,
    sentiment: {
        positive: Number,
        neutral: Number,
        negative: Number,
        summary: String,
        pros: [String],
        cons: [String]
    },
    platformPrices: {
        amazon: String,
        daraz: String,
        ebay: String
    },
    specs: mongoose.Schema.Types.Mixed,
    url: String,
    updatedAt: { type: Date, default: Date.now }
});

const WatchlistSchema = new mongoose.Schema({
    userEmail: { type: String, required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'products' },
    addedAt: { type: Date, default: Date.now }
});

const HistorySchema = new mongoose.Schema({
    userEmail: { type: String, required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'products' },
    action: { type: String, default: 'Viewed' },
    timestamp: { type: Date, default: Date.now }
});

const User = mongoose.model("users", newSchema);
const Product = mongoose.model("products", productSchema);
const Watchlist = mongoose.model("watchlist", WatchlistSchema);
const History = mongoose.model("history", HistorySchema);

module.exports = { connectDB, User, Product, Watchlist, History };
