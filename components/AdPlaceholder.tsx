
import React from 'react';

interface AdPlaceholderProps {
  className?: string;
  type?: 'header' | 'sidebar' | 'inline';
}

export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ className = '', type = 'inline' }) => {
  const styles = {
    header: 'h-24 w-full bg-gray-100 flex items-center justify-center border-b border-gray-200 text-gray-400 text-sm uppercase tracking-widest',
    sidebar: 'h-[600px] w-full bg-gray-50 flex items-center justify-center border border-gray-200 rounded-lg text-gray-400 text-sm uppercase vertical-lr',
    inline: 'h-48 w-full bg-gray-50 flex items-center justify-center border border-dashed border-gray-300 rounded-xl text-gray-400 text-sm uppercase tracking-widest'
  };

  return (
    <div className={`${styles[type]} ${className}`}>
      Advertisement Space
    </div>
  );
};
