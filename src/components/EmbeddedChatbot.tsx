import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  MessageCircle, 
  Send, 
  Bot, 
  User, 
  Clock,
  AlertTriangle,
  Heart,
  Brain
} from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "bot";
  timestamp: Date;
  type?: "normal" | "medical-alert" | "suggestion";
}

const predefinedQuestions = [
  "What are early signs of memory problems?",
  "How often should I take assessments?",
  "What should I do if I'm concerned about my results?",
  "Tell me about cognitive exercises"
];

const botResponses = {
  "memory": "Early signs of memory problems can include forgetting recent conversations, misplacing items frequently, difficulty following instructions, or getting lost in familiar places. However, it's important to note that occasional forgetfulness is normal. If you're experiencing persistent memory concerns, I recommend discussing them with your healthcare provider and continuing regular cognitive assessments.",
  
  "assessment": "For optimal monitoring, I recommend taking cognitive assessments 1-2 times per week. This frequency allows us to track meaningful changes while avoiding assessment fatigue. Your current schedule shows you're doing great with regular testing! Remember, consistency is more important than frequency.",
  
  "results": "If you're concerned about your assessment results, here's what I recommend: 1) Don't panic - single assessments can vary due to many factors like sleep, stress, or mood. 2) Look at trends over time rather than individual scores. 3) Contact your healthcare provider if you notice consistent declining patterns. 4) Continue regular assessments to build a comprehensive picture.",
  
  "exercises": "Cognitive exercises can help maintain brain health! Try these activities: memory games, crossword puzzles, learning new skills, reading regularly, social interactions, physical exercise, and meditation. Our app includes therapeutic exercises designed specifically for cognitive enhancement. Would you like me to recommend some based on your assessment results?",
  
  "default": "I'm here to help with questions about cognitive health, memory concerns, and using this assessment platform. I can provide general information, but for medical advice, please consult with your healthcare provider. How can I assist you today?"
};

export function EmbeddedChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm your cognitive health assistant. I can help answer questions about memory, cognitive assessments, and brain health. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
      type: "normal"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes("memory") || lowerMessage.includes("forget")) {
      return botResponses.memory;
    } else if (lowerMessage.includes("assessment") || lowerMessage.includes("test") || lowerMessage.includes("often")) {
      return botResponses.assessment;
    } else if (lowerMessage.includes("result") || lowerMessage.includes("score") || lowerMessage.includes("concern")) {
      return botResponses.results;
    } else if (lowerMessage.includes("exercise") || lowerMessage.includes("activity") || lowerMessage.includes("brain")) {
      return botResponses.exercises;
    } else {
      return botResponses.default;
    }
  };

  const handleSendMessage = async (message?: string) => {
    const messageText = message || inputValue.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: messageText,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: generateBotResponse(messageText),
        sender: "bot",
        timestamp: new Date(),
        type: messageText.toLowerCase().includes("concern") || messageText.toLowerCase().includes("worried") 
          ? "medical-alert" : "normal"
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-muted/5 border-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <MessageCircle className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-xl">Health Assistant</h3>
            <p className="text-sm text-muted-foreground font-normal">
              Your personal cognitive health companion
            </p>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Quick Questions */}
          <div className="pb-4">
            <p className="text-sm font-medium mb-3">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {predefinedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => handleSendMessage(question)}
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="h-64 border rounded-lg bg-background/50">
            <ScrollArea ref={scrollAreaRef} className="h-full p-4">
              <div className="space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-2 ${
                      message.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.sender === "bot" && (
                      <div className="flex-shrink-0">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                          <Bot className="w-3 h-3 text-primary" />
                        </div>
                      </div>
                    )}
                    
                    <div
                      className={`max-w-[80%] rounded-lg p-2 text-xs ${
                        message.sender === "user"
                          ? "bg-primary text-primary-foreground"
                          : message.type === "medical-alert"
                          ? "bg-warning/10 border border-warning/20"
                          : "bg-muted"
                      }`}
                    >
                      {message.type === "medical-alert" && (
                        <div className="flex items-center gap-1 mb-1">
                          <AlertTriangle className="w-3 h-3 text-warning" />
                          <span className="text-xs font-medium text-warning">
                            Medical Information
                          </span>
                        </div>
                      )}
                      
                      <p className="leading-relaxed">{message.content}</p>
                      
                      <div className="flex items-center gap-1 mt-1">
                        <Clock className="w-2 h-2 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {message.timestamp.toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      </div>
                    </div>

                    {message.sender === "user" && (
                      <div className="flex-shrink-0">
                        <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center">
                          <User className="w-3 h-3 text-accent" />
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="flex gap-2 justify-start">
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                        <Bot className="w-3 h-3 text-primary" />
                      </div>
                    </div>
                    <div className="bg-muted rounded-lg p-2">
                      <div className="flex space-x-1">
                        <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" />
                        <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                        <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Input */}
          <div className="space-y-2">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about cognitive health..."
                className="flex-1 text-sm"
                disabled={isTyping}
              />
              <Button 
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim() || isTyping}
                size="icon"
                className="bg-primary hover:bg-primary/90 w-8 h-8"
              >
                <Send className="w-3 h-3" />
              </Button>
            </div>
            
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Heart className="w-3 h-3" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-1">
                <Brain className="w-3 h-3" />
                <span>Evidence-based</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
