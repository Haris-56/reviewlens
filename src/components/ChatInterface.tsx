import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, Loader2, Send, Sparkles, User } from "lucide-react";
import { chatbotApi, type ChatMessage } from "@/lib/chatbotApi";
import { useAuth } from "@/context/AuthContext";
import ProductCard from "@/components/ProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";
import type { Product } from "@/data/mockData";

interface ChatInterfaceProps {
  fullPage?: boolean;
}

const ChatInterface = ({ fullPage = false }: ChatInterfaceProps) => {
  const { isAuthenticated } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const loadHistory = async () => {
      if (!isAuthenticated) return;
      try {
        const response = await chatbotApi.getHistory();
        if (response.history && response.history.length > 0) {
          setMessages(response.history);
        } else {
          setMessages([
            {
              _id: "default-msg",
              role: "assistant",
              content: "Hello! I can help you discover products, compare prices, and understand review sentiment across multiple e-commerce platforms. What are you shopping for today?",
              createdAt: new Date().toISOString(),
              products: [],
            },
          ]);
        }
      } catch (err) {
        console.warn("Failed to load chat history:", err);
      }
    };

    loadHistory();
  }, [isAuthenticated]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input;
    setInput("");

    const tempUserMessage: ChatMessage = {
      _id: Date.now().toString(),
      role: "user",
      content: userText,
      createdAt: new Date().toISOString(),
      products: [],
    };

    setMessages((prev) => [...prev, tempUserMessage]);
    setIsLoading(true);

    try {
      const response = await chatbotApi.sendMessage(userText);
      setMessages((prev) => {
        const filtered = prev.filter((m) => m._id !== tempUserMessage._id);
        return [...filtered, tempUserMessage, response.message];
      });
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          _id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Sorry, I encountered an issue communicating with the AI. Please make sure the server is running.",
          createdAt: new Date().toISOString(),
          products: [],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedQueries = [
    "Find laptops under PKR 150,000",
    "Best wireless headphones",
    "Compare iPhone 15 vs Samsung S24",
    "Price trends for MacBook Pro",
  ];

  const containerClass = fullPage ? "h-[calc(100vh-120px)]" : "h-[500px]";

  return (
    <Card variant="default" className={`flex flex-col overflow-hidden ${containerClass}`}>
      <CardHeader className="border-b border-border bg-white pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <Bot className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-lg">AI Shopping Assistant</CardTitle>
            <p className="text-xs text-muted-foreground">Powered by Gemini AI & Sentiment Analysis</p>
          </div>
          <Badge variant="success" className="ml-auto">Online</Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-4 overflow-y-auto bg-muted/30 p-4">
        {messages.map((message) => (
          <div
            key={message._id}
            className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                message.role === "user" ? "bg-primary" : "bg-secondary text-primary"
              }`}
            >
              {message.role === "user" ? (
                <User className="w-4 h-4 text-primary-foreground" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
            </div>
            
            <div className={`flex flex-col gap-2 ${message.role === "user" ? "items-end" : "items-start"} max-w-[80%]`}>
              <div
                className={`rounded-2xl px-4 py-3 ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-white shadow-sm"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                <span className="text-xs opacity-60 mt-2 block">
                  {new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
              
              {message.products && message.products.length > 0 && (
                <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 w-full">
                  {message.products.map((product) => (
                    <div key={product.id} className="w-64 max-w-full flex-shrink-0">
                      <ProductCard product={product} onClick={() => setSelectedProduct(product)} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-secondary text-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="rounded-2xl border border-border bg-white px-4 py-3 shadow-sm">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <span className="text-sm text-muted-foreground">Thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </CardContent>

      {messages.length <= 1 && !isLoading && (
        <div className="bg-white px-4 pb-4">
          <p className="text-xs text-muted-foreground mb-2">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {suggestedQueries.map((query, index) => (
              <Button
                key={index}
                variant="secondary"
                size="sm"
                className="text-xs"
                onClick={() => setInput(query)}
              >
                {query}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div className="border-t border-border bg-white p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-3"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about products, prices, or reviews..."
            className="flex-1"
          />
          <Button type="submit" variant="hero" size="icon" disabled={!input.trim() || isLoading}>
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </div>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </Card>
  );
};

export default ChatInterface;
