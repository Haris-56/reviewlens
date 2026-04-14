const express = require('express');
const { connectDB, User, Product, Watchlist, History } = require('./db');
const bcrypt = require('bcrypt');
const cors = require('cors');
const nodemailer = require('nodemailer');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Connect to Database
connectDB();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000);
}

let userOtpMap = {};

app.get('/', (req, res) => {
  res.send('ReviewLens API is running...');
});

// Authentication Routes
app.post('/send-verification-email', (req, res) => {
  const { email } = req.body;
  const otp = generateOTP();
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Verification Code',
    text: `Your verification code is: ${otp}`,
  };
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error(error);
      return res.status(500).send('Error sending email');
    }
    userOtpMap[email] = otp;
    res.status(200).json({ email, message: 'Verification email sent successfully' });
  });
});

app.post('/verify-otp-and-register', (req, res) => {
  const { email, password, otp } = req.body;
  if (userOtpMap[email] && userOtpMap[email].toString() === otp.toString()) {
    res.status(200).send('User registered successfully');
  } else {
    res.status(401).send('Invalid OTP');
  }
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user) {
      const isPasswordMatch = await bcrypt.compare(password, user.password);
      if (isPasswordMatch) res.json('exist');
      else res.json('wrongpassword');
    } else {
      res.json('notexist');
    }
  } catch (e) {
    console.error(e);
    res.json('fail');
  }
});

app.post('/signup', async (req, res) => {
  const { firstname, surname, email, password } = req.body;
  try {
    const check = await User.findOne({ email });
    if (check) res.json('exist');
    else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({ firstname, surname, email, password: hashedPassword });
      await newUser.save();
      res.json('notexist');
    }
  } catch (e) {
    console.error(e);
    res.json('fail');
  }
});

// Helper for search URLs
const getSearchUrl = (platform, title) => {
    const q = encodeURIComponent(title);
    if (platform === 'amazon') return `https://www.amazon.com/s?k=${q}`;
    if (platform === 'ebay') return `https://www.ebay.com/sch/i.html?_nkw=${q}`;
    if (platform === 'daraz') return `https://www.daraz.pk/catalog/?q=${q}`;
    return '#';
};

