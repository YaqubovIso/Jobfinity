import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle, Clock, Target, Brain } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { useNavigate } from 'react-router-dom';

interface Question {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

const mockQuestions: Question[] = [
  {
    id: 1,
    category: 'JavaScript',
    question: 'What is the difference between let, const, and var in JavaScript?',
    options: [
      'They are all the same',
      'let and const are block-scoped, var is function-scoped',
      'var is the newest version',
      'const can be reassigned'
    ],
    correctAnswer: 1,
    difficulty: 'beginner'
  },
  {
    id: 2,
    category: 'React',
    question: 'Which hook is used to manage component state in React?',
    options: [
      'useEffect',
      'useState',
      'useContext',
      'useMemo'
    ],
    correctAnswer: 1,
    difficulty: 'beginner'
  },
  {
    id: 3,
    category: 'Problem Solving',
    question: 'What is the best approach when facing a complex problem?',
    options: [
      'Try to solve it all at once',
      'Break it down into smaller, manageable parts',
      'Ask someone else to solve it',
      'Ignore it and hope it goes away'
    ],
    correctAnswer: 1,
    difficulty: 'intermediate'
  },
  {
    id: 4,
    category: 'Python',
    question: 'What is the difference between a list and a tuple in Python?',
    options: [
      'No difference',
      'Lists are mutable, tuples are immutable',
      'Tuples are faster',
      'Lists can only contain strings'
    ],
    correctAnswer: 1,
    difficulty: 'intermediate'
  },
  {
    id: 5,
    category: 'Leadership',
    question: 'What is the most important quality of an effective leader?',
    options: [
      'Being the smartest person in the room',
      'Making all decisions quickly',
      'Empowering and supporting team members',
      'Working the longest hours'
    ],
    correctAnswer: 2,
    difficulty: 'intermediate'
  }
];

export function SkillAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes
  const navigate = useNavigate();

  const progress = ((currentQuestion + 1) / mockQuestions.length) * 100;
  const correctAnswers = answers.filter((answer, index) => 
    answer === mockQuestions[index].correctAnswer
  ).length;

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswer(parseInt(value));
  };

  const handleNext = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = selectedAnswer;
      setAnswers(newAnswers);

      if (currentQuestion < mockQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResults(true);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1] ?? null);
    }
  };

  const getScoreLevel = () => {
    const percentage = (correctAnswers / mockQuestions.length) * 100;
    if (percentage >= 80) return { level: 'Expert', color: 'bg-green-500' };
    if (percentage >= 60) return { level: 'Proficient', color: 'bg-blue-500' };
    if (percentage >= 40) return { level: 'Intermediate', color: 'bg-yellow-500' };
    return { level: 'Beginner', color: 'bg-orange-500' };
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (showResults) {
    const scoreLevel = getScoreLevel();
    
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-2xl mx-auto">
          <Card className="text-center">
            <CardHeader className="pb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Assessment Complete!</CardTitle>
              <p className="text-muted-foreground">
                Great job! Here are your results.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-secondary/30 rounded-lg p-6">
                <div className="text-3xl font-bold text-foreground mb-2">
                  {correctAnswers}/{mockQuestions.length}
                </div>
                <p className="text-muted-foreground mb-4">Questions Answered Correctly</p>
                <div className="flex items-center justify-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${scoreLevel.color}`} />
                  <span className="font-medium">{scoreLevel.level} Level</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card border rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Target className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">Accuracy</span>
                  </div>
                  <div className="text-xl font-bold">
                    {Math.round((correctAnswers / mockQuestions.length) * 100)}%
                  </div>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Brain className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">Skills Tested</span>
                  </div>
                  <div className="text-xl font-bold">
                    {Array.from(new Set(mockQuestions.map(q => q.category))).length}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-medium text-foreground">Skills Assessment</h3>
                {Array.from(new Set(mockQuestions.map(q => q.category))).map(category => {
                  const categoryQuestions = mockQuestions.filter(q => q.category === category);
                  const categoryCorrect = categoryQuestions.filter((q, index) => 
                    answers[mockQuestions.indexOf(q)] === q.correctAnswer
                  ).length;
                  const percentage = (categoryCorrect / categoryQuestions.length) * 100;
                  
                  return (
                    <div key={category} className="flex items-center justify-between p-3 bg-secondary/20 rounded-lg">
                      <span className="font-medium">{category}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{percentage}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                <h3 className="font-medium text-foreground mb-2">What's Next?</h3>
                <p className="text-sm text-muted-foreground">
                  Based on your assessment results, we'll match you with relevant job opportunities, 
                  mentors, and learning resources. Your personalized dashboard is ready!
                </p>
              </div>

              <Button 
                onClick={() => navigate('/dashboard')}
                className="w-full"
              >
                View Your Matches
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const question = mockQuestions[currentQuestion];

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-foreground">Skill Assessment</h1>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>{formatTime(timeRemaining)}</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
            <span>Question {currentQuestion + 1} of {mockQuestions.length}</span>
            <Badge variant="outline">{question.category}</Badge>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant={question.difficulty === 'beginner' ? 'secondary' : 
                             question.difficulty === 'intermediate' ? 'default' : 'destructive'}>
                {question.difficulty}
              </Badge>
            </div>
            <CardTitle className="text-xl leading-relaxed">
              {question.question}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup 
              value={selectedAnswer?.toString()} 
              onValueChange={handleAnswerSelect}
              className="space-y-3"
            >
              {question.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-secondary/20 cursor-pointer">
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="flex-1 cursor-pointer text-sm leading-relaxed"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Button 
            onClick={handleNext}
            disabled={selectedAnswer === null}
          >
            {currentQuestion === mockQuestions.length - 1 ? 'Finish Assessment' : 'Next Question'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Progress Summary */}
        <div className="mt-8 text-center">
          <div className="flex justify-center space-x-2">
            {mockQuestions.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index < currentQuestion 
                    ? 'bg-primary' 
                    : index === currentQuestion 
                    ? 'bg-primary/50' 
                    : 'bg-muted'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            {answers.length} of {mockQuestions.length} questions completed
          </p>
        </div>
      </div>
    </div>
  );
}