import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const InterviewChart = () => {
  const weeklyData = [
    { day: 'Mon', interviews: 12, completed: 10, pending: 2 },
    { day: 'Tue', interviews: 15, completed: 13, pending: 2 },
    { day: 'Wed', interviews: 8, completed: 7, pending: 1 },
    { day: 'Thu', interviews: 18, completed: 16, pending: 2 },
    { day: 'Fri', interviews: 22, completed: 20, pending: 2 },
    { day: 'Sat', interviews: 5, completed: 4, pending: 1 },
    { day: 'Sun', interviews: 3, completed: 3, pending: 0 }
  ];

  const emotionData = [
    { name: 'Confident', value: 45, color: '#10B981' },
    { name: 'Neutral', value: 30, color: '#00F5FF' },
    { name: 'Nervous', value: 20, color: '#F59E0B' },
    { name: 'Stressed', value: 5, color: '#EF4444' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
          <p className="text-foreground font-medium mb-2">{`${label}`}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.dataKey}: ${entry?.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">Interview Analytics</h2>
        <div className="flex items-center space-x-2">
          <Icon name="TrendingUp" size={20} className="text-success" />
          <span className="text-sm text-success font-medium">+12% this week</span>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Interview Trends */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="BarChart3" size={18} className="text-primary" />
            <span>Weekly Trends</span>
          </h3>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="day" 
                  stroke="#A1A1AA" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#A1A1AA" 
                  fontSize={12}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="completed" 
                  fill="#00F5FF" 
                  radius={[4, 4, 0, 0]}
                  name="Completed"
                />
                <Bar 
                  dataKey="pending" 
                  fill="#7C3AED" 
                  radius={[4, 4, 0, 0]}
                  name="Pending"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Emotion Analysis */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Brain" size={18} className="text-secondary" />
            <span>Emotion Patterns</span>
          </h3>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={emotionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {emotionData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  content={({ active, payload }) => {
                    if (active && payload && payload?.length) {
                      const data = payload?.[0]?.payload;
                      return (
                        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
                          <p className="text-foreground font-medium">{data?.name}</p>
                          <p className="text-sm text-text-secondary">{data?.value}% of interviews</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-2">
            {emotionData?.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item?.color }}
                />
                <span className="text-sm text-text-secondary">{item?.name}</span>
                <span className="text-sm font-medium text-foreground ml-auto">{item?.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewChart;