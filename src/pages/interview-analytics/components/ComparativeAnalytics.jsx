import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ComparativeAnalytics = ({ className = '' }) => {
  const [selectedCandidates, setSelectedCandidates] = useState(['sarah-chen', 'michael-rodriguez']);
  const [comparisonView, setComparisonView] = useState('skills');

  const candidateOptions = [
    { value: 'sarah-chen', label: 'Sarah Chen - Senior Developer' },
    { value: 'michael-rodriguez', label: 'Michael Rodriguez - Full Stack Engineer' },
    { value: 'emma-wilson', label: 'Emma Wilson - Frontend Specialist' },
    { value: 'david-kim', label: 'David Kim - Backend Developer' },
    { value: 'lisa-patel', label: 'Lisa Patel - DevOps Engineer' }
  ];

  const skillsComparisonData = [
    { skill: 'Technical Skills', sarah: 92, michael: 85, emma: 88, david: 90, lisa: 87 },
    { skill: 'Communication', sarah: 88, michael: 92, emma: 85, david: 78, lisa: 82 },
    { skill: 'Problem Solving', sarah: 95, michael: 88, emma: 82, david: 92, lisa: 85 },
    { skill: 'Leadership', sarah: 82, michael: 90, emma: 75, david: 80, lisa: 88 },
    { skill: 'Cultural Fit', sarah: 90, michael: 88, emma: 92, david: 85, lisa: 90 },
    { skill: 'Experience', sarah: 88, michael: 85, emma: 80, david: 92, lisa: 95 }
  ];

  const emotionalComparisonData = [
    { emotion: 'Confidence', sarah: 85, michael: 88, emma: 82, david: 90, lisa: 87 },
    { emotion: 'Engagement', sarah: 92, michael: 85, emma: 88, david: 85, lisa: 90 },
    { emotion: 'Stress Management', sarah: 88, michael: 82, emma: 85, david: 92, lisa: 88 },
    { emotion: 'Authenticity', sarah: 90, michael: 92, emma: 88, david: 85, lisa: 90 },
    { emotion: 'Enthusiasm', sarah: 88, michael: 90, emma: 95, david: 82, lisa: 85 }
  ];

  const radarComparisonData = [
    { subject: 'Technical', sarah: 92, michael: 85 },
    { subject: 'Communication', sarah: 88, michael: 92 },
    { subject: 'Problem Solving', sarah: 95, michael: 88 },
    { subject: 'Leadership', sarah: 82, michael: 90 },
    { subject: 'Cultural Fit', sarah: 90, michael: 88 },
    { subject: 'Experience', sarah: 88, michael: 85 }
  ];

  const candidateProfiles = {
    'sarah-chen': {
      name: 'Sarah Chen',
      role: 'Senior Developer',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      overallScore: 89,
      recommendation: 'Strong Hire',
      strengths: ['Problem Solving', 'Technical Skills', 'Cultural Fit'],
      concerns: ['Leadership Experience']
    },
    'michael-rodriguez': {
      name: 'Michael Rodriguez',
      role: 'Full Stack Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      overallScore: 87,
      recommendation: 'Strong Hire',
      strengths: ['Communication', 'Leadership', 'Authenticity'],
      concerns: ['Technical Depth']
    }
  };

  const viewOptions = [
    { value: 'skills', label: 'Skills Comparison' },
    { value: 'emotional', label: 'Emotional Analysis' },
    { value: 'radar', label: 'Radar Overview' }
  ];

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

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card/95 backdrop-blur-md border border-primary/20 rounded-lg p-3 shadow-glow-sm">
          <p className="text-primary font-mono text-sm mb-1">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.dataKey}: ${entry?.value}%`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderSkillsComparison = () => (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={skillsComparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="skill" 
            stroke="#A1A1AA" 
            fontSize={12}
            fontFamily="JetBrains Mono"
          />
          <YAxis 
            stroke="#A1A1AA" 
            fontSize={12}
            fontFamily="JetBrains Mono"
            domain={[0, 100]}
          />
          <Tooltip content={<CustomTooltip />} />
          {selectedCandidates?.includes('sarah-chen') && (
            <Bar dataKey="sarah" fill="var(--color-primary)" radius={[2, 2, 0, 0]} />
          )}
          {selectedCandidates?.includes('michael-rodriguez') && (
            <Bar dataKey="michael" fill="var(--color-secondary)" radius={[2, 2, 0, 0]} />
          )}
          {selectedCandidates?.includes('emma-wilson') && (
            <Bar dataKey="emma" fill="var(--color-accent)" radius={[2, 2, 0, 0]} />
          )}
          {selectedCandidates?.includes('david-kim') && (
            <Bar dataKey="david" fill="var(--color-success)" radius={[2, 2, 0, 0]} />
          )}
          {selectedCandidates?.includes('lisa-patel') && (
            <Bar dataKey="lisa" fill="var(--color-warning)" radius={[2, 2, 0, 0]} />
          )}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

  const renderEmotionalComparison = () => (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={emotionalComparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis 
            dataKey="emotion" 
            stroke="#A1A1AA" 
            fontSize={12}
            fontFamily="JetBrains Mono"
          />
          <YAxis 
            stroke="#A1A1AA" 
            fontSize={12}
            fontFamily="JetBrains Mono"
            domain={[0, 100]}
          />
          <Tooltip content={<CustomTooltip />} />
          {selectedCandidates?.includes('sarah-chen') && (
            <Bar dataKey="sarah" fill="var(--color-primary)" radius={[2, 2, 0, 0]} />
          )}
          {selectedCandidates?.includes('michael-rodriguez') && (
            <Bar dataKey="michael" fill="var(--color-secondary)" radius={[2, 2, 0, 0]} />
          )}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

  const renderRadarComparison = () => (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={radarComparisonData}>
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
          {selectedCandidates?.includes('sarah-chen') && (
            <Radar 
              name="Sarah Chen" 
              dataKey="sarah" 
              stroke="var(--color-primary)" 
              fill="var(--color-primary)" 
              fillOpacity={0.2}
              strokeWidth={2}
            />
          )}
          {selectedCandidates?.includes('michael-rodriguez') && (
            <Radar 
              name="Michael Rodriguez" 
              dataKey="michael" 
              stroke="var(--color-secondary)" 
              fill="var(--color-secondary)" 
              fillOpacity={0.2}
              strokeWidth={2}
            />
          )}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div className={`bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-warning to-success rounded-lg flex items-center justify-center">
            <Icon name="GitCompare" size={20} className="text-background" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Comparative Analytics</h3>
            <p className="text-sm text-text-secondary font-mono">Side-by-side candidate evaluation</p>
          </div>
        </div>
        <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
          Export Comparison
        </Button>
      </div>
      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Select
          label="Select Candidates"
          options={candidateOptions}
          value={selectedCandidates}
          onChange={setSelectedCandidates}
          multiple
          searchable
          placeholder="Choose candidates to compare"
          className="w-full"
        />
        <Select
          label="Comparison View"
          options={viewOptions}
          value={comparisonView}
          onChange={setComparisonView}
          placeholder="Select view type"
          className="w-full"
        />
      </div>
      {/* Candidate Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {selectedCandidates?.map((candidateId) => {
          const candidate = candidateProfiles?.[candidateId];
          if (!candidate) return null;
          
          return (
            <div key={candidateId} className={`${getScoreBg(candidate?.overallScore)} border border-primary/20 rounded-lg p-4`}>
              <div className="flex items-center space-x-3 mb-3">
                <img
                  src={candidate?.avatar}
                  alt={candidate?.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                />
                <div className="flex-1">
                  <h4 className="text-md font-semibold text-foreground">{candidate?.name}</h4>
                  <p className="text-sm text-text-secondary font-mono">{candidate?.role}</p>
                </div>
                <div className="text-right">
                  <div className={`text-xl font-bold ${getScoreColor(candidate?.overallScore)}`}>
                    {candidate?.overallScore}%
                  </div>
                  <div className="text-xs text-text-secondary font-mono">
                    {candidate?.recommendation}
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div>
                  <span className="text-xs text-success font-mono">Strengths: </span>
                  <span className="text-xs text-foreground">{candidate?.strengths?.join(', ')}</span>
                </div>
                <div>
                  <span className="text-xs text-warning font-mono">Areas for Growth: </span>
                  <span className="text-xs text-foreground">{candidate?.concerns?.join(', ')}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Comparison Chart */}
      <div className="mb-6">
        {comparisonView === 'skills' && renderSkillsComparison()}
        {comparisonView === 'emotional' && renderEmotionalComparison()}
        {comparisonView === 'radar' && renderRadarComparison()}
      </div>
      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 pt-4 border-t border-border/50">
        {selectedCandidates?.map((candidateId, index) => {
          const candidate = candidateProfiles?.[candidateId];
          if (!candidate) return null;
          
          const colors = ['var(--color-primary)', 'var(--color-secondary)', 'var(--color-accent)', 'var(--color-success)', 'var(--color-warning)'];
          
          return (
            <div key={candidateId} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: colors?.[index] }}
              ></div>
              <span className="text-sm text-text-secondary font-mono">{candidate?.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ComparativeAnalytics;