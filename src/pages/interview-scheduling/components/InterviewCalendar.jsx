import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InterviewCalendar = ({ onDateSelect, onTimeSelect, scheduledInterviews = [] }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [viewMode, setViewMode] = useState('month'); // 'month', 'week', 'day'

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  const mockInterviews = [
    {
      id: 1,
      candidateName: 'Sarah Johnson',
      date: '2025-01-15',
      time: '10:00',
      type: 'technical',
      status: 'scheduled',
      duration: 60
    },
    {
      id: 2,
      candidateName: 'Michael Chen',
      date: '2025-01-15',
      time: '14:30',
      type: 'screening',
      status: 'confirmed',
      duration: 45
    },
    {
      id: 3,
      candidateName: 'Emily Rodriguez',
      date: '2025-01-16',
      time: '11:00',
      type: 'final',
      status: 'scheduled',
      duration: 90
    },
    {
      id: 4,
      candidateName: 'David Kim',
      date: '2025-01-17',
      time: '15:00',
      type: 'behavioral',
      status: 'pending',
      duration: 60
    }
  ];

  const allInterviews = [...mockInterviews, ...scheduledInterviews];

  const getDaysInMonth = (date) => {
    const year = date?.getFullYear();
    const month = date?.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay?.getDate();
    const startingDayOfWeek = firstDay?.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days?.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days?.push(day);
    }
    
    return days;
  };

  const getInterviewsForDate = (date) => {
    const dateString = date?.toISOString()?.split('T')?.[0];
    return allInterviews?.filter(interview => interview?.date === dateString);
  };

  const isDateDisabled = (date) => {
    const today = new Date();
    today?.setHours(0, 0, 0, 0);
    return date < today;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success/20 text-success border-success/30';
      case 'scheduled':
        return 'bg-primary/20 text-primary border-primary/30';
      case 'pending':
        return 'bg-warning/20 text-warning border-warning/30';
      case 'cancelled':
        return 'bg-destructive/20 text-destructive border-destructive/30';
      default:
        return 'bg-muted/20 text-text-secondary border-border';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'screening':
        return 'UserCheck';
      case 'technical':
        return 'Code';
      case 'behavioral':
        return 'MessageCircle';
      case 'final':
        return 'Award';
      case 'panel':
        return 'Users';
      default:
        return 'Calendar';
    }
  };

  const handleDateClick = (day) => {
    if (!day) return;
    
    const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    if (isDateDisabled(clickedDate)) return;
    
    setSelectedDate(clickedDate);
    onDateSelect(clickedDate?.toISOString()?.split('T')?.[0]);
  };

  const handleTimeClick = (time) => {
    setSelectedTime(time);
    onTimeSelect(time);
  };

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate?.setMonth(prev?.getMonth() + direction);
      return newDate;
    });
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
    onDateSelect(new Date()?.toISOString()?.split('T')?.[0]);
  };

  const days = getDaysInMonth(currentDate);

  return (
    <div className="bg-card rounded-xl border border-border p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">Interview Calendar</h2>
          <p className="text-sm text-text-secondary mt-1">
            Select date and time for scheduling
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={goToToday}
            iconName="Calendar"
            iconPosition="left"
          >
            Today
          </Button>
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Clock" size={20} className="text-secondary" />
          </div>
        </div>
      </div>
      {/* Calendar Navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigateMonth(-1)}
          >
            <Icon name="ChevronLeft" size={20} />
          </Button>
          
          <h3 className="text-lg font-semibold text-foreground min-w-[200px] text-center">
            {months?.[currentDate?.getMonth()]} {currentDate?.getFullYear()}
          </h3>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigateMonth(1)}
          >
            <Icon name="ChevronRight" size={20} />
          </Button>
        </div>

        <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
          {['month', 'week', 'day']?.map((mode) => (
            <Button
              key={mode}
              variant={viewMode === mode ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode(mode)}
              className="capitalize"
            >
              {mode}
            </Button>
          ))}
        </div>
      </div>
      {/* Calendar Grid */}
      <div className="space-y-4">
        {/* Week Days Header */}
        <div className="grid grid-cols-7 gap-2">
          {weekDays?.map(day => (
            <div key={day} className="text-center text-sm font-medium text-text-secondary py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-2">
          {days?.map((day, index) => {
            if (!day) {
              return <div key={index} className="h-20" />;
            }

            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const isDisabled = isDateDisabled(date);
            const isSelected = selectedDate && 
              selectedDate?.getDate() === day && 
              selectedDate?.getMonth() === currentDate?.getMonth() &&
              selectedDate?.getFullYear() === currentDate?.getFullYear();
            const isToday = new Date()?.toDateString() === date?.toDateString();
            const dayInterviews = getInterviewsForDate(date);

            return (
              <div
                key={day}
                onClick={() => handleDateClick(day)}
                className={`
                  h-20 p-2 rounded-lg border cursor-pointer transition-all duration-200
                  ${isDisabled 
                    ? 'bg-muted/30 border-border/50 cursor-not-allowed opacity-50' :'bg-background border-border hover:border-primary/50 hover:bg-primary/5'
                  }
                  ${isSelected ? 'border-primary bg-primary/10 shadow-glow-sm' : ''}
                  ${isToday ? 'ring-2 ring-accent/50' : ''}
                `}
              >
                <div className="flex items-center justify-between">
                  <span className={`
                    text-sm font-medium
                    ${isDisabled ? 'text-text-secondary/50' : 'text-foreground'}
                    ${isToday ? 'text-accent font-bold' : ''}
                    ${isSelected ? 'text-primary' : ''}
                  `}>
                    {day}
                  </span>
                  {dayInterviews?.length > 0 && (
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  )}
                </div>
                {/* Interview indicators */}
                <div className="mt-1 space-y-1">
                  {dayInterviews?.slice(0, 2)?.map((interview, idx) => (
                    <div
                      key={idx}
                      className={`
                        text-xs px-1 py-0.5 rounded border truncate
                        ${getStatusColor(interview?.status)}
                      `}
                      title={`${interview?.time} - ${interview?.candidateName}`}
                    >
                      {interview?.time}
                    </div>
                  ))}
                  {dayInterviews?.length > 2 && (
                    <div className="text-xs text-text-secondary">
                      +{dayInterviews?.length - 2} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Time Slots */}
      {selectedDate && (
        <div className="space-y-4 border-t border-border pt-6">
          <h4 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Clock" size={18} className="text-primary" />
            <span>Available Time Slots</span>
            <span className="text-sm text-text-secondary font-normal">
              ({selectedDate?.toLocaleDateString()})
            </span>
          </h4>
          
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {timeSlots?.map(time => {
              const isBooked = allInterviews?.some(interview => 
                interview?.date === selectedDate?.toISOString()?.split('T')?.[0] && 
                interview?.time === time
              );
              const isSelected = selectedTime === time;

              return (
                <Button
                  key={time}
                  variant={isSelected ? 'default' : isBooked ? 'outline' : 'ghost'}
                  size="sm"
                  onClick={() => !isBooked && handleTimeClick(time)}
                  disabled={isBooked}
                  className={`
                    ${isBooked ? 'opacity-50 cursor-not-allowed' : ''}
                    ${isSelected ? 'shadow-glow-sm' : ''}
                  `}
                >
                  {time}
                  {isBooked && <Icon name="Lock" size={12} className="ml-1" />}
                </Button>
              );
            })}
          </div>
        </div>
      )}
      {/* Upcoming Interviews */}
      <div className="space-y-4 border-t border-border pt-6">
        <h4 className="text-lg font-semibold text-foreground flex items-center space-x-2">
          <Icon name="Calendar" size={18} className="text-secondary" />
          <span>Upcoming Interviews</span>
        </h4>
        
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {allInterviews?.filter(interview => new Date(interview.date) >= new Date())?.sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`))?.slice(0, 5)?.map(interview => (
              <div
                key={interview?.id}
                className="flex items-center justify-between p-3 bg-background rounded-lg border border-border hover:border-primary/30 transition-colors duration-200"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={getTypeIcon(interview?.type)} size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {interview?.candidateName}
                    </p>
                    <p className="text-xs text-text-secondary">
                      {new Date(interview.date)?.toLocaleDateString()} at {interview?.time}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`
                    text-xs px-2 py-1 rounded-full border capitalize
                    ${getStatusColor(interview?.status)}
                  `}>
                    {interview?.status}
                  </span>
                  <span className="text-xs text-text-secondary">
                    {interview?.duration}min
                  </span>
                </div>
              </div>
            ))}
          
          {allInterviews?.filter(interview => new Date(interview.date) >= new Date())?.length === 0 && (
            <div className="text-center py-8 text-text-secondary">
              <Icon name="Calendar" size={48} className="mx-auto mb-3 opacity-50" />
              <p>No upcoming interviews scheduled</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InterviewCalendar;