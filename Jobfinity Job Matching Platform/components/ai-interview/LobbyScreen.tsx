import React from 'react';
import { ArrowLeft, Play, User, Lightbulb } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { AIAvatar } from './AIAvatar';

interface LobbyScreenProps {
  onStartInterview: () => void;
  onBack: () => void;
}

export function LobbyScreen({ onStartInterview, onBack }: LobbyScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <header className="glass border-b border-white/20 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="flex h-16 items-center px-6">
          <Button variant="ghost" size="sm" onClick={onBack} className="mr-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-lg font-semibold text-gradient-primary">AI Interview</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6">
        {/* Purpose Text */}
        <div className="text-center mb-12 fade-in">
          <h2 className="text-3xl font-bold text-gradient-primary mb-4">AI-Powered Interview Assessment</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            AI Interviews help employers evaluate skills, communication, and problem-solving in real-time — 
            faster and more fairly than traditional interviews.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Interview Card */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden fade-in-delay-1">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="flex justify-center mb-6">
                    <AIAvatar size="large" animated={true} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Meet Your AI Interviewer</h3>
                  <p className="text-gray-600">Ready to assess your skills and help you shine</p>
                </div>

                <div className="space-y-6">
                  {/* Candidate Setup */}
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <Avatar className="w-16 h-16 border-2 border-white shadow-md">
                        <AvatarFallback className="bg-gradient-primary text-white text-xl font-bold">
                          <User className="w-8 h-8" />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-bold text-gray-900">John Doe</h4>
                        <p className="text-gray-600">Frontend Developer</p>
                        <Badge className="bg-gradient-secondary text-white border-0 mt-1">Ready to Interview</Badge>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      <p className="mb-2"><strong>Position:</strong> Senior Frontend Developer</p>
                      <p className="mb-2"><strong>Duration:</strong> ~15 minutes</p>
                      <p><strong>Questions:</strong> 5 behavioral and technical questions</p>
                    </div>
                  </div>

                  {/* Start Button */}
                  <Button 
                    size="lg" 
                    onClick={onStartInterview}
                    className="w-full bg-gradient-primary text-white btn-gradient rounded-full py-4 text-lg font-semibold"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Start Interview
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tips Panel */}
          <div className="fade-in-delay-2">
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-yellow-50 to-orange-50">
                <CardTitle className="flex items-center space-x-2 text-gradient-accent">
                  <Lightbulb className="w-5 h-5" />
                  <span>Interview Tips</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm font-bold">1</span>
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">Speak Clearly</h5>
                      <p className="text-sm text-gray-600">Use your natural voice and pace. The AI analyzes speech patterns and clarity.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gradient-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm font-bold">2</span>
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">Structure Your Answers</h5>
                      <p className="text-sm text-gray-600">Use the STAR method: Situation, Task, Action, Result for behavioral questions.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gradient-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm font-bold">3</span>
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1">Stay Relaxed</h5>
                      <p className="text-sm text-gray-600">Take your time to think before answering. The AI values thoughtful responses.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}