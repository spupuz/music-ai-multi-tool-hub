import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render } from '@testing-library/react';
import AudioVisualizer from '@/components/AudioVisualizer/AudioVisualizer';

const mockCtx = {
  canvas: null as unknown as HTMLCanvasElement,
  clearRect: vi.fn(),
  fillRect: vi.fn(),
  createLinearGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
} as unknown as CanvasRenderingContext2D;

function makeAnalyser(frequencyBinCount: number) {
  const getByteFrequencyData = vi.fn((arr: Uint8Array) => {
    for (let i = 0; i < arr.length; i++) arr[i] = i;
  });
  return {
    analyser: { frequencyBinCount, getByteFrequencyData } as unknown as AnalyserNode,
    getByteFrequencyData,
  };
}

let pendingFrames: (() => void)[] = [];

function installManualRAF() {
  pendingFrames = [];
  vi.stubGlobal('requestAnimationFrame', (cb: (time: number) => void) => {
    pendingFrames.push(() => cb(0));
    return pendingFrames.length;
  });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => {
    pendingFrames[id - 1] = undefined;
  });
}

// Drain n real animation frames (each executed frame schedules the next).
function runFrames(n: number) {
  let ran = 0;
  while (ran < n) {
    const cb = pendingFrames.shift();
    if (!cb) continue;
    cb();
    ran++;
  }
}

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(mockCtx);
  installManualRAF();
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('AudioVisualizer buffer reuse', () => {
  it('reuses frequency buffers across frames instead of reallocating 60x/sec', () => {
    const left = makeAnalyser(1024);
    const right = makeAnalyser(1024);
    render(
      <AudioVisualizer analyserNodes={{ left: left.analyser, right: right.analyser }} isPlaying={true} />,
    );
    runFrames(6);

    expect(left.getByteFrequencyData).toHaveBeenCalledTimes(6);
    expect(right.getByteFrequencyData).toHaveBeenCalledTimes(6);

    const leftArrays = left.getByteFrequencyData.mock.calls.map((c) => c[0]);
    const rightArrays = right.getByteFrequencyData.mock.calls.map((c) => c[0]);
    // Same instance every frame: buffers are reused, not reallocated per frame.
    expect(new Set(leftArrays).size).toBe(1);
    expect(new Set(rightArrays).size).toBe(1);
  });

  it('reallocates buffers when an analyser bin count changes', () => {
    const leftA = makeAnalyser(1024);
    const rightA = makeAnalyser(1024);
    const { unmount } = render(
      <AudioVisualizer analyserNodes={{ left: leftA.analyser, right: rightA.analyser }} isPlaying={true} />,
    );
    runFrames(3);
    const firstLeft = leftA.getByteFrequencyData.mock.calls[0][0] as Uint8Array;

    unmount(); // drops the component's buffer cache

    const leftB = makeAnalyser(2048);
    const rightB = makeAnalyser(2048);
    render(
      <AudioVisualizer analyserNodes={{ left: leftB.analyser, right: rightB.analyser }} isPlaying={true} />,
    );
    runFrames(1);

    const secondLeft = leftB.getByteFrequencyData.mock.calls[0][0] as Uint8Array;
    expect(secondLeft).not.toBe(firstLeft);
    expect(secondLeft.length).toBe(2048);
    expect(leftB.getByteFrequencyData).toHaveBeenCalledTimes(1);
  });
});
