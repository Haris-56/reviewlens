# User & Upgrade Guide: ReviewLens

## 1. Introduction
ReviewLens helps you make smarter shopping decisions by analyzing what people actually think about products. Instead of reading hundreds of reviews, our AI does it for you and gives you a clear sentiment score.

## 2. Key Features
- **Smart Product Search**: Search across multiple platforms from one place.
- **Sentiment Analysis**: Get a breakdown of Positive vs. Negative feedback instantly.
- **Product Dashboard**: Track your previous analyses and see market trends.
- **AI Shopping Assistant**: Ask questions like "Best laptop under 100k" and get intelligent recommendations.
- **Watchlist**: Save products you're interested in for later.

## 3. How to Use
1. **Search**: Enter a product name on the home page.
2. **Analyze**: Click "Run AI Analysis" on any search result.
3. **Review**: Check the Dashboard for detailed sentiment charts and price data.
4. **Chat**: Use the AI Assistant tab to get personalized shopping advice.

## 4. Upgrading the Platform
- **Design**: The system uses a "Premium Dark" theme. To change colors or branding, update the variables in `index.css`.
- **Database**: To migrate or backup data, use a MongoDB management tool like Compass to access the `products` and `users` collections.
- **AI Performance**: Ensure your OpenAI API key has sufficient credits to keep the AI Assistant functional.

## 5. Troubleshooting
- **Database Errors**: If the dashboard doesn't load, check if the `MONGODB_URI` in the `.env` file is correct and accessible.
- **Analysis Fails**: Ensure the Python NLP service is running at the URL specified in your settings.