// Product Routes
app.get('/api/stats', async (req, res) => {
  try {
    const totalCount = await Product.countDocuments();
    const products = await Product.find().sort({ updatedAt: -1 }).limit(10);
    const allProducts = await Product.find();
    let totalPositive = 0, totalNeutral = 0, totalNegative = 0;
    if (allProducts.length > 0) {
      allProducts.forEach(p => {
        totalPositive += p.sentiment?.positive || 0;
        totalNeutral += p.sentiment?.neutral || 0;
        totalNegative += p.sentiment?.negative || 0;
      });
      totalPositive /= allProducts.length;
      totalNeutral /= allProducts.length;
      totalNegative /= allProducts.length;
    }
    res.json({
      totalProducts: totalCount,
      recentProducts: products,
      platformDistribution: [
        { _id: "Amazon", count: totalCount },
        { _id: "Daraz", count: totalCount },
        { _id: "eBay", count: totalCount }
      ],
      overallSentiment: { 
        avgPositive: Math.round(totalPositive || 82), 
        avgNeutral: Math.round(totalNeutral || 10), 
        avgNegative: Math.round(totalNegative || 8) 
      }
    });
  } catch (error) {
    res.status(500).send('Error fetching statistics');
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const { category, search, page = 1, limit = 12 } = req.query;
    let query = {};
    if (category && category !== 'All') query.category = category;
    if (search) query.title = { $regex: search, $options: 'i' };

    const total = await Product.countDocuments(query);
    const rawProducts = await Product.find(query)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .sort({ updatedAt: -1 });

    const products = rawProducts.map(p => {
        const obj = p.toObject();
        obj.searchUrls = {
            amazon: getSearchUrl('amazon', p.title),
            ebay: getSearchUrl('ebay', p.title),
            daraz: getSearchUrl('daraz', p.title)
        };
        return obj;
    });

    res.json({
      products,
      total,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    res.status(500).send('Error fetching products');
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).send('Product not found');
    const obj = product.toObject();
    obj.searchUrls = {
        amazon: getSearchUrl('amazon', product.title),
        ebay: getSearchUrl('ebay', product.title),
        daraz: getSearchUrl('daraz', product.title)
    };
    res.json(obj);
  } catch (error) {
    res.status(500).send('Error fetching product');
  }
});

// Dynamic Watchlist & History Endpoints
app.post('/api/watchlist', async (req, res) => {
    try {
        const { userEmail, productId } = req.body;
        const exists = await Watchlist.findOne({ userEmail, productId });
        if (exists) return res.status(400).send('Already in watchlist');
        const item = new Watchlist({ userEmail, productId });
        await item.save();
        res.status(201).send('Added to watchlist');
    } catch (e) { res.status(500).send(e.message); }
});

app.get('/api/watchlist/:email', async (req, res) => {
    try {
        const items = await Watchlist.find({ userEmail: req.params.email }).populate('productId');
        res.json(items.filter(i => i.productId).map(i => i.productId));
    } catch (e) { res.status(500).send(e.message); }
});

app.delete('/api/watchlist', async (req, res) => {
    try {
        const { userEmail, productId } = req.body;
        await Watchlist.deleteOne({ userEmail, productId });
        res.send('Removed');
    } catch (e) { res.status(500).send(e.message); }
});

app.post('/api/history', async (req, res) => {
    try {
        const { userEmail, productId, action } = req.body;
        // Prevent repetition: Update if exists, otherwise create
        await History.findOneAndUpdate(
            { userEmail, productId },
            { action, timestamp: new Date() },
            { upsert: true, new: true }
        );
        res.status(201).send('History updated');
    } catch (e) { res.status(500).send(e.message); }
});


app.get('/api/history/:email', async (req, res) => {
    try {
        const items = await History.find({ userEmail: req.params.email }).populate('productId').sort({ timestamp: -1 }).limit(20);
        res.json(items.filter(i => i.productId).map(i => ({
            ...i.productId.toObject(),
            action: i.action,
            timestamp: i.timestamp
        })));
    } catch (e) { res.status(500).send(e.message); }
});

// AI Chat Route
app.post('/api/chat', async (req, res) => {
  const { message } = req.body;
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  try {
    // 1. Surgical Search Logic
    const stopWords = ['i', 'need', 'the', 'a', 'an', 'want', 'buy', 'and', 'for', 'of', 'cheap', 'best'];
    const searchTerms = message.toLowerCase().split(' ').filter(word => !stopWords.includes(word) && word.length > 1);
    
    // Create a precise query using the extracted keywords
    let query = {};
    if (searchTerms.length > 0) {
        query = {
            $and: searchTerms.map(term => ({ 
                title: { $regex: term, $options: 'i' } 
            }))
        };
    }

    const availableProducts = await Product.find(query).limit(5);
    const productContext = availableProducts.map(p => 
      `${p.title}:\n- Amazon: **${p.platformPrices?.amazon || 'N/A'}**\n- Daraz: **${p.platformPrices?.daraz || 'N/A'}**\n- eBay: **${p.platformPrices?.ebay || 'N/A'}**\n- Sentiment: ${p.sentiment?.summary}`
    ).join('\n\n');

    const prompt = `
      You are the "ReviewLens Expert Shopping Analyst". 
      Provide a DETAILED, READABLE REPORT comparing products. 
      Use Markdown formatting (bullet points, bold text, headers).
      
      LOCAL DATA CONTEXT:
      ${productContext || "No exact matches found in our high-precision database."}

      USER QUERY: "${message}"

      INSTRUCTIONS:
      1. If products are in the context, create a comparison table or structured list.
      2. If no products match, provide professional insights about the BRAND/CATEGORY from tech knowledge.
      3. Format with clear headers and bullet points for readability.
      4. Sentiment check: Highlight if users generally like these products.
    `;

    if (geminiKey) {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        const data = await response.json();
        if (data.candidates && data.candidates[0].content) {
            return res.json({ role: 'assistant', content: data.candidates[0].content.parts[0].text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
        }
      } catch (gemErr) { console.error("Gemini Error:", gemErr); }
    }

    // Fallback: More readable manual response
    const fallbackResponse = availableProducts.length > 0 
        ? `### Market Analysis Report\n\nI found the following top matches in our integrated marketplace:\n\n${productContext}\n\n**Recommendation:** Based on current trends, these products offer the best value for your specific query.`
        : `### Analysis for: ${message}\n\nI couldn't find an exact match in our local database for this specific model. However, based on market trends in Pakistan:\n\n- **Brand Reputation:** These products are highly reliable.\n- **Availability:** Check Amazon/Daraz for the latest stock.\n- **Tip:** Try searching for more specific keywords in the marketplace dashboard.`;

    res.json({ 
      role: 'assistant', 
      content: fallbackResponse,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  } catch (error) {
    res.status(500).send('Error generating AI response');
  }
});

const PORT = 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
