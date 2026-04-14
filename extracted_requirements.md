# What I Want.pdf

🧠 Your App in Simple Words 
Your app =​
👉 “A smart shopping assistant” 
It does 3 things: 
1.​ Shows products (like a store homepage) 
2.​ Compares prices from different websites 
3.​ Helps user decide using a chatbot 
 
🏠 1. Homepage (What user sees first) 
🧩 What you show: 
●​ Categories (Mobiles, Laptops, etc.) 
●​ Some products under each category 
 
❓Where do these products come from? 
👉 YOU add them manually at the start 
Example: 
●​ Mobiles → iPhone 13, Samsung S21 
●​ Laptops → HP, Dell 
👉 Just pick 5–10 popular items per category 
 
💡 Why manually? 
Because: 
●​ No need to search internet every time 
●​ App becomes fast 
●​ You stay in control 
 
🔄 2. Keeping Data Fresh (IMPORTANT) 
Now the key idea: 
👉 You don’t fetch data every time user opens app​
👉 You update it in the background 
 
🧠 Think of it like this: 
●​ You store product info in your system 
●​ Every few hours: 
○​ your system quietly checks: 
■​ latest price 
■​ latest reviews 
👉 User always sees fresh data, but app stays fast 
 
🔍 3. When User Searches Something 
Let’s say user types: 
“iPhone 13” 
 
🧠 What your app should do: 
Step 1: 
Check:​
👉 “Do I already have this product saved?” 
 
Step 2: 
✅ If YES: 
→ Show instantly (no delay) 
❌ If NO: 
→ Go to internet​
→ collect: 
●​ prices 
●​ reviews 
→ save it​
→ show to user 
👉 Next time → it’s instant 
 
🛒 4. Price Comparison (Simple Idea) 
For each product: 
You show: 
●​ price on Amazon 
●​ price on Ebay 
●​ price on Daraz 
👉 User instantly sees: 
“Where is it cheaper?” 
 
😊 5. Sentiment (Review Summary) 
Instead of showing 1000 reviews: 
You show: 
●​ 👍 80% people liked it 
●​ 👎 20% didn’t 
And: 
●​ Pros: battery, camera 
●​ Cons: expensive 
👉 This is generated using AI 
 
🤖 6. Chatbot (Your Smart Feature) 
User says: 
“I have 100k, I want a phone” 
 
🧠 What happens: 
Your system: 
1.​ Understands: 
○​ budget = 100k 
○​ category = phone 
2.​ Looks into your saved products 
3.​ Suggests best options 
 
👉 Important:​
Chatbot is NOT searching internet directly​
It’s using YOUR stored data 
 
🗂️ 7. Your System in One Line 
👉 “Store first → reuse → update in background” 
 
🔁 Full Flow (Super Simple) 
1.​ You add some products → homepage ready 
2.​ System keeps updating prices quietly 
3.​ User searches: 
○​ if product exists → show fast 
○​ if not → fetch once → save 
4.​ Chatbot helps using stored data 
 
⚠️ Biggest Mistake to Avoid 
❌ Don’t fetch data every time user searches​
→ slow + blocked 
✅ Fetch once → save → reuse​
→ fast + smart 
 
🧩 Final Mental Model 
Think of your app like: 
🛍️ A store +​
🧠 a brain +​
📊 a price checker 
 


---

# ReviewLens_Developer_Brief.docx


REVIEW LENS
Developer Assignment Brief
AI-Powered E-Commerce Shopping Insights Platform



1. Project Overview
Review Lens is an AI-powered shopping insights and analytics platform that aggregates product data (names, prices, ratings, reviews) from multiple e-commerce websites (Amazon, Daraz, Shopify) using Python-based web scraping. The data is stored in MongoDB, served through a Node.js/Express.js REST API, and displayed in a React + Tailwind CSS dashboard. The platform also features an AI chatbot powered by Rasa/spaCy, enabling natural-language product queries such as:

"Show me smartphones under PKR 50,000 with good reviews"
"Find a smartwatch below 10,000 with positive sentiment"

This is a Final Year Project submission and must be fully functional, well-structured, and documented.

2. Agreed Technology Stack


3. Modules to Develop
The system consists of the following 7 core modules. ALL modules must be completed and integrated:



4. Module-by-Module Requirements
4.1 Authentication Module (Login / Signup)
This is the entry point of the entire application. It must be completed first as all other modules depend on it.

Signup page: Full name, email, password, role (Buyer / Seller)
Login page: Email + password with JWT token response
Password hashing using bcrypt
Protected routes — unauthenticated users cannot access the dashboard or chatbot
Session persistence using localStorage or HTTP-only cookies
Logout functionality

