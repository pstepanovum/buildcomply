import React from 'react';
import { cn } from '@/lib/utils';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ name, className, size = 20 }) => {
  return (
    <img
      src={`/icons/${name}.svg`}
      alt={`${name} icon`}
      className={cn('inline-block', className)}
      style={{ width: size, height: size }}
    />
  );
};

// Icon name mapping for easy reference
export const iconNames = {
  // Navigation & UI
  upload: 'upload',
  fileText: 'file-text',
  checkCircle: 'check-circle',
  alertCircle: 'alert-circle',
  clock: 'clock',
  download: 'download',
  eye: 'eye',
  user: 'user',
  logout: 'logout',
  settings: 'settings',
  chevronDown: 'chevron-down',
  chevronRight: 'chevron-right',
  arrowRight: 'arrow-right',
  arrowUpRight: 'arrow-up-right',
  
  // Dashboard specific
  barChart: 'bar-chart',
  
  // Theme
  sun: 'sun',
  moon: 'moon',
  
  // General
  check: 'check',
} as const;

export type IconName = keyof typeof iconNames;