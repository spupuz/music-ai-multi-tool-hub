
import React, { useEffect, useRef, useCallback } from 'react';
import { PlaybackStatus } from '@/types'; // Adjusted path for types

interface AudioVisualizerProps {
  analyserNodes: { left: AnalyserNode | null; right: AnalyserNode | null; };
  isPlaying: boolean;
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ analyserNodes, isPlaying }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  // Reusable buffers to avoid per-frame allocation (GC pressure at 60fps)
  const leftDataArrayRef = useRef<Uint8Array | null>(null);
  const rightDataArrayRef = useRef<Uint8Array | null>(null);
  // Pre-computed gradient stops (no per-frame LinearGradient creation)
  const gradientStops = {
    left: [
      { offset: 0, color: '#065f46' },
      { offset: 0.7, color: '#059669' },
      { offset: 1, color: '#34d399' },
    ],
    right: [
      { offset: 0, color: '#1e3a8a' },
      { offset: 0.7, color: '#2563eb' },
      { offset: 1, color: '#60a5fa' },
    ],
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const { left: analyserLeft, right: analyserRight } = analyserNodes;
    if (!canvas || !analyserLeft || !analyserRight) {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!isPlaying) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (animationFrameRef.current) {
             cancelAnimationFrame(animationFrameRef.current);
             animationFrameRef.current = null;
        }
        return;
    }

    if (canvas.width !== canvas.offsetWidth || canvas.height !== canvas.offsetHeight) {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    
    const bufferLength = analyserLeft.frequencyBinCount;
    // Reuse buffers instead of allocating new ones each frame
    if (!leftDataArrayRef.current || leftDataArrayRef.current.length !== bufferLength) {
      leftDataArrayRef.current = new Uint8Array(bufferLength);
      rightDataArrayRef.current = new Uint8Array(bufferLength);
    }
    analyserLeft.getByteFrequencyData(leftDataArrayRef.current);
    analyserRight.getByteFrequencyData(rightDataArrayRef.current);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const numBars = 64; 
    const barWidthPercentage = 0.9;
    const barSlotWidth = canvas.width / numBars;
    const barWidth = barSlotWidth * barWidthPercentage;
    const centerY = canvas.height / 2;
    const maxBarHeight = centerY * 0.98;

    let x = barSlotWidth * (1 - barWidthPercentage) / 2;
    const leftData = leftDataArrayRef.current;
    const rightData = rightDataArrayRef.current;

    for (let i = 0; i < numBars; i++) {
      const dataIndex = Math.floor((i / numBars) * (bufferLength * 0.65));
      
      // Left channel (top half, green)
      let leftBarHeight = (leftData[dataIndex] / 255.0) * maxBarHeight;
      leftBarHeight = Math.max(2, leftBarHeight);

      const leftGradient = ctx.createLinearGradient(x, centerY, x, centerY - leftBarHeight);
      gradientStops.left.forEach(s => leftGradient.addColorStop(s.offset, s.color));
      
      ctx.fillStyle = leftGradient;
      ctx.fillRect(x, centerY - leftBarHeight, barWidth, leftBarHeight);

      // Right channel (bottom half, blue)
      let rightBarHeight = (rightData[dataIndex] / 255.0) * maxBarHeight;
      rightBarHeight = Math.max(2, rightBarHeight);

      const rightGradient = ctx.createLinearGradient(x, centerY, x, centerY + rightBarHeight);
      gradientStops.right.forEach(s => rightGradient.addColorStop(s.offset, s.color));
      
      ctx.fillStyle = rightGradient;
      ctx.fillRect(x, centerY, barWidth, rightBarHeight);
      
      x += barSlotWidth;
    }

    animationFrameRef.current = requestAnimationFrame(draw);
  }, [isPlaying, analyserNodes]);

  useEffect(() => {
    if (isPlaying && analyserNodes.left && analyserNodes.right) {
      if (!animationFrameRef.current) {
        animationFrameRef.current = requestAnimationFrame(draw);
      }
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
        const canvas = canvasRef.current;
        if (canvas) {
            const ctx = canvas.getContext('2d');
            ctx?.clearRect(0, 0, canvas.width, canvas.height);
        }
      }
    }
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [isPlaying, analyserNodes, draw]);

  return (
    <div className="mb-4 h-20 md:h-28 bg-slate-100/50 dark:bg-black/40 backdrop-blur-md rounded-3xl overflow-hidden border-2 border-gray-200 dark:border-white/10 shadow-inner">
      <canvas 
        ref={canvasRef} 
        className="w-full h-full" 
        aria-label="Stereo audio visualizer"
      ></canvas>
    </div>
  );
};

export default React.memo(AudioVisualizer);
