import React from 'react';
import * as SiIcons from 'react-icons/si';
import * as HiIcons from 'react-icons/hi';
import * as FaIcons from 'react-icons/fa';

export const formatDate = (dateString) => {
  if (!dateString) return 'Present';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

export const formatDuration = (startDate, endDate, currentlyWorking) => {
  const start = new Date(startDate);
  const end = currentlyWorking || !endDate ? new Date() : new Date(endDate);
  
  if (isNaN(start.getTime())) return '';

  const monthsTotal = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  const years = Math.floor(monthsTotal / 12);
  const months = monthsTotal % 12;

  let result = '';
  if (years > 0) result += `${years} yr${years > 1 ? 's' : ''} `;
  if (months > 0) result += `${months} mo${months > 1 ? 's' : ''}`;
  return result.trim() || '1 mo';
};

// Dynamic React Icon component renderer from string icon key
export const DynamicIcon = ({ iconName, className = 'w-5 h-5' }) => {
  if (!iconName) return <HiIcons.HiCode className={className} />;

  const IconComponent =
    SiIcons[iconName] ||
    HiIcons[iconName] ||
    FaIcons[iconName] ||
    HiIcons.HiCode;

  return <IconComponent className={className} />;
};
