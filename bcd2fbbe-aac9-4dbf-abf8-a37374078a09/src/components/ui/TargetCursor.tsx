import React, { useEffect, useRef } from 'react';
const TargetCursor = ({
  spinDuration = 2,
  hideDefaultCursor = true
}) => {
  const cursorRef = useRef(null);
  const targetRef = useRef(null);
  const positionRef = useRef({
    x: 0,
    y: 0
  });
  const targetPositionRef = useRef({
    x: 0,
    y: 0
  });
  useEffect(() => {
    if (hideDefaultCursor) {
      document.body.style.cursor = 'none';
    }
    const handleMouseMove = e => {
      positionRef.current = {
        x: e.clientX,
        y: e.clientY
      };
    };
    const handleMouseOver = e => {
      if (e.target.classList.contains('cursor-target')) {
        targetRef.current = e.target;
        const rect = e.target.getBoundingClientRect();
        targetPositionRef.current = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2
        };
      }
    };
    const handleMouseOut = e => {
      if (e.target.classList.contains('cursor-target')) {
        targetRef.current = null;
      }
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    const updateCursorPosition = () => {
      if (!cursorRef.current) return;
      const {
        x,
        y
      } = positionRef.current;
      if (targetRef.current) {
        const targetRect = targetRef.current.getBoundingClientRect();
        targetPositionRef.current = {
          x: targetRect.left + targetRect.width / 2,
          y: targetRect.top + targetRect.height / 2
        };
        cursorRef.current.style.transform = `translate(${targetPositionRef.current.x}px, ${targetPositionRef.current.y}px)`;
        cursorRef.current.classList.add('active');
      } else {
        cursorRef.current.style.transform = `translate(${x}px, ${y}px)`;
        cursorRef.current.classList.remove('active');
      }
    };
    const intervalId = setInterval(updateCursorPosition, 10);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      clearInterval(intervalId);
      if (hideDefaultCursor) {
        document.body.style.cursor = 'auto';
      }
    };
  }, [hideDefaultCursor, spinDuration]);
  return <div ref={cursorRef} className="fixed pointer-events-none z-50 w-6 h-6 -ml-3 -mt-3 flex items-center justify-center" style={{
    willChange: 'transform'
  }}>
      <div className="w-6 h-6 border-2 border-black rounded-full opacity-70 transition-transform duration-300"></div>
      <div className="absolute w-10 h-10 border border-black rounded-full opacity-50" style={{
      animation: `spin ${spinDuration}s linear infinite`
    }}></div>
    </div>;
};
export default TargetCursor;