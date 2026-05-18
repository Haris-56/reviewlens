import { ChatMessage } from "../models/ChatMessage.js";
import { getDatasetProducts } from "../services/productDatasetService.js";
import { env } from "../config/env.js";

// Helper to search products locally in case Gemini fails or key is missing
const fallbackLocalSearch = (message, products) => {
  const query = message.toLowerCase();
  
  // Extract potential budget
  let maxPrice = Infinity;
  const kMatch = query.match(/under\s+(?:pkr\s+)?(\d+)\s*k/i);
  const rawMatch = query.match(/under\s+(?:pkr\s+)?(\d+)(?!\s*k)/i);
  if (kMatch) {
    maxPrice = Number(kMatch[1]) * 1000;
  } else if (rawMatch) {
    maxPrice = Number(rawMatch[1]);
  }

  // Filter products
  const matched = products.filter(p => {
    const nameMatch = p.name.toLowerCase().includes(query) || 
                      p.category.toLowerCase().includes(query) ||
                      (p.brand && p.brand.toLowerCase().includes(query));
                      
    const priceMatch = p.price <= maxPrice;
    return nameMatch && priceMatch;
  }).slice(0, 3);
  
  let content = `I searched our catalog for: "${message}".`;
  if (matched.length > 0) {
    content += ` Here are the best products I found matching your criteria:`;
  } else {
    content += ` I couldn't find any direct matches within those criteria. Here are a couple of featured items from our database.`;
  }
  
  return {
    content,
    productIds: matched.length > 0 ? matched.map(p => p.id) : products.slice(0, 2).map(p => p.id)
  };
};

export const listChatHistory = async (req, res, next) => {
  try {
    const history = await ChatMessage.find({ userId: req.user._id }).sort({ createdAt: 1 });
    res.json({ history });
  } catch (error) {
    next(error);
  }
};

export const sendChatMessage = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ message: "Message is required." });
    }

    // Save user message to database
    await ChatMessage.create({
      userId: req.user._id,
      role: "user",
      content: message,
    });

    // Fetch the available products in catalog
    const { products } = await getDatasetProducts({ limit: 100 });
    
    let chatbotResponse = null;

    if (env.geminiApiKey) {
      try {
        const productCatalog = products.map(p => ({
          id: p.id,
          name: p.name,
          price: `${p.currency || 'PKR'} ${p.price}`,
          rating: p.rating,
          platform: p.platform,
          category: p.category,
          sentiment_positive: `${p.sentiment?.positive}%`
        }));

        const systemInstruction = `You are the Review Lens shopping assistant. Below is the list of products currently available in our marketplace catalog.

Marketplace Products:
${JSON.stringify(productCatalog, null, 2)}

Analyze the user query. Recommend the best matching products from the list. Explain why you recommended them based on price, category, rating, and review sentiment.
Be polite, helpful, and naturally conversational.
Format your response strictly as a JSON object matching this schema:
{
  "content": "natural-language markdown response text...",
  "productIds": ["matching-product-id-1", "matching-product-id-2"]
}`;

        const payload = {
          contents: [
            {
              role: "user",
              parts: [{ text: systemInstruction + `\n\nUser prompt: "${message}"` }]
            }
          ],
          generationConfig: {
            responseMimeType: "application/json"
          }
        };

        const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${env.geminiApiKey}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(12000)
        });

        if (response.ok) {
          const responseData = await response.json();
          const text = responseData.candidates?.[0]?.content?.parts?.[0]?.text;
          chatbotResponse = JSON.parse(text);
        } else {
          console.warn("Gemini API call failed, falling back to local search.");
        }
      } catch (geminiError) {
        console.warn("Error calling Gemini API:", geminiError.message);
      }
    }

    // Fallback if Gemini failed or is not configured
    if (!chatbotResponse) {
      chatbotResponse = fallbackLocalSearch(message, products);
    }

    // Fetch the actual full product objects for matched IDs
    const matchedProducts = products.filter(p => chatbotResponse.productIds.includes(p.id));

    // Save assistant message to database
    const assistantMessage = await ChatMessage.create({
      userId: req.user._id,
      role: "assistant",
      content: chatbotResponse.content,
      products: matchedProducts,
    });

    res.json({ message: assistantMessage });
  } catch (error) {
    next(error);
  }
};
