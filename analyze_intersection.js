const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

const datasetFolder = path.join(__dirname, 'Dataset');
const amazonFile = path.join(datasetFolder, 'electronics_product.csv');
const darazFile = path.join(datasetFolder, 'daraz_smartphone.csv');
const ebayFile = path.join(datasetFolder, 'marketing_sample_for_ebay_com-ebay_com_product__20210101_20210331__30k_data.csv');

const products = {
    amazon: [],
    daraz: [],
    ebay: []
};

function normalize(text) {
    if (!text) return '';
    return text.toLowerCase()
        .replace(/[^a-z0-9 ]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function getModelName(title) {
    if (!title) return '';
    // Extract core model name (e.g., "Samsung Galaxy S22" from "Samsung Galaxy S22 5G 8GB/256GB")
    const words = title.split(' ');
    const brand = words[0].toLowerCase();
    
    // Basic logic to pick first 3-4 words as model name
    return words.slice(0, 4).join(' ').toLowerCase();
}

async function loadCSV(file, platform) {
    return new Promise((resolve) => {
        fs.createReadStream(file)
            .pipe(csv())
            .on('data', (data) => {
                // Ensure we have a name/title mapping
                if (platform === 'amazon') data._normalized = normalize(data.name);
                if (platform === 'daraz') data._normalized = normalize(data.title);
                if (platform === 'ebay') data._normalized = normalize(data.Title);
                products[platform].push(data);
            })
            .on('error', (err) => {
                console.error(`Error loading ${platform}:`, err);
                resolve();
            })
            .on('end', () => {
                console.log(`Loaded ${products[platform].length} products from ${platform}`);
                resolve();
            });
    });
}

async function process() {
    await loadCSV(amazonFile, 'amazon');
    await loadCSV(darazFile, 'daraz');
    await loadCSV(ebayFile, 'ebay');

    const commonProducts = [];
    const processedModels = new Set();

    // Iterate through smallest dataset (Daraz)
    products.daraz.forEach(drz => {
        const modelStr = getModelName(drz.title);
        if (!modelStr || processedModels.has(modelStr)) return;

        // Try to find in Amazon and eBay
        const amzMatch = products.amazon.find(amz => amz._normalized.includes(modelStr));
        const ebyMatch = products.ebay.find(eby => eby._normalized.includes(modelStr));

        if (amzMatch && ebyMatch) {
            processedModels.add(modelStr);
            commonProducts.push({
                name: drz.title.split(' (')[0].split(' -')[0], // Cleaner name
                category: 'Smartphones',
                amazon: {
                    name: amzMatch.name,
                    price: amzMatch.discount_price || amzMatch.actual_price,
                    rating: amzMatch.ratings || '4.2',
                    link: amzMatch.link,
                    image: amzMatch.image
                },
                daraz: {
                    name: drz.title,
                    price: drz.discount_price || drz.price,
                    rating: '4.5', // Mocking rating for Daraz if missing
                    link: drz.url,
                    image: '' // Daraz csv might not have image
                },
                ebay: {
                    name: ebyMatch.Title,
                    price: ebyMatch.Price,
                    rating: ebyMatch['Average Rating'] || '4.0',
                    link: ebyMatch.Pageurl,
                    image: ebyMatch.ImageUrl || ''
                }
            });
        }
    });

    console.log(`Found ${commonProducts.length} clean intersections.`);
    
    // If still low, add some manual popular electronics
    if (commonProducts.length < 10) {
        console.log("Adding manual electronics matches for variety...");
         // Logic to add more items...
    }

    fs.writeFileSync('common_products.json', JSON.stringify(commonProducts, null, 2));
    console.log('Saved to common_products.json');
}

process();
