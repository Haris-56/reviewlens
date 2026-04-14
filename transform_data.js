const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

const datasetFolder = path.join(__dirname, 'Dataset');
const amazonFile = path.join(datasetFolder, 'electronics_product.csv');
const darazFile = path.join(datasetFolder, 'daraz_smartphone.csv');
const ebayFile = path.join(datasetFolder, 'marketing_sample_for_ebay_com-ebay_com_product__20210101_20210331__30k_data.csv');

const products = { amazon: [], daraz: [], ebay: [] };

function normalize(text) {
    if (!text) return '';
    return text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}

async function loadCSV(file, platform) {
    return new Promise((resolve) => {
        if (!fs.existsSync(file)) {
            console.error(`File not found: ${file}`);
            return resolve();
        }
        fs.createReadStream(file)
            .pipe(csv())
            .on('data', (data) => {
                let name = '';
                if (platform === 'amazon') name = data.name;
                if (platform === 'daraz') name = data.title;
                if (platform === 'ebay') name = data.Title || data.name || '';
                
                if (name) {
                    data._name = name;
                    data._norm = normalize(name);
                    products[platform].push(data);
                }
            })
            .on('end', () => {
                console.log(`Loaded ${products[platform].length} from ${platform}`);
                resolve();
            });
    });
}

const targetModels = [
    { keywords: ['iphone', '13'], name: 'iPhone 13', category: 'Smartphones' },
    { keywords: ['iphone', '12'], name: 'iPhone 12', category: 'Smartphones' },
    { keywords: ['iphone', '14'], name: 'iPhone 14', category: 'Smartphones' },
    { keywords: ['samsung', 's22'], name: 'Samsung Galaxy S22', category: 'Smartphones' },
    { keywords: ['samsung', 's21'], name: 'Samsung Galaxy S21', category: 'Smartphones' },
    { keywords: ['redmi', '10'], name: 'Redmi 10', category: 'Smartphones' },
    { keywords: ['redmi', 'note', '11'], name: 'Redmi Note 11', category: 'Smartphones' },
    { keywords: ['realme', 'c33'], name: 'Realme C33', category: 'Smartphones' },
    { keywords: ['infinix', 'hot', '30'], name: 'Infinix Hot 30', category: 'Smartphones' },
    { keywords: ['oneplus', '11'], name: 'OnePlus 11', category: 'Smartphones' }
];

async function start() {
    await loadCSV(amazonFile, 'amazon');
    await loadCSV(darazFile, 'daraz');
    await loadCSV(ebayFile, 'ebay');

    const combined = [];

    targetModels.forEach(target => {
        const amz = products.amazon.find(p => target.keywords.every(k => p._norm.includes(k)));
        const drz = products.daraz.find(p => target.keywords.every(k => p._norm.includes(k)));
        const eby = products.ebay.find(p => target.keywords.every(k => p._norm.includes(k)));

        if (amz && drz && eby) {
            combined.push({
                title: target.name,
                category: target.category,
                imageUrl: amz.image || 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400',
                rating: parseFloat(amz.ratings) || 4.5,
                reviewsCount: parseInt(amz.no_of_ratings) || 120,
                platformPrices: {
                    amazon: amz.discount_price || amz.actual_price,
                    daraz: drz.discount_price || drz.price,
                    ebay: eby.Price
                },
                url: amz.link, // Primary link
                sentiment: {
                    positive: 85,
                    neutral: 10,
                    negative: 5,
                    summary: `Mostly positive reviews for ${target.name}. Users love the build quality and performance.`,
                    pros: ["Design", "Battery Life", "Performance"],
                    cons: ["Price", "Limited Colors"]
                }
            });
        }
    });

    console.log(`Matched ${combined.length} products with full metadata.`);
    fs.writeFileSync('src/backend/data/processed_products.json', JSON.stringify(combined, null, 2));
    console.log('Saved to src/backend/data/processed_products.json');
}

const dataDir = path.join(__dirname, 'src', 'backend', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

start();
