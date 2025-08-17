import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  Brain,
  Target,
  Award,
  Activity
} from "lucide-react";

interface ProgressViewProps {
  onBack: () => void;
  results?: any;
}

// Mock data for demonstration
const progressData = [
  { date: "Jan 15", overall: 82, memory: 85, attention: 78, language: 84, visuospatial: 80, executive: 83 },
  { date: "Jan 22", overall: 84, memory: 87, attention: 80, language: 86, visuospatial: 82, executive: 85 },
  { date: "Jan 29", overall: 86, memory: 89, attention: 82, language: 88, visuospatial: 84, executive: 87 },
  { date: "Feb 05", overall: 85, memory: 88, attention: 81, language: 87, visuospatial: 83, executive: 86 },
  { date: "Feb 12", overall: 87, memory: 90, attention: 83, language: 89, visuospatial: 85, executive: 88 },
  { date: "Today", overall: 89, memory: 92, attention: 85, language: 91, visuospatial: 87, executive: 90 }
];

const domainScores = [
  { domain: "Memory", score: 92, baseline: 85, improvement: "+7" },
  { domain: "Attention", score: 85, baseline: 78, improvement: "+7" },
  { domain: "Language", score: 91, baseline: 84, improvement: "+7" },
  { domain: "Visuospatial", score: 87, baseline: 80, improvement: "+7" },
  { domain: "Executive", score: 90, baseline: 83, improvement: "+7" }
];

export function ProgressView({ onBack, results }: ProgressViewProps) {
  const latestScore = progressData[progressData.length - 1];
  const previousScore = progressData[progressData.length - 2];
  const scoreChange = latestScore.overall - previousScore.overall;
  
  const insights = [
    {
      type: "improvement",
      title: "Memory Performance",
      description: "+7 points improvement over 4 weeks",
      icon: <TrendingUp className="w-4 h-4" />,
      color: "text-success"
    },
    {
      type: "stable",
      title: "Attention Consistency",
      description: "Steady performance with minimal variation",
      icon: <Target className="w-4 h-4" />,
      color: "text-primary"
    },
    {
      type: "focus",
      title: "Executive Function",
      description: "Area for continued development",
      icon: <Brain className="w-4 h-4" />,
      color: "text-warning"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack} size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="h-6 w-px bg-border" />
            <div>
              <h1 className="text-2xl font-bold">Progress Overview</h1>
              <p className="text-muted-foreground">Track your cognitive health journey</p>
            </div>
          </div>
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Assessment
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-primary/10 to-primary-glow/10 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-primary">{latestScore.overall}%</p>
                  <p className="text-sm font-medium text-muted-foreground">Overall Score</p>
                  <div className="flex items-center gap-1 mt-1">
                    {scoreChange > 0 ? (
                      <TrendingUp className="w-3 h-3 text-success" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-destructive" />
                    )}
                    <span className={`text-xs ${scoreChange > 0 ? 'text-success' : 'text-destructive'}`}>
                      {scoreChange > 0 ? '+' : ''}{scoreChange} points
                    </span>
                  </div>
                </div>
                <Award className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-foreground">15</p>
                  <p className="text-sm font-medium text-muted-foreground">Assessments</p>
                  <p className="text-xs text-accent mt-1">This month</p>
                </div>
                <Activity className="w-8 h-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-foreground">92%</p>
                  <p className="text-sm font-medium text-muted-foreground">Best Domain</p>
                  <p className="text-xs text-accent mt-1">Memory</p>
                </div>
                <Brain className="w-8 h-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-foreground">28</p>
                  <p className="text-sm font-medium text-muted-foreground">Day Streak</p>
                  <p className="text-xs text-accent mt-1">Personal best!</p>
                </div>
                <Target className="w-8 h-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Overall Progress */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Progress Trend
              </CardTitle>
              <CardDescription>
                Your cognitive assessment scores over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {progressData.slice(-3).map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium">{item.date}</p>
                      <p className="text-sm text-muted-foreground">Overall Assessment</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{item.overall}%</p>
                      <Progress value={item.overall} className="w-24 h-2 mt-1" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cognitive Domains */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Cognitive Domain Breakdown</CardTitle>
              <CardDescription>Performance across different cognitive areas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {domainScores.map((domain, index) => (
                  <div key={index} className="p-4 rounded-lg bg-muted/50 text-center">
                    <h4 className="font-medium text-sm mb-2">{domain.domain}</h4>
                    <div className="space-y-2">
                      <p className="text-2xl font-bold text-primary">{domain.score}%</p>
                      <Progress value={domain.score} className="h-2" />
                      <div className="text-xs text-muted-foreground">
                        <span>Baseline: {domain.baseline}%</span>
                        <br />
                        <span className="text-success">{domain.improvement} improvement</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Insights & Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>Insights & Recommendations</CardTitle>
            <CardDescription>
              AI-powered analysis of your cognitive health patterns
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {insights.map((insight, index) => (
                <div key={index} className="p-4 rounded-lg bg-muted/50 border border-border/50">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg bg-background ${insight.color}`}>
                      {insight.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground mb-1">{insight.title}</h4>
                      <p className="text-sm text-muted-foreground">{insight.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
              <h4 className="font-medium text-primary mb-2">Recommended Actions</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Continue daily brain training exercises to maintain memory improvements</li>
                <li>• Focus on attention-building activities like mindfulness meditation</li>
                <li>• Schedule next assessment in 7 days to track continued progress</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}