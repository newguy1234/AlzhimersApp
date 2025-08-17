import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Clock, 
  CheckCircle, 
  ArrowLeft, 
  ArrowRight,
  Timer,
  Target
} from "lucide-react";
import assessmentIcon from "@/assets/assessment-icon.jpg";

interface AssessmentModuleProps {
  onComplete: (results: AssessmentResults) => void;
  onBack: () => void;
}

interface AssessmentResults {
  totalScore: number;
  domainScores: {
    memory: number;
    attention: number;
    language: number;
    visuospatial: number;
    executive: number;
  };
  duration: number;
  date: string;
}

const assessmentSteps = [
  {
    id: "memory",
    title: "Memory Assessment",
    description: "Recall sequences of words and numbers",
    duration: "3-4 minutes"
  },
  {
    id: "attention",
    title: "Attention & Focus",
    description: "Track moving objects and respond to signals",
    duration: "2-3 minutes"
  },
  {
    id: "language",
    title: "Language Skills",
    description: "Name objects and complete word patterns",
    duration: "3-4 minutes"
  },
  {
    id: "visuospatial",
    title: "Visual-Spatial",
    description: "Recognize patterns and spatial relationships",
    duration: "3-4 minutes"
  },
  {
    id: "executive",
    title: "Executive Function",
    description: "Problem-solving and planning tasks",
    duration: "4-5 minutes"
  }
];

export function AssessmentModule({ onComplete, onBack }: AssessmentModuleProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [currentTaskProgress, setCurrentTaskProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
        setCurrentTaskProgress(prev => Math.min(prev + 2, 100));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const handleStartStep = () => {
    setIsActive(true);
    setCurrentTaskProgress(0);
    
    // Simulate task completion after random time (10-30 seconds)
    const completionTime = Math.random() * 20000 + 10000;
    setTimeout(() => {
      setIsActive(false);
      const score = Math.floor(Math.random() * 25) + 75; // 75-100 range
      setResponses(prev => ({
        ...prev,
        [assessmentSteps[currentStep].id]: score
      }));
      setCurrentTaskProgress(100);
    }, completionTime);
  };

  const handleNextStep = () => {
    if (currentStep < assessmentSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
      setCurrentTaskProgress(0);
    } else {
      // Complete assessment
      const domainScores = {
        memory: responses.memory || 85,
        attention: responses.attention || 92,
        language: responses.language || 88,
        visuospatial: responses.visuospatial || 81,
        executive: responses.executive || 89
      };
      
      const totalScore = Math.round(
        Object.values(domainScores).reduce((a, b) => a + b, 0) / 5
      );

      onComplete({
        totalScore,
        domainScores,
        duration: timeElapsed,
        date: new Date().toISOString()
      });
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentStepData = assessmentSteps[currentStep];
  const hasCompletedCurrentStep = responses[currentStepData.id] !== undefined;
  const overallProgress = ((currentStep + (hasCompletedCurrentStep ? 1 : 0)) / assessmentSteps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack} size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Timer className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium">{formatTime(timeElapsed)}</span>
            </div>
          </div>
          <Badge variant="outline" className="bg-background">
            Step {currentStep + 1} of {assessmentSteps.length}
          </Badge>
        </div>

        {/* Overall Progress */}
        <Card className="mb-8 bg-background/60 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Assessment Progress</h2>
              <span className="text-sm text-muted-foreground">
                {Math.round(overallProgress)}% Complete
              </span>
            </div>
            <Progress value={overallProgress} className="h-2" />
            <div className="flex justify-between mt-2">
              {assessmentSteps.map((step, index) => (
                <div key={step.id} className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full border-2 ${
                    index < currentStep || responses[step.id] 
                      ? 'bg-primary border-primary' 
                      : index === currentStep 
                        ? 'border-primary bg-background' 
                        : 'border-muted bg-muted'
                  }`} />
                  <span className="text-xs mt-1 text-muted-foreground capitalize">
                    {step.id}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Current Assessment Step */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Step Info */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">{currentStepData.title}</CardTitle>
                  <CardDescription>{currentStepData.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">Estimated: {currentStepData.duration}</span>
                </div>
                
                {hasCompletedCurrentStep && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-success/10 border border-success/20">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <div>
                      <p className="text-sm font-medium text-success">Completed</p>
                      <p className="text-xs text-muted-foreground">
                        Score: {responses[currentStepData.id]}%
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Assessment Interface */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                {isActive ? "Assessment in Progress" : hasCompletedCurrentStep ? "Step Completed" : "Ready to Begin"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Assessment Visual */}
                <div className="aspect-video bg-gradient-to-br from-muted/50 to-muted rounded-lg flex items-center justify-center">
                  <img 
                    src={assessmentIcon} 
                    alt="Assessment" 
                    className="w-32 h-32 object-cover rounded-lg opacity-70"
                  />
                </div>

                {/* Task Progress */}
                {isActive && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Task Progress</span>
                      <span>{Math.round(currentTaskProgress)}%</span>
                    </div>
                    <Progress value={currentTaskProgress} className="h-2" />
                  </div>
                )}

                {/* Instructions */}
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-medium mb-2">Instructions:</h4>
                  <p className="text-sm text-muted-foreground">
                    {isActive 
                      ? "Follow the on-screen prompts and respond as accurately as possible. The assessment will automatically progress."
                      : hasCompletedCurrentStep
                        ? "Great job! You've completed this assessment. Click 'Next' to continue."
                        : "Click 'Start Assessment' when you're ready to begin this cognitive test."
                    }
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {!isActive && !hasCompletedCurrentStep && (
                    <Button 
                      onClick={handleStartStep}
                      className="flex-1 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground"
                    >
                      Start Assessment
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                  
                  {hasCompletedCurrentStep && (
                    <Button onClick={handleNextStep} className="flex-1">
                      {currentStep === assessmentSteps.length - 1 ? "Complete Assessment" : "Next Step"}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                  
                  {isActive && (
                    <Button disabled className="flex-1">
                      Assessment in Progress...
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}