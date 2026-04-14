const { connectDB, Product } = require('./db');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function seed() {
    try {
        // Connect via existing db.js connection function
        await connectDB();
        
        // Give it a moment to connect (connectDB doesn't return the promise from mongoose.connect in db.js currently, let's fix that or wait)
        // Wait 2 seconds just in case
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Clear existing products
        await Product.deleteMany({});
        console.log('Cleared existing products.');

        const dataPath = path.join(__dirname, 'data', 'processed_products.json');
        if (!fs.existsSync(dataPath)) {
            console.error('Data file not found at ' + dataPath);
            return;
        }

        const formattedData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

        await Product.insertMany(formattedData);
        console.log(`Successfully seeded ${formattedData.length} integrated products into the "products" collection.`);

        process.exit(0);
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
}

seed();
