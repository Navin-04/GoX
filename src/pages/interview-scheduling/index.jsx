import React, { useState, useEffect } from 'react';
import NavigationBar from '../../components/ui/NavigationBar';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import SchedulingForm from './components/SchedulingForm';
import InterviewCalendar from './components/InterviewCalendar';
import QuickActions from './components/QuickActions';
import SchedulingStats from './components/SchedulingStats';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const InterviewScheduling = () => {
  const [showAIConfig, setShowAIConfig] = useState(false);
  const [aiConfig, setAIConfig] = useState({
    role: 'Interviewer',
    feedbackType: 'Detailed',
    language: 'English',
    strictness: 'Balanced',
    enableEmotionDetection: true,
    enableBiometric: true
  });

  const handleAIConfigChange = (field, value) => {
    setAIConfig(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveAIConfig = () => {
    setShowAIConfig(false);
    // Optionally: persist config or trigger AI setup logic here
  };
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [scheduledInterviews, setScheduledInterviews] = useState([]);
  const [activeView, setActiveView] = useState('schedule'); // 'schedule', 'calendar', 'stats'
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleScheduleInterview = (interviewData) => {
    setScheduledInterviews(prev => [...prev, interviewData]);
    setShowSuccessMessage(true);
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
  };

  const handleQuickSchedule = (quickScheduleData) => {
    console.log('Quick schedule:', quickScheduleData);
    // Handle quick scheduling logic here
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationBar />
        <div className="pt-16">
          <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto animate-pulse">
                <Icon name="Calendar" size={24} className="text-primary" />
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-muted/20 rounded w-48 mx-auto animate-pulse" />
                <div className="h-3 bg-muted/20 rounded w-32 mx-auto animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <BreadcrumbTrail />
            
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mt-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold text-foreground">
                  Interview Scheduling
                </h1>
                <p className="text-text-secondary">
                  Create and manage AI-powered virtual interviews with biometric analysis
                </p>
              </div>
              
              <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                <div className="flex items-center space-x-1 bg-muted/20 rounded-lg p-1">
                  {[
                    { id: 'schedule', label: 'Schedule', icon: 'Calendar' },
                    { id: 'calendar', label: 'Calendar', icon: 'CalendarDays' },
                    { id: 'stats', label: 'Stats', icon: 'BarChart3' }
                  ]?.map((view) => (
                    <Button
                      key={view?.id}
                      variant={activeView === view?.id ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setActiveView(view?.id)}
                      iconName={view?.icon}
                      iconPosition="left"
                      className="text-sm"
                    >
                      {view?.label}
                    </Button>
                  ))}
                </div>
                
                <Button
                  variant="outline"
                  iconName="Download"
                  iconPosition="left"
                >
                  Export Schedule
                </Button>
              </div>
            </div>
          </div>

          {/* Success Message */}
          {showSuccessMessage && (
            <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-lg flex items-center space-x-3 animate-slide-in">
              <div className="w-8 h-8 bg-success/20 rounded-lg flex items-center justify-center">
                <Icon name="CheckCircle" size={20} className="text-success" />
              </div>
              <div>
                <p className="text-success font-medium">Interview Scheduled Successfully!</p>
                <p className="text-success/80 text-sm">
                  Meeting link has been generated and notifications sent to all participants.
                </p>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="space-y-8">
            {activeView === 'schedule' && (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Left Column - Scheduling Form */}
                <div className="xl:col-span-2">
                  <SchedulingForm
                    onScheduleInterview={handleScheduleInterview}
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                  />
                </div>

                {/* Right Column - Quick Actions */}
                <div className="space-y-6">
                  <QuickActions
                    onQuickSchedule={handleQuickSchedule}
                  />
                </div>
              </div>
            )}

            {activeView === 'calendar' && (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Left Column - Calendar */}
                <div className="xl:col-span-2">
                  <InterviewCalendar
                    onDateSelect={handleDateSelect}
                    onTimeSelect={handleTimeSelect}
                    scheduledInterviews={scheduledInterviews}
                  />
                </div>

                {/* Right Column - Quick Actions */}
                <div className="space-y-6">
                  <QuickActions
                    onQuickSchedule={handleQuickSchedule}
                  />
                </div>
              </div>
            )}

            {activeView === 'stats' && (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Left Column - Stats */}
                <div className="xl:col-span-2">
                  <SchedulingStats
                    scheduledInterviews={scheduledInterviews}
                  />
                </div>

                {/* Right Column - Quick Actions */}
                <div className="space-y-6">
                  <QuickActions
                    onQuickSchedule={handleQuickSchedule}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Bar */}
          <div className="mt-12 p-6 bg-card rounded-xl border border-border">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <Icon name="Zap" size={24} className="text-background" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    AI-Powered Interview Analytics
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Get real-time insights during interviews with emotion detection and conversation analysis
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  iconName="Settings"
                  iconPosition="left"
                  onClick={() => setShowAIConfig(true)}
                >
                  Configure AI
                </Button>
      {/* AI Configuration Modal */}
      {showAIConfig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="bg-card rounded-xl border border-border max-w-md w-full p-6 relative">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Icon name="Settings" size={20} className="text-primary" />
              Configure AI for Interview
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">AI Role</label>
                <select className="w-full p-2 rounded border border-border bg-surface text-foreground" value={aiConfig.role} onChange={e => handleAIConfigChange('role', e.target.value)}>
                  <option value="Interviewer">Interviewer</option>
                  <option value="Observer">Observer</option>
                  <option value="Assistant">Assistant</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Feedback Type</label>
                <select className="w-full p-2 rounded border border-border bg-surface text-foreground" value={aiConfig.feedbackType} onChange={e => handleAIConfigChange('feedbackType', e.target.value)}>
                  <option value="Detailed">Detailed</option>
                  <option value="Summary">Summary</option>
                  <option value="Minimal">Minimal</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Language</label>
                <select className="w-full p-2 rounded border border-border bg-surface text-foreground" value={aiConfig.language} onChange={e => handleAIConfigChange('language', e.target.value)}>
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="German">German</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Strictness</label>
                <select className="w-full p-2 rounded border border-border bg-surface text-foreground" value={aiConfig.strictness} onChange={e => handleAIConfigChange('strictness', e.target.value)}>
                  <option value="Lenient">Lenient</option>
                  <option value="Balanced">Balanced</option>
                  <option value="Strict">Strict</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={aiConfig.enableEmotionDetection} onChange={e => handleAIConfigChange('enableEmotionDetection', e.target.checked)} />
                <span className="text-sm text-foreground">Enable Emotion Detection</span>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={aiConfig.enableBiometric} onChange={e => handleAIConfigChange('enableBiometric', e.target.checked)} />
                <span className="text-sm text-foreground">Enable Biometric Monitoring</span>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowAIConfig(false)}>Cancel</Button>
              <Button variant="primary" onClick={handleSaveAIConfig}>Save</Button>
            </div>
          </div>
        </div>
      )}
                <Button
                  iconName="Play"
                  iconPosition="left"
                >
                  Start Demo
                </Button>
              </div>
            </div>
          </div>

          {/* Feature Highlights */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: 'Brain',
                title: 'AI Analysis',
                description: 'Real-time emotion detection and biometric monitoring during interviews',
                color: 'primary'
              },
              {
                icon: 'Video',
                title: 'Virtual Rooms',
                description: 'Secure video conferencing with integrated recording capabilities',
                color: 'secondary'
              },
              {
                icon: 'BarChart3',
                title: 'Smart Insights',
                description: 'Comprehensive analytics and candidate comparison tools',
                color: 'accent'
              }
            ]?.map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-colors duration-200"
              >
                <div className={`
                  w-12 h-12 rounded-xl flex items-center justify-center mb-4
                  ${feature?.color === 'primary' ? 'bg-primary/10' : ''}
                  ${feature?.color === 'secondary' ? 'bg-secondary/10' : ''}
                  ${feature?.color === 'accent' ? 'bg-accent/10' : ''}
                `}>
                  <Icon 
                    name={feature?.icon} 
                    size={24} 
                    className={`
                      ${feature?.color === 'primary' ? 'text-primary' : ''}
                      ${feature?.color === 'secondary' ? 'text-secondary' : ''}
                      ${feature?.color === 'accent' ? 'text-accent' : ''}
                    `} 
                  />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature?.title}
                </h3>
                <p className="text-sm text-text-secondary">
                  {feature?.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewScheduling;