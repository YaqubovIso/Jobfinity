import React from 'react';
import { ArrowLeft, Star, MapPin, Calendar, DollarSign, MessageCircle, Video, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { useNavigate, useParams } from 'react-router-dom';

export function MentorDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const mentor = {
    id: 1,
    name: "Sarah Johnson",
    role: "Senior Engineering Manager",
    company: "Google",
    location: "San Francisco, CA",
    experience: "15+ years",
    rating: 4.9,
    reviews: 127,
    sessions: 450,
    responseTime: "< 2 hours",
    price: "$50/session",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    match: 94,
    about: `I'm a passionate engineering leader with over 15 years of experience building and scaling engineering teams at top tech companies. I've helped hundreds of engineers advance their careers, from junior developers to senior leadership roles.

My expertise spans technical leadership, career development, interview preparation, and team management. I believe in empowering engineers to reach their full potential through mentorship and practical guidance.`,
    expertise: [
      "Leadership & Management",
      "Career Development",
      "Technical Architecture",
      "Team Building",
      "Interview Preparation",
      "System Design",
      "React & JavaScript",
      "Engineering Culture"
    ],
    achievements: [
      "Led engineering teams of 50+ developers",
      "Scaled systems to handle 100M+ users",
      "Mentored 200+ engineers to promotion",
      "Speaker at major tech conferences",
      "Published articles on engineering leadership"
    ],
    availableTimes: [
      "Mon-Fri: 9:00 AM - 6:00 PM PST",
      "Saturday: 10:00 AM - 2:00 PM PST",
      "Sunday: Not available"
    ],
    sessionTypes: [
      {
        type: "1-on-1 Mentoring",
        duration: "60 minutes",
        price: "$50",
        description: "Deep-dive career coaching and technical guidance"
      },
      {
        type: "Resume Review",
        duration: "30 minutes", 
        price: "$25",
        description: "Detailed feedback on your resume and LinkedIn profile"
      },
      {
        type: "Mock Interview",
        duration: "45 minutes",
        price: "$40",
        description: "Practice technical and behavioral interviews"
      }
    ]
  };

  const reviews = [
    {
      id: 1,
      author: "Michael Chen",
      role: "Software Engineer",
      rating: 5,
      date: "2 weeks ago",
      comment: "Sarah provided incredible insights into career growth at big tech companies. Her advice helped me land my dream job at Microsoft!"
    },
    {
      id: 2,
      author: "Emily Rodriguez",
      role: "Engineering Manager",
      date: "1 month ago",
      rating: 5,
      comment: "Excellent mentorship on transitioning from IC to management. Sarah's practical advice and frameworks were invaluable."
    },
    {
      id: 3,
      author: "David Park",
      role: "Senior Developer",
      rating: 5,
      date: "2 months ago",
      comment: "Great session on system design. Sarah explained complex concepts clearly and gave me actionable steps to improve."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="flex h-16 items-center px-6">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/dashboard')}
            className="mr-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-lg font-semibold text-foreground">Mentor Profile</h1>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        {/* Mentor Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row items-start space-y-6 lg:space-y-0 lg:space-x-8">
              <div className="flex items-start space-x-6">
                <Avatar className="w-32 h-32">
                  <AvatarImage src={mentor.image} alt={mentor.name} />
                  <AvatarFallback className="text-2xl">
                    {mentor.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="space-y-3">
                  <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2">{mentor.name}</h1>
                    <p className="text-lg text-muted-foreground mb-1">{mentor.role}</p>
                    <p className="font-medium text-primary">{mentor.company}</p>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{mentor.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{mentor.experience} experience</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-bold text-lg">{mentor.rating}</span>
                      <span className="text-muted-foreground">({mentor.reviews} reviews)</span>
                    </div>
                    <Separator orientation="vertical" className="h-6" />
                    <div className="text-sm">
                      <span className="font-medium">{mentor.sessions}</span>
                      <span className="text-muted-foreground"> sessions completed</span>
                    </div>
                  </div>

                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    {mentor.match}% match
                  </Badge>
                </div>
              </div>

              <div className="lg:ml-auto space-y-4">
                <div className="bg-secondary/30 rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Starting from</span>
                    <span className="text-2xl font-bold text-foreground">{mentor.price}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Responds in {mentor.responseTime}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button className="flex-1">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Video className="w-4 h-4 mr-2" />
                    Book Session
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About {mentor.name.split(' ')[0]}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-line">
                  {mentor.about}
                </p>
              </CardContent>
            </Card>

            {/* Expertise */}
            <Card>
              <CardHeader>
                <CardTitle>Areas of Expertise</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {mentor.expertise.map(skill => (
                    <Badge key={skill} variant="outline" className="px-3 py-1">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle>Key Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {mentor.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Reviews ({mentor.reviews})</CardTitle>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold">{mentor.rating}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {reviews.map(review => (
                  <div key={review.id} className="border-b border-border last:border-0 pb-6 last:pb-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-medium text-foreground">{review.author}</p>
                        <p className="text-sm text-muted-foreground">{review.role}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 mb-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground">{review.date}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
                
                <Button variant="outline" className="w-full">
                  View All Reviews
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Session Types */}
            <Card>
              <CardHeader>
                <CardTitle>Session Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mentor.sessionTypes.map((session, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:bg-secondary/20 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-foreground">{session.type}</h3>
                      <span className="font-bold text-primary">{session.price}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{session.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{session.duration}</span>
                      <Button size="sm">Book Now</Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Availability */}
            <Card>
              <CardHeader>
                <CardTitle>Availability</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {mentor.availableTimes.map((time, index) => (
                  <div key={index} className="text-sm">
                    <span className="text-muted-foreground">{time}</span>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full mt-4">
                  View Full Calendar
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Sessions:</span>
                  <span className="font-medium">{mentor.sessions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Response Time:</span>
                  <span className="font-medium">{mentor.responseTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Success Rate:</span>
                  <span className="font-medium">98%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Repeat Clients:</span>
                  <span className="font-medium">85%</span>
                </div>
              </CardContent>
            </Card>

            {/* Similar Mentors */}
            <Card>
              <CardHeader>
                <CardTitle>Similar Mentors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[1, 2].map(i => (
                  <div key={i} className="flex items-center space-x-3 p-2 border rounded-lg hover:bg-secondary/20 cursor-pointer transition-colors">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium text-sm">John Doe</p>
                      <p className="text-xs text-muted-foreground">Staff Engineer at Meta</p>
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs">4.8</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">91% match</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}