Deliverable: /auth/signup and /auth/login API endpoints + React login/signup pages with form validation.

4.2 Web Scraping Module
A standalone Python script / scheduled job that collects product data from e-commerce sites.

Fields to scrape: product name, price, rating (out of 5), number of reviews, review text, availability, product URL, source platform
Target platforms: Amazon, Daraz, Shopify (at least 2 mandatory)
Libraries: BeautifulSoup + Requests for static pages, Scrapy for complex pagination
Data cleaning with Pandas — remove nulls, normalize price format (PKR), standardize rating
Output: Insert cleaned data directly into MongoDB collections
Schedule scraping jobs using Python schedule or cron

Deliverable: scraper/ directory with working Python scripts. MongoDB must be populated with at least 200 sample product records before handover.

4.3 Product Search & Filter Module
Core search functionality exposed via REST API and displayed on the frontend.

Search by keyword (product name or category)
Filter by: price range (min/max PKR), category, minimum rating, sentiment label (positive/negative/neutral)
Pagination support (10 results per page)
Sort by: price (asc/desc), rating (desc), relevance
Results displayed as product cards with: image placeholder, name, price, rating stars, sentiment badge, source platform tag

API: GET /api/products?q=laptop&minPrice=30000&maxPrice=80000&sentiment=positive&page=1

4.4 Recommendation System
Intelligent product recommendation based on user preferences and sentiment data.

Recommend products based on: user's search budget, product category, sentiment score (positive reviews weighted higher)
Algorithm: Content-based filtering using sentiment scores + price proximity
Displayed as a 'Recommended for You' section on the dashboard
Chatbot must also trigger recommendations when user states a budget or category

API: GET /api/recommendations?category=smartphone&budget=50000

4.5 AI Chatbot Module
The key innovation feature. Users must be able to type natural language queries and receive product results.

Framework: Rasa Open Source for intent recognition and dialogue management
NLP: spaCy for entity extraction (product type, price, sentiment preference)
Intents to train: search_product, filter_by_price, filter_by_sentiment, get_recommendation, greet, goodbye
Example queries the chatbot must handle:
   > "Show me laptops under 70,000 with good reviews"
   > "Find gifts under 10,000"
   > "What is the best-rated phone available?"
Chat UI embedded in React dashboard — chat window on right side
Results from chatbot also update the main product listing on the dashboard

Deliverable: Trained Rasa model files + API endpoint POST /api/chat with { message } body.

4.6 Sentiment Analysis Engine
Processes scraped reviews and tags each review and product with sentiment scores.

Run sentiment analysis on all scraped reviews after scraping job completes
Libraries: NLTK VADER (baseline) + spaCy / Hugging Face for improved accuracy
Output per review: sentiment label (positive/negative/neutral) + confidence score (0.0 to 1.0)
Output per product: aggregate sentiment score = average of all review scores
Store results in MongoDB alongside product data
Expose via API: GET /api/products/:id/sentiment

This module feeds data to the Recommendation System, Search Filter, and Dashboard.

4.7 Dashboard & Visualization Module
The main React.js frontend page visible after login.

Navigation bar: Logo, Search bar, Chatbot toggle button, User profile, Logout
Product cards grid — each card shows: product image (placeholder OK), name, price, rating, sentiment badge
Charts (using Chart.js or Recharts):
   - Price Trend: line chart of price changes over time
   - Rating Distribution: bar chart
   - Sentiment Breakdown: pie chart (positive/negative/neutral %)
Filter sidebar: price slider, category dropdown, sentiment filter, sort options
Chatbot panel: collapsible chat window on the right side
Fully responsive — works on mobile and desktop

All pages must use Tailwind CSS. No inline styles or external CSS frameworks like Bootstrap.


5. API Endpoints Summary
All APIs must follow REST conventions, return JSON, and use HTTP status codes correctly.



6. MongoDB Collections & Schema
6.1 users
{ _id, name, email, passwordHash, role: 'buyer'|'seller', createdAt }

6.2 products
{ _id, name, category, price (PKR), rating (0-5), reviewCount, availability, sourceUrl, platform: 'amazon'|'daraz'|'shopify', scrapedAt, sentimentScore (0-1), sentimentLabel: 'positive'|'negative'|'neutral' }

6.3 reviews
{ _id, productId (ref: products), reviewText, rating, sentimentLabel, sentimentScore, scrapedAt }

6.4 chatLogs
{ _id, userId (ref: users), message, botResponse, timestamp }


7. Expected Deliverables
The developer must hand over a complete, runnable project with the following:


8. Non-Functional Requirements


9. Hardware & Software Requirements



10. Project Contact Information



This document is the official developer brief for Review Lens FYP — The University of Faisalabad, Department of Computer Science.
