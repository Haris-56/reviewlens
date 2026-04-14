# Technical Documentation: ReviewLens Platform

## 1. Project Overview
ReviewLens is a full-stack SAAS platform designed to analyze product reviews and sentiment across multiple e-commerce platforms (Amazon, Daraz, etc.). It uses a React frontend, Node.js/Express backend, and a Python-based NLP engine for sentiment analysis.

## 2. Technology Stack
- **Frontend**: React (v18), Tailwind CSS, React Icons (Feather Icons), Framer Motion (for animations).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose ODM).
- **Analysis**: Python (External service) for NLP sentiment scoring.
- **Mailing**: Nodemailer (Gmail service) for OTP verification.

## 3. Architecture & Data Flow
1. **Search**: Users search for products on the Home page.
2. **Scraping**: The backend triggers a puppeteer/cheerio scraper (Daraz/Amazon).
3. **Analysis**:
   - Product reviews are scraped.
   - Reviews are sent to the Python NLP microservice.
   - Sentiment scores (Positive, Neutral, Negative) are calculated.
4. **Persistence**: Analyzed products are saved to MongoDB to power the Dashboard analytics.
5. **Dashboard**: Fetches aggregated data from MongoDB to show overall trends, platform distribution, and recent activity.

## 4. Key Components
- `src/backend/server.js`: Main API server handling routing and integration.
- `src/backend/db.js`: Database connection and MongoDB Models (User, Product).
- `src/frontend/Dashboard`: Dynamic analytics view using real data from MongoDB.
- `src/frontend/AIAssistant`: OpenAI-powered shopping assistant.
- `src/frontend/Navbar/navbar.js`: Unified navigation component with glassmorphism design.

## 5. Environment Variables (.env)
- `PORT`: Server port (default 8000).
- `MONGODB_URI`: Connection string for MongoDB Atlas.
- `EMAIL_USER` / `EMAIL_PASS`: Credentials for OTP mailing.
- `PYTHON_APP_URL`: URL of the sentiment analysis microservice.
- `OPENAI_API_KEY`: API key for the AI Shopping Assistant.

## 6. Maintenance & Scalability
- **Adding Platforms**: New scrapers should be added to `src/backend/scrapper/` and integrated into the search/analysis routes.
- **UI Updates**: Global styles are managed in `src/index.css`. All components utilize the glassmorphism design system.
