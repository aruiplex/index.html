import React, { useRef, useEffect, useState } from 'react';
import Cursor from './components/Cursor';


// Main App component
export default function App() {
  // A ref to access the dog container div directly
  const dogContainerRef = useRef(null);
  const [isClicked, setIsClicked] = useState(false);

  // This effect runs once when the component mounts to set up event listeners
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!dogContainerRef.current) return;

      // Get cursor position from either mouse or touch event
      const x = e.clientX || (e.touches && e.touches[0].clientX);
      const y = e.clientY || (e.touches && e.touches[0].clientY);

      // Get the center of the window
      const { innerWidth: width, innerHeight: height } = window;
      const centerX = width / 2;
      const centerY = height / 2;

      // Calculate the rotation factor based on cursor position from the center
      // The further from the center, the more it rotates.
      const rotateX = (y - centerY) / centerY * -30; // Max 15deg rotation
      const rotateY = (x - centerX) / centerX * 30; // Max 15deg rotation
      const scale = isClicked ? '1.1, 1.1, 1.1' : '1.1, 1.1, 1.1';

      // Apply a 3D transformation to the dog container
      dogContainerRef.current.style.transform = `
        perspective(1000px) 
        rotateX(${rotateX}deg) 
        rotateY(${rotateY}deg) 
        scale3d(${scale})
      `;
    };

    const handleMouseLeave = () => {
        if (!dogContainerRef.current) return;
        // Reset transformation when the cursor leaves the window
        dogContainerRef.current.style.transform = `
            perspective(1000px) 
            rotateX(0deg) 
            rotateY(0deg) 
            scale3d(1, 1, 1)
        `;
    };

    // Add event listeners for mouse and touch movements
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);


    // Cleanup function to remove event listeners when the component unmounts
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isClicked]); // Rerun effect when isClicked changes

  const handleClick = () => {
    setIsClicked(true);
  };

  return (
    <main className="w-screen min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 overflow-hidden font-sans">
      <Cursor />
      <div 
        ref={dogContainerRef} 
        className="w-full max-w-md transition-transform duration-200 ease-out"
        style={{ transformStyle: 'preserve-3d' }}
        onMouseDown={handleClick}
        onMouseUp={() => setIsClicked(false)}
      >
        {/* Vector Dog Face */}
        <div className="relative w-full" style={{ paddingBottom: '100%' /* 1:1 Aspect Ratio */ }}>
          <div 
            className="absolute inset-0 bg-white rounded-3xl shadow-2xl shadow-cyan-500/20 flex items-center justify-center overflow-hidden" 
            style={{ transformStyle: 'preserve-3d' }}
          >
            
            {/* Eyes Container */}
            <div className="absolute top-1/3 w-1/2 flex justify-between" style={{ transform: 'translateZ(40px)' }}>
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-900 rounded-full"></div>
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-900 rounded-full"></div>
            </div>
            {/* Tongue */}
            <div 
              className={`absolute w-16 h-20 md:w-20 md:h-24 bg-rose-400 rounded-b-full transition-all duration-300 ease-in-out ${isClicked ? 'translate-y-8' : '-translate-y-full'}`}
              style={{ top: 'calc(50% + 5rem)', transform: 'translateZ(60px) rotateX(-20deg)' }}>
            </div>
            
            {/* Nose */}
            <div 
              className="absolute w-24 h-20 md:w-32 md:h-28 bg-gray-800 rounded-[50%]" 
              style={{ top: 'calc(50% - 2rem)', transform: 'translateZ(80px)' }}>
            </div>

          </div>
        </div>

      </div>
      <div className="mt-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white">Aruix Personal Website</h1>
        <p className="text-lg text-gray-400 mt-2">Bye</p>
      </div>
    </main>
  );
}


