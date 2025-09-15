import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const BreadcrumbTrail = ({ className = '' }) => {
  const location = useLocation();
  
  const routeLabels = {
    '/dashboard': 'Dashboard',
    '/interview-scheduling': 'Interview Scheduling',
    '/virtual-interview-room': 'Virtual Interview Room',
    '/interview-analytics': 'Interview Analytics',
    '/candidate-profiles': 'Candidate Profiles',
    '/reports-dashboard': 'Reports Dashboard'
  };

  const analyticalRoutes = [
    '/interview-analytics',
    '/candidate-profiles', 
    '/reports-dashboard'
  ];

  const shouldShowBreadcrumbs = analyticalRoutes?.includes(location?.pathname);

  if (!shouldShowBreadcrumbs) {
    return null;
  }

  const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
  const breadcrumbs = [];

  // Always start with Dashboard
  breadcrumbs?.push({
    label: 'Dashboard',
    path: '/dashboard',
    isActive: false
  });

  // Add current page
  const currentPath = `/${pathSegments?.join('/')}`;
  if (currentPath !== '/dashboard') {
    breadcrumbs?.push({
      label: routeLabels?.[currentPath] || 'Unknown',
      path: currentPath,
      isActive: true
    });
  }

  return (
    <nav className={`flex items-center space-x-2 text-sm ${className}`} aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {breadcrumbs?.map((crumb, index) => (
          <li key={crumb?.path} className="flex items-center space-x-2">
            {index > 0 && (
              <Icon 
                name="ChevronRight" 
                size={14} 
                className="text-text-secondary" 
              />
            )}
            {crumb?.isActive ? (
              <span className="text-primary font-medium font-mono">
                {crumb?.label}
              </span>
            ) : (
              <Link
                to={crumb?.path}
                className="text-text-secondary hover:text-primary transition-colors duration-250 font-mono"
              >
                {crumb?.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default BreadcrumbTrail;