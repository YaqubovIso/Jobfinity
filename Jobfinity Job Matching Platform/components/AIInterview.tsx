import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { LobbyScreen } from './ai-interview/LobbyScreen';
import { LiveScreen } from './ai-interview/LiveScreen';
import { ResultsScreen } from './ai-interview/ResultsScreen';
import { mockQuestions, scoreData, InterviewState } from './ai-interview/constants';

export function AIInterview() {
  const navigate = useNavigate();
  const [state, setState] = useState<InterviewState>('lobby');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Timer effect for live interview
  useEffect(() => {
    if (state === 'live' && timerRef.current === null) {
      timerRef.current = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [state]);

  const startInterview = () => {
    setState('live');
    setCurrentQuestion(0);
    setTimeElapsed(0);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  const nextQuestion = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setIsRecording(false);
    } else {
      finishInterview();
    }
  };

  const finishInterview = () => {
    setState('results');
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const retakeInterview = () => {
    setState('lobby');
    setCurrentQuestion(0);
    setTimeElapsed(0);
    setAnswers([]);
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  if (state === 'lobby') {
    return (
      <LobbyScreen 
        onStartInterview={startInterview}
        onBack={handleBack}
      />
    );
  }

  if (state === 'live') {
    return (
      <LiveScreen 
        currentQuestion={currentQuestion}
        questions={mockQuestions}
        isRecording={isRecording}
        timeElapsed={timeElapsed}
        onToggleRecording={toggleRecording}
        onNextQuestion={nextQuestion}
      />
    );
  }

  return (
    <ResultsScreen 
      timeElapsed={timeElapsed}
      questionsLength={mockQuestions.length}
      scoreData={scoreData}
      onRetakeInterview={retakeInterview}
      onBack={handleBack}
    />
  );
}