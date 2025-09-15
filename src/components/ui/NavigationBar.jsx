import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const NavigationBar = ({ className = '' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: 'LayoutDashboard',
      tooltip: 'Overview and activity center'
    },
    {
      label: 'Schedule',
      path: '/interview-scheduling',
      icon: 'Calendar',
      tooltip: 'Interview planning and management'
    },
    {
      label: 'Interviews',
      path: '/virtual-interview-room',
      icon: 'Video',
      tooltip: 'Live interview sessions'
    },
    {
      label: 'Analytics',
      path: '/interview-analytics',
      icon: 'BarChart3',
      tooltip: 'Interview insights and analysis'
    },
    {
      label: 'Candidates',
      path: '/candidate-profiles',
      icon: 'Users',
      tooltip: 'Candidate management and profiles'
    },
    {
      label: 'Reports',
      path: '/reports-dashboard',
      icon: 'FileText',
      tooltip: 'Strategic reporting and insights'
    },
    
  ];

  const isActiveRoute = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[1000] bg-background/95 backdrop-blur-md border-b border-border ${className}`}>
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                <Icon name="Zap" size={20} className="text-background" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-foreground tracking-tight">
                Go-X
              </span>
              <span className="text-xs text-text-secondary font-mono -mt-1">
                Recruiter
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => {
              const isActive = isActiveRoute(item?.path);
              return (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`
                    relative flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium
                    transition-all duration-250 cyber group
                    ${isActive 
                      ? 'bg-primary/10 text-primary border border-primary/20 shadow-glow-sm' 
                      : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
                    }
                  `}
                  title={item?.tooltip}
                >
                  <Icon 
                    name={item?.icon} 
                    size={18} 
                    className={`transition-colors duration-250 ${
                      isActive ? 'text-primary' : 'group-hover:text-primary'
                    }`}
                  />
                  <span>{item?.label}</span>
                  {isActive && (
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/5 to-secondary/5 animate-pulse-slow" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* User Actions & Mobile Menu Button */}
          <div className="flex items-center space-x-3">
            {/* Notification Bell */}
            <Button
              variant="ghost"
              size="icon"
              className="relative text-text-secondary hover:text-primary"
            >
              <Icon name="Bell" size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-pulse" />
            </Button>

            {/* User Profile */}
            <Button
              variant="ghost"
              size="icon"
              className="text-text-secondary hover:text-primary"
            >
              <Icon name="User" size={20} />
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-text-secondary hover:text-primary"
              onClick={toggleMobileMenu}
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
            </Button>
          </div>
        </div>
      </nav>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[1100] md:hidden">
          <div 
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={closeMobileMenu}
          />
          <div className="absolute top-16 left-0 right-0 bg-card/95 backdrop-blur-md border-b border-border animate-slide-in">
            <div className="px-6 py-4 space-y-2">
              {navigationItems?.map((item) => {
                const isActive = isActiveRoute(item?.path);
                return (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    onClick={closeMobileMenu}
                    className={`
                      flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium
                      transition-all duration-250 cyber
                      ${isActive 
                        ? 'bg-primary/10 text-primary border border-primary/20 shadow-glow-sm' 
                        : 'text-text-secondary hover:text-foreground hover:bg-surface/50'
                      }
                    `}
                  >
                    <Icon 
                      name={item?.icon} 
                      size={20} 
                      className={isActive ? 'text-primary' : ''} 
                    />
                    <div className="flex flex-col">
                      <span>{item?.label}</span>
                      <span className="text-xs text-text-secondary font-mono">
                        {item?.tooltip}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NavigationBar;