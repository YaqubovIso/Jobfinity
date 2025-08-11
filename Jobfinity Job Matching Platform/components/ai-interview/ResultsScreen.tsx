import React from 'react';
import { ArrowLeft, RotateCcw, Send, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { CircularProgress } from './CircularProgress';
import { ScoreData, formatTime } from './constants';

interface ResultsScreenProps {
  timeElapsed: number;
  questionsLength: number;
  scoreData: ScoreData[];
  onRetakeInterview: () => void;
  onBack: () => void;
}

export function ResultsScreen({ 
  timeElapsed, 
  questionsLength, 
  scoreData, 
  onRetakeInterview, 
  onBack 
}: ResultsScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Header */}
      <header className="glass border-b border-white/20 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="flex h-16 items-center px-6">
          <Button variant="ghost" size="sm" onClick={onBack} className="mr-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-lg font-semibold text-gradient-primary">Interview Results</h1>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        {/* Success Header */}
        <div className="text-center mb-12 fade-in">
          <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gradient-primary mb-4">Interview Completed!</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Great job! Here's your comprehensive assessment based on your responses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Score Breakdown */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden fade-in-delay-1">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
                <CardTitle className="text-gradient-primary">Score Breakdown</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {scoreData.map((item, index) => (
                    <div key={item.category} className="text-center fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                      <CircularProgress 
                        percentage={item.score} 
                        color={item.color}
                        size={100}
                        strokeWidth={6}
                      />
                      <h4 className="font-semibold text-gray-900 mt-4 mb-1">{item.category}</h4>
                      <p className="text-sm text-gray-600">
                        {item.score >= 90 ? 'Excellent' : item.score >= 80 ? 'Good' : item.score >= 70 ? 'Fair' : 'Needs Improvement'}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">A</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Overall Grade: A-</h3>
                  </div>
                  <p className="text-gray-700">
                    <strong>Average Score:</strong> 86/100 • You demonstrated strong technical knowledge and excellent communication skills.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Feedback */}
          <div className="space-y-6 fade-in-delay-2">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
                <CardTitle className="text-gradient-primary">AI Feedback</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-green-700 mb-2">✓ Strengths</h5>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Clear and articulate communication</li>
                      <li>• Strong problem-solving approach</li>
                      <li>• Relevant technical examples</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-orange-700 mb-2">△ Areas for Improvement</h5>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Provide more specific metrics in examples</li>
                      <li>• Elaborate on leadership experiences</li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 mt-6">
                    <h5 className="font-semibold text-blue-800 mb-2">Recommended Next Steps</h5>
                    <p className="text-sm text-blue-700">
                      Consider practicing STAR method responses and preparing specific achievement metrics 
                      to strengthen your interview performance.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="space-y-3">
              <Button 
                onClick={onRetakeInterview}
                variant="outline" 
                className="w-full rounded-full border-gray-200 hover:border-primary"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reattempt Interview
              </Button>
              
              <Button 
                className="w-full bg-gradient-primary text-white btn-gradient rounded-full"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Results to Employer
              </Button>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 fade-in-delay-3">
          <Card className="border-0 shadow-lg rounded-2xl text-center p-6">
            <div className="text-3xl font-bold text-gradient-primary mb-2">{formatTime(timeElapsed)}</div>
            <p className="text-gray-600">Interview Duration</p>
          </Card>
          
          <Card className="border-0 shadow-lg rounded-2xl text-center p-6">
            <div className="text-3xl font-bold text-gradient-secondary mb-2">{questionsLength}</div>
            <p className="text-gray-600">Questions Answered</p>
          </Card>
          
          <Card className="border-0 shadow-lg rounded-2xl text-center p-6">
            <div className="text-3xl font-bold text-gradient-accent mb-2">86%</div>
            <p className="text-gray-600">Match Score</p>
          </Card>
        </div>
      </div>
    </div>
  );
}