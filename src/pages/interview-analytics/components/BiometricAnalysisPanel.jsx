import React, { useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BiometricAnalysisPanel = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState('facial');

  const facialExpressionData = [
    { expression: 'Neutral', value: 45, color: '#00F5FF' },
    { expression: 'Confident', value: 35, color: '#7C3AED' },
    { expression: 'Focused', value: 15, color: '#10B981' },
    { expression: 'Anxious', value: 3, color: '#FF6B35' },
    { expression: 'Surprised', value: 2, color: '#F59E0B' }
  ];

  const voiceAnalysisData = [
    { metric: 'Clarity', candidate: 88, average: 75 },
    { metric: 'Pace', candidate: 82, average: 78 },
    { metric: 'Tone Stability', candidate: 90, average: 72 },
    { metric: 'Volume Control', candidate: 85, average: 80 },
    { metric: 'Articulation', candidate: 92, average: 76 }
  ];

  const behavioralData = [
    { subject: 'Eye Contact', A: 85, fullMark: 100 },
    { subject: 'Posture', A: 78, fullMark: 100 },
    { subject: 'Gestures', A: 92, fullMark: 100 },
    { subject: 'Attention', A: 88, fullMark: 100 },
    { subject: 'Response Time', A: 82, fullMark: 100 },
    { subject: 'Consistency', A: 90, fullMark: 100 }
  ];

  const tabs = [
    { id: 'facial', label: 'Facial Analysis', icon: 'Scan' },
    { id: 'voice', label: 'Voice Patterns', icon: 'Mic' },
    { id: 'behavioral', label: 'Behavioral Metrics', icon: 'User' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card/95 backdrop-blur-md border border-primary/20 rounded-lg p-3 shadow-glow-sm">
          <p className="text-primary font-mono text-sm mb-1">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.dataKey}: ${entry?.value}${entry?.dataKey === 'value' ? '%' : ''}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderFacialAnalysis = () => (
    <div className="space-y-6">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={facialExpressionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="expression" 
              stroke="#A1A1AA" 
              fontSize={12}
              fontFamily="JetBrains Mono"
            />
            <YAxis 
              stroke="#A1A1AA" 
              fontSize={12}
              fontFamily="JetBrains Mono"
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="value" 
              fill="var(--color-primary)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface/30 rounded-lg p-4 border border-border/50">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Eye" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Eye Contact</span>
          </div>
          <div className="text-2xl font-bold text-primary mb-1">95%</div>
          <div className="text-xs text-text-secondary font-mono">Excellent</div>
        </div>
        <div className="bg-surface/30 rounded-lg p-4 border border-border/50">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="User" size={16} className="text-secondary" />
            <span className="text-sm font-medium text-foreground">Posture</span>
          </div>
          <div className="text-2xl font-bold text-secondary mb-1">88%</div>
          <div className="text-xs text-text-secondary font-mono">Good</div>
        </div>
      </div>
    </div>
  );

  const renderVoiceAnalysis = () => (
    <div className="space-y-6">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={voiceAnalysisData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="metric" 
              stroke="#A1A1AA" 
              fontSize={12}
              fontFamily="JetBrains Mono"
            />
            <YAxis 
              stroke="#A1A1AA" 
              fontSize={12}
              fontFamily="JetBrains Mono"
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="candidate" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="average" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface/30 rounded-lg p-4 border border-border/50">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Volume2" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Voice Clarity</span>
          </div>
          <div className="text-2xl font-bold text-primary mb-1">92%</div>
          <div className="text-xs text-text-secondary font-mono">Excellent</div>
        </div>
        <div className="bg-surface/30 rounded-lg p-4 border border-border/50">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={16} className="text-secondary" />
            <span className="text-sm font-medium text-foreground">Response Time</span>
          </div>
          <div className="text-2xl font-bold text-secondary mb-1">2.3s</div>
          <div className="text-xs text-text-secondary font-mono">Quick</div>
        </div>
      </div>
    </div>
  );

  const renderBehavioralAnalysis = () => (
    <div className="space-y-6">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={behavioralData}>
            <PolarGrid stroke="rgba(255,255,255,0.1)" />
            <PolarAngleAxis 
              dataKey="subject" 
              tick={{ fill: '#A1A1AA', fontSize: 12, fontFamily: 'JetBrains Mono' }}
            />
            <PolarRadiusAxis 
              angle={90} 
              domain={[0, 100]} 
              tick={{ fill: '#A1A1AA', fontSize: 10, fontFamily: 'JetBrains Mono' }}
            />
            <Radar 
              name="Score" 
              dataKey="A" 
              stroke="var(--color-primary)" 
              fill="var(--color-primary)" 
              fillOpacity={0.2}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface/30 rounded-lg p-4 border border-border/50">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Target" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Overall Behavior</span>
          </div>
          <div className="text-2xl font-bold text-primary mb-1">85.8%</div>
          <div className="text-xs text-text-secondary font-mono">Composite score</div>
        </div>
        <div className="bg-surface/30 rounded-lg p-4 border border-border/50">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span className="text-sm font-medium text-foreground">Consistency</span>
          </div>
          <div className="text-2xl font-bold text-success mb-1">High</div>
          <div className="text-xs text-text-secondary font-mono">Stable patterns</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
            <Icon name="Brain" size={20} className="text-background" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Biometric Analysis</h3>
            <p className="text-sm text-text-secondary font-mono">AI-powered behavioral insights</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-xs text-success font-mono">Live Analysis</span>
        </div>
      </div>
      <div className="flex space-x-1 mb-6 bg-surface/30 rounded-lg p-1">
        {tabs?.map((tab) => (
          <Button
            key={tab?.id}
            variant={activeTab === tab?.id ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab(tab?.id)}
            iconName={tab?.icon}
            iconPosition="left"
            iconSize={16}
            className="flex-1"
          >
            {tab?.label}
          </Button>
        ))}
      </div>
      <div className="min-h-[400px]">
        {activeTab === 'facial' && renderFacialAnalysis()}
        {activeTab === 'voice' && renderVoiceAnalysis()}
        {activeTab === 'behavioral' && renderBehavioralAnalysis()}
      </div>
    </div>
  );
};

export default BiometricAnalysisPanel;