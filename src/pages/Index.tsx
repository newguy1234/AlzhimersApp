import { useState } from "react";
import { Dashboard } from "@/components/Dashboard";
import { AssessmentModule } from "@/components/AssessmentModule";
import { ProgressView } from "@/components/ProgressView";

type View = "dashboard" | "assessment" | "progress";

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

const Index = () => {
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [latestResults, setLatestResults] = useState<AssessmentResults | null>(null);

  const handleStartAssessment = () => {
    setCurrentView("assessment");
  };

  const handleViewProgress = () => {
    setCurrentView("progress");
  };

  const handleAssessmentComplete = (results: AssessmentResults) => {
    setLatestResults(results);
    setCurrentView("progress");
  };

  const handleBackToDashboard = () => {
    setCurrentView("dashboard");
  };

  return (
    <div className="min-h-screen bg-background">
      {currentView === "dashboard" && (
        <Dashboard 
          onStartAssessment={handleStartAssessment}
          onViewProgress={handleViewProgress}
        />
      )}
      
      {currentView === "assessment" && (
        <AssessmentModule
          onComplete={handleAssessmentComplete}
          onBack={handleBackToDashboard}
        />
      )}
      
      {currentView === "progress" && (
        <ProgressView
          onBack={handleBackToDashboard}
          results={latestResults}
        />
      )}
    </div>
  );
};

export default Index;