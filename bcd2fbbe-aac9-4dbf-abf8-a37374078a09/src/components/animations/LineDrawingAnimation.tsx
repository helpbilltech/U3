import React, { useEffect, useRef } from 'react';
const LineDrawingAnimation = () => {
  const svgRef = useRef(null);
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    // Reset all paths to 0 length
    const paths = svg.querySelectorAll('path');
    paths.forEach(path => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
    });
    // Animate paths
    let delay = 0;
    paths.forEach((path, index) => {
      const length = path.getTotalLength();
      const duration = 1.5; // seconds
      path.style.transition = `stroke-dashoffset ${duration}s ease-in-out ${delay}s`;
      path.style.strokeDashoffset = '0';
      delay += 0.15; // Stagger the animations
    });
    // Set up loop
    const totalDuration = delay + 1.5 + 1; // total delay + longest animation + pause
    const resetAnimation = () => {
      paths.forEach(path => {
        const length = path.getTotalLength();
        path.style.transition = 'none';
        path.style.strokeDashoffset = length;
      });
      // Force reflow
      svg.getBoundingClientRect();
      // Start animation again after a short delay
      setTimeout(() => {
        let delay = 0;
        paths.forEach(path => {
          const duration = 1.5;
          path.style.transition = `stroke-dashoffset ${duration}s ease-in-out ${delay}s`;
          path.style.strokeDashoffset = '0';
          delay += 0.15;
        });
      }, 100);
    };
    const animationLoop = setInterval(() => {
      resetAnimation();
    }, totalDuration * 1000);
    return () => clearInterval(animationLoop);
  }, []);
  return <div className="line-drawing-animation w-full h-full flex items-center justify-center">
      <svg ref={svgRef} className="w-full h-full max-w-md" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer circle */}
        <path d="M400 50C598.076 50 750 201.924 750 400C750 598.076 598.076 750 400 750C201.924 750 50 598.076 50 400C50 201.924 201.924 50 400 50Z" stroke="#4A5568" strokeWidth="2" />
        {/* Hat outline */}
        <path d="M200 350C250 250 550 250 600 350C575 300 225 300 200 350Z" stroke="#4A5568" strokeWidth="2" />
        <path d="M250 350C300 320 500 320 550 350C500 370 300 370 250 350Z" stroke="#4A5568" strokeWidth="2" />
        {/* Face outline */}
        <path d="M350 420C350 400 450 400 450 420" stroke="#4A5568" strokeWidth="2" />
        <path d="M350 420C330 500 470 500 450 420" stroke="#4A5568" strokeWidth="2" />
        {/* Lips - with special color */}
        <path d="M380 460C380 470 420 470 420 460" stroke="#E53E3E" strokeWidth="3" fill="#E53E3E" />
        {/* Hair strands */}
        <path d="M330 400C300 450 280 550 330 600" stroke="#4A5568" strokeWidth="2" />
        <path d="M470 400C500 450 520 550 470 600" stroke="#4A5568" strokeWidth="2" />
        {/* Text path */}
        <path id="textPath" d="M400 120C565.685 120 700 254.315 700 420C700 585.685 565.685 720 400 720C234.315 720 100 585.685 100 420C100 254.315 234.315 120 400 120Z" stroke="none" fill="none" />
        {/* Text */}
        <text fontSize="28" fill="#4A5568">
          <textPath href="#textPath" startOffset="5%">
            U3 Natural Product
          </textPath>
        </text>
        <text fontSize="28" fill="#4A5568">
          <textPath href="#textPath" startOffset="55%">
            Natural Beauty
          </textPath>
        </text>
      </svg>
    </div>;
};
export default LineDrawingAnimation;