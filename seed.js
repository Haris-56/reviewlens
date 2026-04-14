const mongoose = require('mongoose');
const { Product } = require('./src/backend/db');
require('dotenv').config();

const sampleProducts = [
    {
        title: "iPhone 13",
        category: "Mobiles",
        imageUrl: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?q=80&w=400",
        rating: 4.6,
        reviewsCount: 1250,
        sentiment: {
            positive: 85,
            neutral: 10,
            negative: 5,
            summary: "Highly praised for its battery life and camera improvements.",
            pros: ["Great Battery", "A15 Bionic Chip", "Excellent OLED Screen"],
            cons: ["Old Notch Design", "Slow Charging"]
        },
        platformPrices: {
            amazon: "Rs 145,000",
            daraz: "Rs 140,000",
            ebay: "Rs 138,000"
        },
        url: "https://www.apple.com/iphone-13/"
    },
    {
        title: "Samsung S21",
        category: "Mobiles",
        imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=400",
        rating: 4.4,
        reviewsCount: 890,
        sentiment: {
            positive: 78,
            neutral: 15,
            negative: 7,
            summary: "Solid performance with a vibrant display, though battery longevity varies.",
            pros: ["Vibrant Display", "Compact Shape", "Fast Performance"],
            cons: ["Plastic Back", "Average Zoom"]
        },
        platformPrices: {
            amazon: "Rs 115,000",
            daraz: "Rs 110,000",
            ebay: "Rs 108,000"
        },
        url: "https://www.samsung.com/global/galaxy/galaxy-s21/"
    },
    {
        title: "HP Pavilion Laptop",
        category: "Laptops",
        imageUrl: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=400",
        rating: 4.3,
        reviewsCount: 540,
        sentiment: {
            positive: 75,
            neutral: 20,
            negative: 5,
            summary: "Great value for students and work-from-home setups.",
            pros: ["Sleek Design", "Good Port Variety", "Value for Money"],
            cons: ["Noisy Fan", "Average WebCam"]
        },
        platformPrices: {
            amazon: "Rs 85,000",
            daraz: "Rs 82,000",
            ebay: "Rs 80,000"
        },
        url: "https://www.hp.com/us-en/shop/pdp/hp-pavilion-laptop"
    },
    {
        title: "Dell XPS 13",
        category: "Laptops",
        imageUrl: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=400",
        rating: 4.8,
        reviewsCount: 2100,
        sentiment: {
            positive: 92,
            neutral: 5,
            negative: 3,
            summary: "The benchmark for Windows ultraportables. Near-perfect design.",
            pros: ["InfinityEdge Display", "Premium Build", "Keyboard Comfort"],
            cons: ["Port Selection is Limited", "Expensive"]
        },
        platformPrices: {
            amazon: "Rs 245,000",
            daraz: "Rs 240,000",
            ebay: "Rs 238,000"
        },
        url: "https://www.dell.com/en-us/shop/dell-laptops/xps-13-laptop"
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to DB for seeding...");
        
        await Product.deleteMany({});
        console.log("Cleared existing products.");
        
        await Product.insertMany(sampleProducts);
        console.log("Seeded sample products successfully.");
        
        mongoose.connection.close();
    } catch (err) {
        console.error("Seeding error:", err);
    }
};

seedDB();
