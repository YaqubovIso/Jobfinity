import React from 'react';

interface WaveformProps {
  isRecording: boolean;
}

export function Waveform({ isRecording }: WaveformProps) {
  return (
    <div className="flex items-end justify-center space-x-1 h-16">
      {[...Array(7)].map((_, i) => (
        <div
          key={i}
          className={`bg-gradient-primary waveform-bar w-2 rounded-full ${isRecording ? '' : 'h-5'}`}
        />
      ))}
    </div>
  );
}