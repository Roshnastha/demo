'use client';

import React from 'react';
import clsx from 'clsx';

interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
}

export const Separator: React.FC<SeparatorProps> = ({ orientation = 'horizontal', className, ...props }) => {
  return (
    <hr
      className={clsx(
        orientation === 'horizontal' ? 'border-t border-gray-200 my-4' : 'border-l border-gray-200 mx-4 h-full',
        className
      )}
      {...props}
    />
  );
};
