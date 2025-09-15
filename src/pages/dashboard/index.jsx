import React, { useEffect, useState } from 'react';
import NavigationBar from '../../components/ui/NavigationBar';
import BreadcrumbTrail from '../../components/ui/BreadcrumbTrail';
import MetricsCard from './components/MetricsCard';
import ActivityFeed from './components/ActivityFeed';
import QuickActions from './components/QuickActions';
import InterviewChart from './components/InterviewChart';
import UpcomingInterviews from './components/UpcomingInterviews';
import SystemAlerts from './components/SystemAlerts';
import Icon from '../../components/AppIcon';

const Dashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [userName] = useState('Alex Thompson');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const metricsData = [
    {
      title: 'Active Interviews',
      value: '24',
      change: '+8.2%',
      changeType: 'increase',
      icon: 'Video',
      color: 'primary'
    },
    {
      title: 'Candidates Analyzed',
      value: '156',
      change: '+12.5%',
      changeType: 'increase',
      icon: 'Users',
      color: 'secondary'
    },
    {
      title: 'AI Confidence Score',
      value: '94.2%',
      change: '+2.1%',
      changeType: 'increase',
      icon: 'Brain',
      color: 'success'
    },
    {
      title: 'Pending Reviews',
      value: '8',
      change: '-15.3%',
      changeType: 'decrease',
      icon: 'Clock',
      color: 'warning'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <BreadcrumbTrail className="mb-4" />
            
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Welcome back, {userName}
                </h1>
                <p className="text-text-secondary">
                  Here's what's happening with your recruitment activities today.
                </p>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <div className="text-2xl font-mono font-bold text-primary">
                    {formatTime(currentTime)}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {formatDate(currentTime)}
                  </div>
                </div>
                
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
                  <Icon name="Zap" size={24} className="text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metricsData?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                color={metric?.color}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Left Column - Activity Feed */}
            <div className="lg:col-span-2 space-y-8">
              <ActivityFeed />
              <InterviewChart />
            </div>

            {/* Right Column - Quick Actions & Upcoming */}
            <div className="space-y-8">
              <QuickActions />
              <UpcomingInterviews />
            </div>
          </div>

          {/* Bottom Section - System Alerts */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2">
              <SystemAlerts />
            </div>
            
            {/* Performance Summary */}
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">Performance Summary</h2>
                <Icon name="TrendingUp" size={20} className="text-success" />
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-surface/30">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-success/20 rounded-lg flex items-center justify-center">
                      <Icon name="Target" size={16} className="text-success" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Interview Success Rate</p>
                      <p className="text-xs text-text-secondary">This month</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-success">87.3%</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-surface/30">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Icon name="Zap" size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">AI Accuracy</p>
                      <p className="text-xs text-text-secondary">Average score</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-primary">94.2%</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-surface/30">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center">
                      <Icon name="Clock" size={16} className="text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Avg. Interview Time</p>
                      <p className="text-xs text-text-secondary">Per session</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-secondary">42 min</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;