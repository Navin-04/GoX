import React, { useState, useEffect } from 'react';
import NavigationBar from '../../components/ui/NavigationBar';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ReportTemplateCard from './components/ReportTemplateCard';
import FilterPanel from './components/FilterPanel';
import ReportPreview from './components/ReportPreview';
import ExportPanel from './components/ExportPanel';
import ReportHistory from './components/ReportHistory';

const ReportsDashboard = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [activeTab, setActiveTab] = useState('templates');
  const [isGenerating, setIsGenerating] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: 'last-30-days',
    candidatePool: 'all',
    interviewType: 'all',
    department: 'all',
    position: '',
    metrics: [],
    interviewer: '',
    scoreRange: 'all',
    startDate: '',
    endDate: ''
  });

  // Mock report templates
  const reportTemplates = [
    {
      id: 'hiring-pipeline',
      type: 'hiring-pipeline',
      name: 'Hiring Pipeline Analysis',
      description: 'Comprehensive overview of your recruitment funnel with candidate flow analysis, conversion rates, and bottleneck identification.',
      features: [
        'Candidate flow visualization',
        'Stage conversion rates',
        'Time-to-hire metrics',
        'Bottleneck identification',
        'Department-wise breakdown'
      ],
      estimatedTime: '5-8 minutes',
      usageCount: 1247,
      isPopular: true
    },
    {
      id: 'interview-performance',
      type: 'interview-performance',
      name: 'Interview Performance Summary',
      description: 'Detailed analysis of interview effectiveness, interviewer performance, and candidate evaluation consistency.',
      features: [
        'Interviewer performance metrics',
        'Question effectiveness analysis',
        'Bias detection insights',
        'Scoring consistency review',
        'Interview duration optimization'
      ],
      estimatedTime: '3-5 minutes',
      usageCount: 892,
      isPopular: false
    },
    {
      id: 'ai-insights',
      type: 'ai-insights',
      name: 'AI Insights Compilation',
      description: 'AI-powered analysis of candidate emotions, conversation quality, and predictive hiring recommendations.',
      features: [
        'Emotion analysis trends',
        'Conversation quality metrics',
        'Predictive hiring scores',
        'Behavioral pattern recognition',
        'Success correlation analysis'
      ],
      estimatedTime: '7-10 minutes',
      usageCount: 634,
      isPopular: true
    },
    {
      id: 'custom-builder',
      type: 'custom-builder',
      name: 'Custom Report Builder',
      description: 'Build personalized reports with drag-and-drop components, custom metrics, and tailored visualizations.',
      features: [
        'Drag-and-drop interface',
        'Custom metric selection',
        'Flexible layout options',
        'Advanced filtering',
        'White-label branding'
      ],
      estimatedTime: '10-15 minutes',
      usageCount: 456,
      isPopular: false
    }
  ];

  const tabs = [
    { id: 'templates', label: 'Report Templates', icon: 'FileText', count: reportTemplates?.length },
    { id: 'preview', label: 'Preview & Generate', icon: 'Eye', disabled: !selectedTemplate },
    { id: 'export', label: 'Export Options', icon: 'Download', disabled: !selectedTemplate },
    { id: 'history', label: 'Report History', icon: 'History', count: 12 }
  ];

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    if (activeTab === 'templates') {
      setActiveTab('preview');
    }
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleApplyFilters = () => {
    setIsGenerating(true);
    // Simulate filter application
    setTimeout(() => {
      setIsGenerating(false);
    }, 1500);
  };

  const handleClearFilters = () => {
    setFilters({
      dateRange: 'last-30-days',
      candidatePool: 'all',
      interviewType: 'all',
      department: 'all',
      position: '',
      metrics: [],
      interviewer: '',
      scoreRange: 'all',
      startDate: '',
      endDate: ''
    });
  };

  const handleExport = (exportSettings) => {
    console.log('Exporting report with settings:', exportSettings);
    // Handle export logic here
  };

  const handleRegenerate = (report) => {
    console.log('Regenerating report:', report);
    // Handle report regeneration
  };

  const handleShare = (report) => {
    console.log('Sharing report:', report);
    // Handle report sharing
  };

  // Auto-generate preview when template or filters change
  useEffect(() => {
    if (selectedTemplate && activeTab === 'preview') {
      setIsGenerating(true);
      setTimeout(() => {
        setIsGenerating(false);
      }, 2000);
    }
  }, [selectedTemplate, filters, activeTab]);

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <BreadcrumbTrail className="mb-4" />
            
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Reports Dashboard
                </h1>
                <p className="text-text-secondary">
                  Generate comprehensive analytics reports and insights for data-driven hiring decisions
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  iconName="Settings"
                  iconPosition="left"
                >
                  Settings
                </Button>
                <Button
                  variant="default"
                  iconName="Plus"
                  iconPosition="left"
                  className="shadow-glow"
                  disabled={!selectedTemplate}
                  onClick={() => setActiveTab('export')}
                >
                  Generate Report
                </Button>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 mb-8 bg-surface/30 p-1 rounded-lg border border-border">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => !tab?.disabled && setActiveTab(tab?.id)}
                disabled={tab?.disabled}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
                  ${activeTab === tab?.id
                    ? 'bg-primary text-background shadow-glow-sm'
                    : tab?.disabled
                    ? 'text-text-secondary/50 cursor-not-allowed' :'text-text-secondary hover:text-foreground hover:bg-surface/50'
                  }
                `}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
                {tab?.count && (
                  <span className={`
                    px-1.5 py-0.5 rounded-full text-xs
                    ${activeTab === tab?.id
                      ? 'bg-background/20 text-background' :'bg-primary/20 text-primary'
                    }
                  `}>
                    {tab?.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {activeTab === 'templates' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Templates Grid */}
                <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-foreground">
                      Choose Report Template
                    </h2>
                    <div className="flex items-center space-x-2 text-sm text-text-secondary">
                      <Icon name="Sparkles" size={16} />
                      <span>AI-powered insights available</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {reportTemplates?.map((template) => (
                      <ReportTemplateCard
                        key={template?.id}
                        template={template}
                        onSelect={handleTemplateSelect}
                        isSelected={selectedTemplate?.id === template?.id}
                      />
                    ))}
                  </div>
                </div>

                {/* Quick Filters Sidebar */}
                <div className="space-y-6">
                  <FilterPanel
                    filters={filters}
                    onFiltersChange={handleFiltersChange}
                    onApplyFilters={handleApplyFilters}
                    onClearFilters={handleClearFilters}
                  />
                  
                  {/* Quick Stats */}
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-text-secondary">Total Interviews</span>
                        <span className="text-foreground font-semibold">1,247</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-text-secondary">Active Candidates</span>
                        <span className="text-foreground font-semibold">89</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-text-secondary">Avg. Score</span>
                        <span className="text-primary font-semibold">84.2</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-text-secondary">Success Rate</span>
                        <span className="text-success font-semibold">76.8%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'preview' && (
              <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                <div className="xl:col-span-3">
                  <ReportPreview
                    selectedTemplate={selectedTemplate}
                    filters={filters}
                    isGenerating={isGenerating}
                  />
                </div>
                <div>
                  <FilterPanel
                    filters={filters}
                    onFiltersChange={handleFiltersChange}
                    onApplyFilters={handleApplyFilters}
                    onClearFilters={handleClearFilters}
                  />
                </div>
              </div>
            )}

            {activeTab === 'export' && (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2">
                  <ReportPreview
                    selectedTemplate={selectedTemplate}
                    filters={filters}
                    isGenerating={isGenerating}
                  />
                </div>
                <div>
                  <ExportPanel
                    selectedTemplate={selectedTemplate}
                    onExport={handleExport}
                  />
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <ReportHistory
                onRegenerate={handleRegenerate}
                onShare={handleShare}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsDashboard;