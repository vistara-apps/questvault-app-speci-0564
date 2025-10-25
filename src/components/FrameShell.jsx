import React from 'react';

const FrameShell = ({ children, variant = 'default' }) => {
  const baseClasses = "rounded-lg backdrop-blur-12";
  
  const variants = {
    default: "frame-shell border",
    minimal: "bg-transparent"
  };

  return (
    <div className={`${baseClasses} ${variants[variant]} w-full max-w-4xl mx-auto h-[600px] sm:h-[700px] overflow-hidden`}>
      {children}
    </div>
  );
};

export default FrameShell;