# ReviewLens | AI-Powered Shopping Insights 🚀

ReviewLens is a premium product comparison platform tailored for the Pakistani market. It intelligently aggregates and analyzes data from Amazon, eBay, and Daraz to provide real-time price comparisons and AI-driven sentiment insights.

---

## 🌐 Hosting Recommendations

If you are looking to host this project for complete free or at minimum cost, here are the best options:

### 1. Completely Free Path (Best for Projects/MVPs)
*   **Frontend (React)**: [**Vercel**](https://vercel.com/) or [**Netlify**](https://www.netlify.com/). Both offer world-class free tiers for hobbyists. Simply connect your GitHub repository, and it will auto-deploy.
*   **Backend (Node.js)**: [**Render**](https://render.com/) (Free Tier). Render offers a free tier for web services. *Note: Free instances spin down after inactivity, so the first request might take ~30 seconds.*
*   **Database (MongoDB)**: [**MongoDB Atlas**](https://www.mongodb.com/products/platform/atlas-free-tier). The M0 free tier provides 512MB of storage, which is perfectly aligned with your project limits.

### 2. Affordable / Professional Path (Low Monthly Cost)
*   **All-in-One Service**: [**Railway**](https://railway.app/). Extremely easy to use. You pay only for what you use (usually < $5/month for small apps). It hosts your backend, frontend, and can even host a database in one place.
*   **VPS**: [**DigitalOcean Droplet**](https://www.digitalocean.com/) ($4-$6/month). Best if you want full control over your server.

---

## 🛠️ Tech Stack
- **Frontend**: React.js, Tailwind CSS, Lucide Icons.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **AI Engine**: Google Gemini 1.5 Flash / OpenAI GPT-3.5.
- **Email**: Nodemailer (Gmail SMTP).

---

## 🚀 Deployment Checklist
1. **Environment Variables**: Ensure you set the following in your hosting provider's "Environment Variables" section:
   - `MONGODB_URI`: Your MongoDB connection string.
   - `GEMINI_API_KEY`: For AI Chat logic.
   - `EMAIL_USER` & `EMAIL_PASS`: For OTP verification.
   - `PORT`: Set to `8000` (or as required by provider).
2. **Proxy Setting**: Ensure the React `package.json` proxy points to your production backend URL or use absolute URLs in `fetch` calls.

---

## 📦 How to Run Locally
1. Clone the repository.
2. Run `npm install` in the root.
3. Create a `.env` file with your credentials.
4. Run `npm start` to launch both server and client.

Developed with ❤️ for Advanced Shopping Intelligence.
