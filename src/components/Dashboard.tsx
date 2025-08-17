import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Brain, 
  Clock, 
  TrendingUp, 
  Calendar, 
  Activity,
  Bell,
  Star,
  ArrowRight,
  MessageCircle,
  Stethoscope
} from "lucide-react";
import brainHero from "@/assets/brain-hero.jpg";
import { ChatbotModal } from "./ChatbotModal";

interface DashboardProps {
  onStartAssessment: () => void;
  onViewProgress: () => void;
}

export function Dashboard({ onStartAssessment, onViewProgress }: DashboardProps) {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const quickStats = [
    { label: "Assessments Completed", value: "12", trend: "+2 this week" },
    { label: "Cognitive Score", value: "87%", trend: "+5% improvement" },
    { label: "Streak", value: "7 days", trend: "Personal best!" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-5"
          style={{ backgroundImage: `url(${brainHero})` }}
        />
        <div className="relative px-6 py-8 lg:px-12 lg:py-16">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Good morning, Sarah
                </h1>
                <p className="text-muted-foreground">{today}</p>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant="outline" className="bg-background/50">
                  <Bell className="w-3 h-3 mr-1" />
                  3 reminders
                </Badge>
                <Avatar className="h-10 w-10">
                  <AvatarFallback>SM</AvatarFallback>
                </Avatar>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {quickStats.map((stat, index) => (
                <Card key={index} className="bg-background/60 backdrop-blur-sm border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                        <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                        <p className="text-xs text-accent mt-1">{stat.trend}</p>
                      </div>
                      <TrendingUp className="w-5 h-5 text-accent" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Main Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Assessment Card */}
              <Card className="bg-gradient-to-br from-primary/10 to-primary-glow/10 border-primary/20">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Brain className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Cognitive Assessment</CardTitle>
                      <CardDescription>
                        Ready for your weekly cognitive check-in?
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Weekly Progress</span>
                        <span>2/3 completed</span>
                      </div>
                      <Progress value={67} className="h-2" />
                    </div>
                    <Button 
                      onClick={onStartAssessment}
                      className="w-full bg-gradient-to-r from-primary to-primary-glow text-primary-foreground hover:shadow-glow transition-all duration-300"
                    >
                      Start Assessment
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Progress Card */}
              <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Activity className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Progress Tracking</CardTitle>
                      <CardDescription>
                        View your cognitive health journey
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Latest Score</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-accent fill-current" />
                        <span className="font-semibold">87%</span>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={onViewProgress}
                      className="w-full border-accent/30 text-accent hover:bg-accent/10"
                    >
                      View Detailed Progress
                      <TrendingUp className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Health Assistant Card */}
              <Card className="bg-gradient-to-br from-primary/5 to-muted/5 border-primary/10">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <MessageCircle className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Health Assistant</CardTitle>
                      <CardDescription>
                        Ask questions about cognitive health
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Available 24/7</span>
                      <div className="flex items-center gap-1">
                        <Stethoscope className="w-4 h-4 text-primary" />
                        <span className="font-semibold text-xs">HIPAA Safe</span>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsChatbotOpen(true)}
                      className="w-full border-primary/30 text-primary hover:bg-primary/10"
                    >
                      Start Conversation
                      <MessageCircle className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="bg-background/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { activity: "Completed Memory Assessment", time: "2 hours ago", score: "92%" },
                    { activity: "Finished Daily Brain Training", time: "Yesterday", score: "85%" },
                    { activity: "Updated Health Profile", time: "3 days ago", score: "—" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                      <div>
                        <p className="font-medium text-foreground">{item.activity}</p>
                        <p className="text-sm text-muted-foreground">{item.time}</p>
                      </div>
                      {item.score !== "—" && (
                        <Badge variant="secondary">{item.score}</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Chatbot Modal */}
      <ChatbotModal 
        isOpen={isChatbotOpen} 
        onClose={() => setIsChatbotOpen(false)} 
      />
    </div>
  );
}