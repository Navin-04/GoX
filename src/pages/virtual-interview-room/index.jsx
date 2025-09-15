import React, { useState, useEffect } from 'react';
import NavigationBar from '../../components/ui/NavigationBar';

import VideoInterface from './components/VideoInterface';
import AIAnalysisPanel from './components/AIAnalysisPanel';
import QuestionBankPanel from './components/QuestionBankPanel';
import InterviewHeader from './components/InterviewHeader';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const VirtualInterviewRoom = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState('excellent');
  const [isAIPanelVisible, setIsAIPanelVisible] = useState(true);
  const [isQuestionPanelVisible, setIsQuestionPanelVisible] = useState(false);
  const [interviewDuration, setInterviewDuration] = useState(0);

  // Mock interview data
  const interviewData = {
    id: "INT-2025-001",
    candidateName: "Sarah Chen",
    position: "Senior Frontend Developer",
    date: "September 14, 2025",
    startTime: "2:00 PM",
    duration: interviewDuration,
    plannedDuration: 3600, // 60 minutes
    interviewer: "Zai AI Recruiter",
    interviewerType: "AI",
    status: "in-progress"
  };

  // Timer for interview duration
  useEffect(() => {
    const timer = setInterval(() => {
      setInterviewDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate connection status changes
  useEffect(() => {
    const statusInterval = setInterval(() => {
      const statuses = ['excellent', 'good', 'poor'];
      const randomStatus = statuses?.[Math.floor(Math.random() * statuses?.length)];
      setConnectionStatus(randomStatus);
    }, 30000);

    return () => clearInterval(statusInterval);
  }, []);

  const handleToggleRecording = () => {
    setIsRecording(!isRecording);
  };

  const handleToggleScreenShare = () => {
    setIsScreenSharing(!isScreenSharing);
  };

  const handleToggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
  };

  const handleToggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled);
  };

  const handleToggleAIPanel = () => {
    setIsAIPanelVisible(!isAIPanelVisible);
    if (!isAIPanelVisible && isQuestionPanelVisible) {
      setIsQuestionPanelVisible(false);
    }
  };

  const handleToggleQuestionPanel = () => {
    setIsQuestionPanelVisible(!isQuestionPanelVisible);
    if (!isQuestionPanelVisible && isAIPanelVisible) {
      setIsAIPanelVisible(false);
    }
  };

  const [interviewEnded, setInterviewEnded] = useState(false);
  const [showEndConfirm, setShowEndConfirm] = useState(false);

  const handleEndInterview = () => {
    setShowEndConfirm(true);
  };

  const confirmEndInterview = () => {
    setInterviewEnded(true);
    setShowEndConfirm(false);
  };

  const cancelEndInterview = () => {
    setShowEndConfirm(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      {showEndConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="bg-card rounded-xl border border-border max-w-md w-full p-6 relative text-center">
            <h3 className="text-lg font-semibold text-foreground mb-4">End Interview?</h3>
            <p className="text-text-secondary mb-6">Are you sure you want to end this interview? This action cannot be undone.</p>
            <div className="flex justify-center gap-4">
              <Button variant="outline" onClick={cancelEndInterview}>Cancel</Button>
              <Button variant="destructive" onClick={confirmEndInterview}>End Interview</Button>
            </div>
          </div>
        </div>
      )}
      <div className="pt-16">
        {/* Header */}
        <InterviewHeader
          interviewData={interviewData}
          onEndInterview={handleEndInterview}
          onToggleAIPanel={handleToggleAIPanel}
          onToggleQuestionPanel={handleToggleQuestionPanel}
          isAIPanelVisible={isAIPanelVisible}
          isQuestionPanelVisible={isQuestionPanelVisible}
        />
        {/* Main Content or Ended Message */}
        {interviewEnded ? (
          <div className="flex flex-col items-center justify-center py-32">
            <Icon name="CheckCircle" size={64} className="text-success mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-2">Interview Ended</h2>
            <p className="text-text-secondary text-lg">Thank you for participating. You may now close this window or view the interview summary.</p>
          </div>
        ) : (
          <>
            {/* Main Content */}
            <div className="flex flex-col lg:flex-row h-[calc(100vh-140px)]">
              {/* Video Interface */}
              <div className="flex-1 p-2 sm:p-4 lg:p-6 min-h-0">
                <VideoInterface
                  isRecording={isRecording}
                  onToggleRecording={handleToggleRecording}
                  onToggleScreenShare={handleToggleScreenShare}
                  isScreenSharing={isScreenSharing}
                  onToggleAudio={handleToggleAudio}
                  onToggleVideo={handleToggleVideo}
                  isAudioEnabled={isAudioEnabled}
                  isVideoEnabled={isVideoEnabled}
                  connectionStatus={connectionStatus}
                />
              </div>
              {/* Side Panels */}
              <div className="flex flex-row lg:flex-col">
                <AIAnalysisPanel
                  isVisible={isAIPanelVisible}
                  onToggle={handleToggleAIPanel}
                />
                <QuestionBankPanel
                  isVisible={isQuestionPanelVisible}
                  onToggle={handleToggleQuestionPanel}
                />
              </div>
            </div>
            {/* Mobile Bottom Controls */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-sm border-t border-border p-2 sm:p-4 z-50">
              <div className="flex items-center justify-center space-x-2 sm:space-x-4">
                <Button
                  variant={isAudioEnabled ? "default" : "destructive"}
                  size="icon"
                  onClick={handleToggleAudio}
                  className="rounded-full w-10 h-10 sm:w-12 sm:h-12"
                >
                  <Icon name={isAudioEnabled ? "Mic" : "MicOff"} size={16} className="sm:text-lg" />
                </Button>
                <Button
                  variant={isVideoEnabled ? "default" : "destructive"}
                  size="icon"
                  onClick={handleToggleVideo}
                  className="rounded-full w-10 h-10 sm:w-12 sm:h-12"
                >
                  <Icon name={isVideoEnabled ? "Video" : "VideoOff"} size={16} className="sm:text-lg" />
                </Button>
                <Button
                  variant={isRecording ? "destructive" : "outline"}
                  size="icon"
                  onClick={handleToggleRecording}
                  className="rounded-full w-10 h-10 sm:w-12 sm:h-12"
                >
                  <Icon name={isRecording ? "Square" : "Circle"} size={16} className="sm:text-lg" />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={handleEndInterview}
                  className="rounded-full w-10 h-10 sm:w-12 sm:h-12"
                >
                  <Icon name="PhoneOff" size={16} className="sm:text-lg" />
                </Button>
              </div>
            </div>
            {/* Mobile Panel Toggles */}
            <div className="lg:hidden fixed top-20 right-2 sm:right-4 flex flex-col space-y-2 z-40">
              <Button
                variant={isAIPanelVisible ? "default" : "outline"}
                size="icon"
                onClick={handleToggleAIPanel}
                className="rounded-full shadow-lg w-10 h-10 sm:w-12 sm:h-12"
              >
                <Icon name="Brain" size={16} className="sm:text-lg" />
              </Button>
              <Button
                variant={isQuestionPanelVisible ? "default" : "outline"}
                size="icon"
                onClick={handleToggleQuestionPanel}
                className="rounded-full shadow-lg w-10 h-10 sm:w-12 sm:h-12"
              >
                <Icon name="BookOpen" size={16} className="sm:text-lg" />
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VirtualInterviewRoom;