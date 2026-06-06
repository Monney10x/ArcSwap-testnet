'use client';

import React from 'react';

interface ComingSoonProps {
  title: string;
  description?: string;
}

export const ComingSoon: React.FC<ComingSoonProps> = ({ title, description }) => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
          <span className="text-3xl">🚀</span>
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-2">{title}</h2>
        {description && (
          <p className="text-muted-foreground mb-6 max-w-md">{description}</p>
        )}
        <div className="inline-block px-6 py-2 bg-primary/10 text-primary rounded-lg font-medium">
          Coming Soon
        </div>
      </div>
    </div>
  );
};
