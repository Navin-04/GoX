import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const EmotionAnalysisChart = ({ className = '' }) => {
  const emotionData = [
    { time: '00:00', confidence: 85, engagement: 78, stress: 25, happiness: 72, focus: 88 },
    { time: '02:30', confidence: 82, engagement: 85, stress: 30, happiness: 68, focus: 85 },
    { time: '05:00', confidence: 78, engagement: 82, stress: 45, happiness: 65, focus: 80 },
    { time: '07:30', confidence: 88, engagement: 90, stress: 20, happiness: 85, focus: 92 },
    { time: '10:00', confidence: 75, engagement: 75, stress: 55, happiness: 60, focus: 75 },
    { time: '12:30', confidence: 90, engagement: 88, stress: 15, happiness: 88, focus: 95 },
    { time: '15:00', confidence: 85, engagement: 85, stress: 25, happiness: 80, focus: 88 },
    { time: '17:30', confidence: 80, engagement: 78, stress: 35, happiness: 75, focus: 82 },
    { time: '20:00', confidence: 92, engagement: 95, stress: 10, happiness: 90, focus: 98 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card/95 backdrop-blur-md border border-primary/20 rounded-lg p-4 shadow-glow-sm">
          <p className="text-primary font-mono text-sm mb-2">{`Time: ${label}`}</p>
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

  return (
    <div className={`bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <Icon name="Activity" size={20} className="text-background" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Emotion Analysis Timeline</h3>
            <p className="text-sm text-text-secondary font-mono">Real-time emotional state tracking</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <span className="text-xs text-text-secondary font-mono">Confidence</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-secondary"></div>
            <span className="text-xs text-text-secondary font-mono">Engagement</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-accent"></div>
            <span className="text-xs text-text-secondary font-mono">Stress</span>
          </div>
        </div>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={emotionData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="time" 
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
            <Line 
              type="monotone" 
              dataKey="confidence" 
              stroke="var(--color-primary)" 
              strokeWidth={3}
              dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="engagement" 
              stroke="var(--color-secondary)" 
              strokeWidth={3}
              dot={{ fill: 'var(--color-secondary)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'var(--color-secondary)', strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="stress" 
              stroke="var(--color-accent)" 
              strokeWidth={3}
              dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: 'var(--color-accent)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
        {[
          { label: 'Current Emotion', value: 'Confident', color: 'text-primary', trend: '😊', icon: 'Heart' },
          { label: 'Overall Engagement', value: '88%', color: 'text-secondary', trend: '+5%', icon: 'Zap' },
          { label: 'Confidence Level', value: '82%', color: 'text-primary', trend: '+12%', icon: 'Target' },
          { label: 'Eye Contact', value: '95%', color: 'text-success', trend: '+3%', icon: 'Eye' },
          { label: 'Response Time', value: '2.3s', color: 'text-warning', trend: '+7%', icon: 'Clock' }
        ]?.map((metric, index) => (
          <div key={index} className="bg-surface/30 rounded-lg p-4 border border-border/50 text-center">
            <div className="flex items-center justify-center mb-2">
              <Icon name={metric?.icon} size={16} className={`${metric?.color} mr-2`} />
              <div className="text-xs text-text-secondary font-mono">{metric?.label}</div>
            </div>
            <div className={`text-xl font-bold ${metric?.color} mb-1`}>{metric?.value}</div>
            <div className="text-xs text-text-secondary font-mono">{metric?.trend}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmotionAnalysisChart;