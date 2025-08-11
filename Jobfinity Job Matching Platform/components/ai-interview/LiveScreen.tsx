import React from 'react';
import { Mic, MicOff, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { AIAvatar } from './AIAvatar';
import { Waveform } from './Waveform';
import { Question, formatTime } from './constants';

interface LiveScreenProps {
  currentQuestion: number;
  questions: Question[];
  isRecording: boolean;
  timeElapsed: number;
  onToggleRecording: () => void;
  onNextQuestion: () => void;
}

export function LiveScreen({ 
  currentQuestion, 
  questions, 
  isRecording, 
  timeElapsed, 
  onToggleRecording, 
  onNextQuestion 
}: LiveScreenProps) {
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-hero animate-gradient relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="glass border-b border-white/20 bg-white/10 backdrop-blur supports-[backdrop-filter]:bg-white/10">
          <div className="flex h-16 items-center px-6 justify-between">
            <div className="flex items-center space-x-4">
              <Badge className="bg-white/20 text-white border-0">
                Question {currentQuestion + 1} of {questions.length}
              </Badge>
              <Badge className="bg-white/20 text-white border-0">
                {questions[currentQuestion].category}
              </Badge>
            </div>
            <div className="flex items-center space-x-2 text-white">
              <Clock className="w-4 h-4" />
              <span className="font-mono">{formatTime(timeElapsed)}</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex flex-col justify-center items-center p-8">
          {/* Question */}
          <div className="text-center mb-12 max-w-3xl fade-in">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-relaxed">
              {questions[currentQuestion].text}
            </h2>
          </div>

          {/* AI Avatar or Waveform */}
          <div className="mb-12 fade-in-delay-1">
            {isRecording ? (
              <div className="flex flex-col items-center space-y-6">
                <Waveform isRecording={isRecording} />
                <p className="text-white/80">Listening...</p>
              </div>
            ) : (
              <AIAvatar size="large" animated={true} />
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-6 mb-8 fade-in-delay-2">
            <Button
              onClick={onToggleRecording}
              size="lg"
              className={`w-16 h-16 rounded-full transition-all duration-300 ${
                isRecording 
                  ? 'bg-red-500 hover:bg-red-600 mic-recording' 
                  : 'bg-white/20 hover:bg-white/30 text-white border-2 border-white/30'
              }`}
            >
              {isRecording ? (
                <MicOff className="w-6 h-6" />
              ) : (
                <Mic className="w-6 h-6" />
              )}
            </Button>
            
            <Button
              onClick={onNextQuestion}
              disabled={!isRecording}
              className="bg-white text-gray-900 hover:bg-white/90 px-8 py-3 rounded-full disabled:opacity-50"
            >
              {currentQuestion === questions.length - 1 ? 'Finish Interview' : 'Next Question'}
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="p-6">
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm text-white/80 mb-2">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2 bg-white/20" />
          </div>
        </div>
      </div>
    </div>
  );
}