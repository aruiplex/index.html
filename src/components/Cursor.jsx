// src/components/CustomCursor.js
import React, { useState, useEffect } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return (
    <div
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      // Use Tailwind CSS to style the emoji
      className="text-7xl fixed pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2"
    >
      🌭
    </div>
  );
};

export default CustomCursor;