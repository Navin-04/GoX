import React, { useState } from 'react';
import NavigationBar from '../../components/ui/NavigationBar';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import EmotionAnalysisChart from './components/EmotionAnalysisChart';
import BiometricAnalysisPanel from './components/BiometricAnalysisPanel';
import KeyInsightsPanel from './components/KeyInsightsPanel';
import ComparativeAnalytics from './components/ComparativeAnalytics';
import PlaybackIntegration from './components/PlaybackIntegration';
import AnalyticsFilters from './components/AnalyticsFilters';

const InterviewAnalytics = () => {
  const [activeView, setActiveView] = useState('overview');
  const [filters, setFilters] = useState({});

  const candidateInfo = {
    name: 'Sarah Chen',
    position: 'Senior Full Stack Developer',
    interviewDate: '2025-01-14',
    duration: '25:00',
    interviewer: 'Michael Rodriguez',
    overallScore: 87,
    recommendation: 'Strong Hire'
  };

  const viewTabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'detailed', label: 'Detailed Analysis', icon: 'BarChart3' },
    { id: 'comparison', label: 'Comparison', icon: 'GitCompare' },
    { id: 'playback', label: 'Playback', icon: 'Play' }
  ];

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // Apply filters to data
  };

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-success';
    if (score >= 70) return 'text-primary';
    if (score >= 55) return 'text-warning';
    return 'text-accent';
  };

  const getScoreBg = (score) => {
    if (score >= 85) return 'bg-success/10';
    if (score >= 70) return 'bg-primary/10';
    if (score >= 55) return 'bg-warning/10';
    return 'bg-accent/10';
  };

  const renderOverviewView = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmotionAnalysisChart />
        <BiometricAnalysisPanel />
      </div>
      <KeyInsightsPanel />
    </div>
  );

  const renderDetailedView = () => (
    <div className="space-y-6">
      <AnalyticsFilters onFiltersChange={handleFiltersChange} />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <EmotionAnalysisChart />
        </div>
        <div className="space-y-6">
          <BiometricAnalysisPanel />
        </div>
      </div>
      <KeyInsightsPanel />
    </div>
  );

  const renderComparisonView = () => (
    <div className="space-y-6">
      <ComparativeAnalytics />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmotionAnalysisChart />
        <KeyInsightsPanel />
      </div>
    </div>
  );

  const renderPlaybackView = () => (
    <div className="space-y-6">
      <PlaybackIntegration />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmotionAnalysisChart />
        <BiometricAnalysisPanel />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <BreadcrumbTrail className="mb-4" />
            
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-glow">
                  <Icon name="BarChart3" size={28} className="text-background" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    Interview Analytics
                  </h1>
                  <p className="text-text-secondary font-mono">
                    AI-powered insights and biometric analysis for data-driven hiring decisions
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button variant="outline" iconName="Download" iconPosition="left">
                  Export Report
                </Button>
                <Button variant="default" iconName="Share" iconPosition="left">
                  Share Analysis
                </Button>
              </div>
            </div>
          </div>

          {/* Candidate Summary Card */}
          <div className={`${getScoreBg(candidateInfo?.overallScore)} border border-primary/20 rounded-xl p-6 mb-8`}>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-4">
                <img
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
                  alt={candidateInfo?.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                />
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-1">
                    {candidateInfo?.name}
                  </h2>
                  <p className="text-text-secondary font-mono mb-2">
                    {candidateInfo?.position}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary font-mono">
                    <div className="flex items-center space-x-1">
                      <Icon name="Calendar" size={14} />
                      <span>{candidateInfo?.interviewDate}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} />
                      <span>{candidateInfo?.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="User" size={14} />
                      <span>{candidateInfo?.interviewer}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className={`text-3xl font-bold ${getScoreColor(candidateInfo?.overallScore)} mb-1`}>
                    {candidateInfo?.overallScore}%
                  </div>
                  <div className="text-sm text-text-secondary font-mono">
                    Overall Score
                  </div>
                </div>
                <div className="text-center">
                  <div className={`text-lg font-semibold ${getScoreColor(candidateInfo?.overallScore)} mb-1`}>
                    {candidateInfo?.recommendation}
                  </div>
                  <div className="text-sm text-text-secondary font-mono">
                    Recommendation
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* View Tabs */}
          <div className="flex space-x-1 mb-8 bg-surface/30 rounded-lg p-1">
            {viewTabs?.map((tab) => (
              <Button
                key={tab?.id}
                variant={activeView === tab?.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveView(tab?.id)}
                iconName={tab?.icon}
                iconPosition="left"
                iconSize={16}
                className="flex-1"
              >
                {tab?.label}
              </Button>
            ))}
          </div>

          {/* Content Area */}
          <div className="min-h-[600px]">
            {activeView === 'overview' && renderOverviewView()}
            {activeView === 'detailed' && renderDetailedView()}
            {activeView === 'comparison' && renderComparisonView()}
            {activeView === 'playback' && renderPlaybackView()}
          </div>

          {/* Quick Actions */}
          <div className="mt-12 pt-8 border-t border-border/50">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center space-x-3">
                <Icon name="Zap" size={20} className="text-primary" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
                  <p className="text-sm text-text-secondary font-mono">
                    Common next steps for this analysis
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="outline" size="sm" iconName="Users" iconPosition="left">
                  Compare Candidates
                </Button>
                <Button variant="outline" size="sm" iconName="Calendar" iconPosition="left">
                  Schedule Follow-up
                </Button>
                <Button variant="outline" size="sm" iconName="MessageSquare" iconPosition="left">
                  Add Notes
                </Button>
                <Button variant="default" size="sm" iconName="CheckCircle" iconPosition="left">
                  Make Decision
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InterviewAnalytics;