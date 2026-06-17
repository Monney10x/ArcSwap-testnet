'use client';

import React from 'react';

export const ThreeDBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/background.png)',
          backgroundAttachment: 'fixed',
        }}
      />
      {/* Optional overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
    </div>
  );
};
