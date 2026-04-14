const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, required: true },
    amazon: {
        title: String,
        price: String,
        url: String,
        image: String,
        rating: String
    },
    daraz: {
        title: String,
        price: String,
        url: String,
        image: String,
        rating: String
    },
    ebay: {
        title: String,
        price: String,
        url: String,
        image: String,
        rating: String
    },
    lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
