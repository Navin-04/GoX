import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SkillsAssessmentCard = ({ skills }) => {
  const [activeTab, setActiveTab] = useState('technical');

  const getSkillLevelColor = (level) => {
    const colors = {
      'Expert': 'bg-success/20 text-success',
      'Advanced': 'bg-primary/20 text-primary',
      'Intermediate': 'bg-warning/20 text-warning',
      'Beginner': 'bg-destructive/20 text-destructive'
    };
    return colors?.[level] || 'bg-muted/20 text-text-secondary';
  };

  const getSkillProgress = (level) => {
    const progress = {
      'Expert': 100,
      'Advanced': 75,
      'Intermediate': 50,
      'Beginner': 25
    };
    return progress?.[level] || 0;
  };

  const tabs = [
    { id: 'technical', label: 'Technical Skills', icon: 'Code' },
    { id: 'soft', label: 'Soft Skills', icon: 'Users' },
    { id: 'ai-insights', label: 'AI Insights', icon: 'Brain' }
  ];

  const renderSkillItem = (skill) => (
    <div key={skill?.name} className="p-4 bg-surface/30 rounded-lg border border-border/50">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h4 className="font-medium text-foreground">{skill?.name}</h4>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSkillLevelColor(skill?.level)}`}>
            {skill?.level}
          </span>
        </div>
        {skill?.verified && (
          <div className="flex items-center gap-1 text-success">
            <Icon name="ShieldCheck" size={16} />
            <span className="text-xs">Verified</span>
          </div>
        )}
      </div>
      
      <div className="mb-3">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-text-secondary">Proficiency</span>
          <span className="text-foreground font-medium">{getSkillProgress(skill?.level)}%</span>
        </div>
        <div className="w-full bg-surface rounded-full h-2">
          <div
            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
            style={{ width: `${getSkillProgress(skill?.level)}%` }}
          />
        </div>
      </div>
      
      {skill?.description && (
        <p className="text-sm text-text-secondary">{skill?.description}</p>
      )}
      
      {skill?.lastAssessed && (
        <div className="flex items-center gap-1 mt-2 text-xs text-text-secondary">
          <Icon name="Clock" size={12} />
          <span>Last assessed: {skill?.lastAssessed}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Icon name="Target" size={20} className="text-primary" />
          Skills Assessment
        </h2>
        <Button variant="outline" size="sm" iconName="Plus">
          Add Skill
        </Button>
      </div>
      {/* Tabs */}
      <div className="flex flex-wrap gap-1 mb-6 p-1 bg-surface/30 rounded-lg">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === tab?.id
                ? 'bg-primary text-background shadow-glow-sm'
                : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            {tab?.label}
          </button>
        ))}
      </div>
      {/* Technical Skills */}
      {activeTab === 'technical' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills?.technical?.map(renderSkillItem)}
        </div>
      )}
      {/* Soft Skills */}
      {activeTab === 'soft' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills?.soft?.map(renderSkillItem)}
        </div>
      )}
      {/* AI Insights */}
      {activeTab === 'ai-insights' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="TrendingUp" size={16} className="text-success" />
                <span className="text-sm font-medium text-foreground">Communication Pattern</span>
              </div>
              <p className="text-2xl font-bold text-success mb-1">Excellent</p>
              <p className="text-xs text-text-secondary">Clear and articulate responses</p>
            </div>
            
            <div className="p-4 bg-gradient-to-br from-warning/10 to-accent/10 rounded-lg border border-warning/20">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="Zap" size={16} className="text-warning" />
                <span className="text-sm font-medium text-foreground">Stress Response</span>
              </div>
              <p className="text-2xl font-bold text-warning mb-1">Moderate</p>
              <p className="text-xs text-text-secondary">Handles pressure well</p>
            </div>
            
            <div className="p-4 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-lg border border-secondary/20">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="BarChart3" size={16} className="text-secondary" />
                <span className="text-sm font-medium text-foreground">Consistency</span>
              </div>
              <p className="text-2xl font-bold text-secondary mb-1">High</p>
              <p className="text-xs text-text-secondary">Consistent across interviews</p>
            </div>
          </div>

          <div className="p-4 bg-surface/30 rounded-lg border border-border/50">
            <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
              <Icon name="Lightbulb" size={16} className="text-warning" />
              AI Recommendations
            </h4>
            <ul className="space-y-2">
              {skills?.aiInsights?.recommendations?.map((recommendation, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-text-secondary">
                  <Icon name="ArrowRight" size={12} className="text-primary mt-1 flex-shrink-0" />
                  {recommendation}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsAssessmentCard;