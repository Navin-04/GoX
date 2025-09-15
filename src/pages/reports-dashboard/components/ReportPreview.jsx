import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';


const ReportPreview = ({ selectedTemplate, filters, isGenerating }) => {
  const [activeTab, setActiveTab] = useState('charts');

  // Mock data for different chart types
  const emotionTrendData = [
    { month: 'Jan', confidence: 78, stress: 22, engagement: 85 },
    { month: 'Feb', confidence: 82, stress: 18, engagement: 88 },
    { month: 'Mar', confidence: 75, stress: 25, engagement: 82 },
    { month: 'Apr', confidence: 88, stress: 15, engagement: 92 },
    { month: 'May', confidence: 85, stress: 20, engagement: 89 },
    { month: 'Jun', confidence: 90, stress: 12, engagement: 95 }
  ];

  const candidateScoreData = [
    { name: 'Technical Skills', score: 85, benchmark: 75 },
    { name: 'Communication', score: 92, benchmark: 80 },
    { name: 'Problem Solving', score: 78, benchmark: 70 },
    { name: 'Cultural Fit', score: 88, benchmark: 85 },
    { name: 'Leadership', score: 76, benchmark: 65 }
  ];

  const interviewOutcomeData = [
    { name: 'Hired', value: 35, color: '#10B981' },
    { name: 'In Progress', value: 28, color: '#00F5FF' },
    { name: 'Rejected', value: 25, color: '#EF4444' },
    { name: 'Withdrawn', value: 12, color: '#F59E0B' }
  ];

  const performanceMetrics = [
    { metric: 'Average Interview Score', value: '84.2', change: '+5.3%', trend: 'up' },
    { metric: 'Candidate Satisfaction', value: '4.7/5', change: '+0.2', trend: 'up' },
    { metric: 'Time to Hire', value: '12 days', change: '-2 days', trend: 'down' },
    { metric: 'Interview Completion Rate', value: '96.8%', change: '+1.2%', trend: 'up' }
  ];

  const aiInsights = [
    {
      type: 'positive',
      title: 'Improved Candidate Engagement',
      description: 'Candidates show 15% higher engagement scores in technical interviews compared to last quarter.',
      confidence: 92
    },
    {
      type: 'warning',
      title: 'Communication Skills Gap',
      description: 'Junior developer candidates consistently score below benchmark in communication assessments.',
      confidence: 87
    },
    {
      type: 'insight',
      title: 'Optimal Interview Duration',
      description: 'Interviews lasting 45-60 minutes show the highest correlation with successful hires.',
      confidence: 94
    }
  ];

  const tabs = [
    { id: 'charts', label: 'Charts & Graphs', icon: 'BarChart3' },
    { id: 'metrics', label: 'Key Metrics', icon: 'TrendingUp' },
    { id: 'insights', label: 'AI Insights', icon: 'Brain' },
    { id: 'data', label: 'Raw Data', icon: 'Table' }
  ];

  if (!selectedTemplate) {
    return (
      <div className="bg-card border border-border rounded-xl p-12 text-center">
        <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="FileText" size={32} className="text-text-secondary" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Select a Report Template</h3>
        <p className="text-text-secondary">Choose a template from the left to preview your report</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-border bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-1">
              {selectedTemplate?.name} Preview
            </h3>
            <p className="text-text-secondary text-sm">
              Real-time preview based on current filters • Last updated: {new Date()?.toLocaleString()}
            </p>
          </div>
          
          {isGenerating && (
            <div className="flex items-center space-x-2 text-primary">
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <span className="text-sm font-medium">Generating...</span>
            </div>
          )}
        </div>
      </div>
      {/* Tab Navigation */}
      <div className="flex border-b border-border bg-surface/50">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`
              flex items-center space-x-2 px-6 py-3 text-sm font-medium transition-all duration-200
              ${activeTab === tab?.id
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-foreground hover:bg-surface/80'
              }
            `}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'charts' && (
          <div className="space-y-8">
            {/* Emotion Trend Chart */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Emotion Analysis Trends</h4>
              <div className="h-80 bg-surface/30 rounded-lg p-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={emotionTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="month" stroke="#A1A1AA" />
                    <YAxis stroke="#A1A1AA" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1A1A1D', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px'
                      }} 
                    />
                    <Legend />
                    <Line type="monotone" dataKey="confidence" stroke="#00F5FF" strokeWidth={3} />
                    <Line type="monotone" dataKey="engagement" stroke="#10B981" strokeWidth={3} />
                    <Line type="monotone" dataKey="stress" stroke="#EF4444" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Candidate Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Candidate Performance vs Benchmark</h4>
                <div className="h-64 bg-surface/30 rounded-lg p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={candidateScoreData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="name" stroke="#A1A1AA" fontSize={12} />
                      <YAxis stroke="#A1A1AA" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1A1A1D', 
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px'
                        }} 
                      />
                      <Bar dataKey="score" fill="#00F5FF" />
                      <Bar dataKey="benchmark" fill="#7C3AED" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Interview Outcomes</h4>
                <div className="h-64 bg-surface/30 rounded-lg p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={interviewOutcomeData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                      >
                        {interviewOutcomeData?.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry?.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {performanceMetrics?.map((metric, index) => (
              <div key={index} className="bg-surface/30 rounded-lg p-6 border border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-text-secondary">{metric?.metric}</h4>
                  <div className={`flex items-center space-x-1 text-sm ${
                    metric?.trend === 'up' ? 'text-success' : 'text-warning'
                  }`}>
                    <Icon name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} size={14} />
                    <span>{metric?.change}</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-foreground">{metric?.value}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="space-y-4">
            {aiInsights?.map((insight, index) => (
              <div key={index} className="bg-surface/30 rounded-lg p-6 border border-border/50">
                <div className="flex items-start space-x-4">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    insight?.type === 'positive' ? 'bg-success/20 text-success' :
                    insight?.type === 'warning'? 'bg-warning/20 text-warning' : 'bg-primary/20 text-primary'
                  }`}>
                    <Icon name={
                      insight?.type === 'positive' ? 'TrendingUp' :
                      insight?.type === 'warning'? 'AlertTriangle' : 'Lightbulb'
                    } size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-foreground">{insight?.title}</h4>
                      <div className="flex items-center space-x-1 text-xs text-text-secondary">
                        <Icon name="Brain" size={12} />
                        <span>{insight?.confidence}% confidence</span>
                      </div>
                    </div>
                    <p className="text-text-secondary text-sm">{insight?.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'data' && (
          <div className="bg-surface/30 rounded-lg p-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 text-text-secondary font-medium">Candidate</th>
                    <th className="text-left py-2 px-3 text-text-secondary font-medium">Position</th>
                    <th className="text-left py-2 px-3 text-text-secondary font-medium">Score</th>
                    <th className="text-left py-2 px-3 text-text-secondary font-medium">Status</th>
                    <th className="text-left py-2 px-3 text-text-secondary font-medium">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Sarah Johnson', position: 'Senior Developer', score: 92, status: 'Hired', date: '2024-09-10' },
                    { name: 'Michael Chen', position: 'Product Manager', score: 88, status: 'In Progress', date: '2024-09-12' },
                    { name: 'Emily Davis', position: 'UX Designer', score: 85, status: 'Shortlisted', date: '2024-09-13' },
                    { name: 'James Wilson', position: 'Data Scientist', score: 78, status: 'Rejected', date: '2024-09-14' }
                  ]?.map((candidate, index) => (
                    <tr key={index} className="border-b border-border/30">
                      <td className="py-2 px-3 text-foreground">{candidate?.name}</td>
                      <td className="py-2 px-3 text-text-secondary">{candidate?.position}</td>
                      <td className="py-2 px-3">
                        <span className={`font-medium ${
                          candidate?.score >= 90 ? 'text-success' :
                          candidate?.score >= 80 ? 'text-primary' :
                          candidate?.score >= 70 ? 'text-warning' : 'text-error'
                        }`}>
                          {candidate?.score}
                        </span>
                      </td>
                      <td className="py-2 px-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          candidate?.status === 'Hired' ? 'bg-success/20 text-success' :
                          candidate?.status === 'In Progress' ? 'bg-primary/20 text-primary' :
                          candidate?.status === 'Shortlisted'? 'bg-warning/20 text-warning' : 'bg-error/20 text-error'
                        }`}>
                          {candidate?.status}
                        </span>
                      </td>
                      <td className="py-2 px-3 text-text-secondary">{candidate?.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportPreview;