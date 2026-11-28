/**
 * Utility functions for formatting dates and times consistently across DayPilot AI
 */

export const formatDate = (dateString, options = {}) => {
  if (!dateString) return 'No date';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'Invalid date';

  const defaultOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...options,
  };

  return new Intl.DateTimeFormat('en-US', defaultOptions).format(date);
};

export const formatDateTime = (dateString) => {
  if (!dateString) return 'No date';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'Invalid date';

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const formatRelativeTime = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = date.getTime() - now.getTime();
  const diffInMinutes = Math.round(diffInMs / (1000 * 60));
  const diffInHours = Math.round(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.round(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInMs < 0) {
    const absDays = Math.abs(diffInDays);
    if (absDays === 0) return 'Overdue today';
    if (absDays === 1) return 'Overdue yesterday';
    return `${absDays} days overdue`;
  }

  if (diffInMinutes < 60) return `in ${Math.max(1, diffInMinutes)}m`;
  if (diffInHours < 24) return `in ${diffInHours}h`;
  if (diffInDays === 1) return 'Tomorrow';
  return `in ${diffInDays} days`;
};

export const getGreeting = (name) => {
  const hour = new Date().getHours();
  let timeGreeting = 'Good morning';
  if (hour >= 12 && hour < 17) {
    timeGreeting = 'Good afternoon';
  } else if (hour >= 17) {
    timeGreeting = 'Good evening';
  }
  return name ? `${timeGreeting}, ${name}` : timeGreeting;
};
