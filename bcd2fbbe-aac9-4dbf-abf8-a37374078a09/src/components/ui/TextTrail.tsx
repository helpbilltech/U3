import React, { useEffect, useRef } from 'react';
const TextTrail = ({
  text = 'Hello World',
  fontFamily = 'sans-serif',
  fontWeight = '700',
  noiseFactor = 1,
  noiseScale = 0.0005,
  rgbPersistFactor = 0.95,
  alphaPersistFactor = 0.92,
  animateColor = false,
  startColor = '#ff6b6b',
  textColor = '#000000',
  backgroundColor = 'transparent',
  colorCycleInterval = 2000,
  supersample = 2
}) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const mousePos = useRef({
    x: 0,
    y: 0
  });
  const prevMousePos = useRef({
    x: 0,
    y: 0
  });
  const colorCycleRef = useRef(0);
  const frameCount = useRef(0);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', {
      willReadFrequently: true
    });
    const dpr = window.devicePixelRatio || 1;
    const ss = supersample * dpr;
    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      // Ensure canvas has valid dimensions
      if (rect.width === 0 || rect.height === 0) {
        return false;
      }
      canvas.width = rect.width * ss;
      canvas.height = rect.height * ss;
      ctx.scale(ss, ss);
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, rect.width, rect.height);
      // Set text properties
      ctx.font = `${fontWeight} ${rect.height * 0.5}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      return true;
    };
    const handleMouseMove = e => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      mousePos.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height
      };
    };
    const handleTouchMove = e => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        mousePos.current = {
          x: (e.touches[0].clientX - rect.left) / rect.width,
          y: (e.touches[0].clientY - rect.top) / rect.height
        };
        e.preventDefault();
      }
    };
    const getColorFromCycle = () => {
      if (!animateColor) return startColor;
      const now = Date.now();
      const progress = now % colorCycleInterval / colorCycleInterval * Math.PI * 2;
      const r = Math.floor(127 * Math.sin(progress) + 128);
      const g = Math.floor(127 * Math.sin(progress + 2 * Math.PI / 3) + 128);
      const b = Math.floor(127 * Math.sin(progress + 4 * Math.PI / 3) + 128);
      return `rgb(${r},${g},${b})`;
    };
    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      // Ensure canvas has valid dimensions before proceeding
      if (width === 0 || height === 0 || canvas.width === 0 || canvas.height === 0) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }
      // Get image data
      const imageData = ctx.getImageData(0, 0, width * ss, height * ss);
      const data = imageData.data;
      // Persist and fade existing pixels
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.floor(data[i] * rgbPersistFactor);
        data[i + 1] = Math.floor(data[i + 1] * rgbPersistFactor);
        data[i + 2] = Math.floor(data[i + 2] * rgbPersistFactor);
        data[i + 3] = Math.floor(data[i + 3] * alphaPersistFactor);
      }
      // Put the modified image data back
      ctx.putImageData(imageData, 0, 0);
      // Draw new text
      if (Math.abs(mousePos.current.x - prevMousePos.current.x) > 0.001 || Math.abs(mousePos.current.y - prevMousePos.current.y) > 0.001) {
        const x = mousePos.current.x * width;
        const y = mousePos.current.y * height;
        // Add noise to position
        const noiseX = (Math.random() - 0.5) * noiseFactor * width * noiseScale * 1000;
        const noiseY = (Math.random() - 0.5) * noiseFactor * height * noiseScale * 1000;
        ctx.fillStyle = animateColor ? getColorFromCycle() : textColor;
        ctx.fillText(text, x + noiseX, y + noiseY);
        prevMousePos.current = {
          ...mousePos.current
        };
      }
      frameCount.current++;
      animationRef.current = requestAnimationFrame(animate);
    };
    // Wait for canvas to have dimensions before starting animation
    const startAnimation = () => {
      if (updateCanvasSize()) {
        animate();
      } else {
        // Retry after a short delay if canvas doesn't have dimensions yet
        setTimeout(startAnimation, 10);
      }
    };
    window.addEventListener('resize', updateCanvasSize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('touchmove', handleTouchMove);
    startAnimation();
    return () => {
      window.removeEventListener('resize', updateCanvasSize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('touchmove', handleTouchMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [text, fontFamily, fontWeight, noiseFactor, noiseScale, rgbPersistFactor, alphaPersistFactor, animateColor, startColor, textColor, backgroundColor, colorCycleInterval, supersample]);
  return <canvas ref={canvasRef} className="w-full h-full" style={{
    backgroundColor: backgroundColor !== 'transparent' ? backgroundColor : undefined,
    touchAction: 'none'
  }} />;
};
export default TextTrail;