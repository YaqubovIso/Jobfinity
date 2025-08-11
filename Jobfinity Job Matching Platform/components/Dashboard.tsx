import React, { useState } from 'react';
import { 
  Home, User, MessageCircle, Settings, Search, Bell, 
  Briefcase, Users, BookOpen, TrendingUp, MapPin, 
  Clock, Star, ExternalLink, Heart, Filter, Sparkles
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { useNavigate } from 'react-router-dom';

const mockJobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120k - $160k",
    posted: "2 days ago",
    match: 95,
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=64&h=64&fit=crop&crop=center",
    skills: ["React", "TypeScript", "Node.js"],
    saved: false,
    featured: true
  },
  {
    id: 2,
    title: "Full Stack Engineer",
    company: "StartupXYZ",
    location: "New York, NY",
    type: "Full-time",
    salary: "$100k - $140k",
    posted: "1 day ago",
    match: 88,
    logo: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=64&h=64&fit=crop&crop=center",
    skills: ["JavaScript", "Python", "AWS"],
    saved: true,
    featured: false
  },
  {
    id: 3,
    title: "React Developer",
    company: "Digital Agency",
    location: "Remote",
    type: "Contract",
    salary: "$80/hr",
    posted: "3 days ago",
    match: 82,
    logo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=64&h=64&fit=crop&crop=center",
    skills: ["React", "JavaScript", "CSS"],
    saved: false,
    featured: false
  }
];

const mockMentors = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Senior Engineering Manager",
    company: "Google",
    expertise: ["Leadership", "Career Growth", "Technical Strategy"],
    experience: "15+ years",
    rating: 4.9,
    reviews: 127,
    price: "$50/session",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face",
    match: 94,
    topRated: true
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Principal Software Architect",
    company: "Microsoft",
    expertise: ["System Design", "Architecture", "Mentoring"],
    experience: "12+ years",
    rating: 4.8,
    reviews: 89,
    price: "$45/session",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face",
    match: 91,
    topRated: false
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Product Manager",
    company: "Apple",
    expertise: ["Product Strategy", "User Research", "Team Management"],
    experience: "10+ years",
    rating: 4.9,
    reviews: 156,
    price: "$60/session",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face",
    match: 89,
    topRated: true
  }
];

const mockCourses = [
  {
    id: 1,
    title: "Advanced React Patterns",
    provider: "Tech Academy",
    duration: "6 weeks",
    level: "Advanced",
    rating: 4.8,
    students: 2453,
    price: "$199",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop",
    match: 92,
    trending: true
  },
  {
    id: 2,
    title: "System Design Fundamentals",
    provider: "CodePath",
    duration: "8 weeks",
    level: "Intermediate",
    rating: 4.7,
    students: 1876,
    price: "$299",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=300&h=200&fit=crop",
    match: 88,
    trending: false
  },
  {
    id: 3,
    title: "Leadership for Engineers",
    provider: "Leadership Institute",
    duration: "4 weeks",
    level: "All Levels",
    rating: 4.9,
    students: 987,
    price: "$149",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop",
    match: 85,
    trending: true
  }
];

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'mentors', label: 'Mentors', icon: Users },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'insights', label: 'Insights', icon: TrendingUp }
  ];

  const renderJobCard = (job: any) => (
    <Card key={job.id} className="card-hover border-0 shadow-lg rounded-2xl overflow-hidden bg-white relative">
      {job.featured && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary"></div>
      )}
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img 
                src={job.logo} 
                alt={job.company} 
                className="w-12 h-12 rounded-xl object-cover"
              />
              {job.featured && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-accent rounded-full flex items-center justify-center">
                  <Sparkles className="w-2 h-2 text-white" />
                </div>
              )}
            </div>
            <div>
              <h3 className="font-bold text-gray-900 hover:text-primary transition-colors cursor-pointer">
                {job.title}
              </h3>
              <p className="text-gray-600">{job.company}</p>
            </div>
          </div>
          <div className="text-right">
            <Badge className="mb-2 bg-gradient-primary text-white border-0">
              {job.match}% match
            </Badge>
            <Button variant="ghost" size="sm" className="block ml-auto">
              <Heart className={`w-4 h-4 ${job.saved ? 'fill-red-500 text-red-500' : 'text-gray-400'} hover:text-red-500 transition-colors`} />
            </Button>
          </div>
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{job.location}</span>
            <Separator orientation="vertical" className="h-4" />
            <span>{job.type}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{job.posted}</span>
            <Separator orientation="vertical" className="h-4" />
            <span className="font-semibold text-gray-900">{job.salary}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {job.skills.map((skill: string) => (
            <Badge key={skill} variant="outline" className="text-xs rounded-full">
              {skill}
            </Badge>
          ))}
        </div>

        <div className="flex space-x-2">
          <Button 
            onClick={() => navigate(`/job/${job.id}`)}
            className="flex-1 bg-gradient-primary text-white btn-gradient rounded-full"
          >
            View Details
          </Button>
          <Button variant="outline" className="flex-1 rounded-full border-gray-200 hover:border-primary">
            Quick Apply
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderMentorCard = (mentor: any) => (
    <Card key={mentor.id} className="card-hover border-0 shadow-lg rounded-2xl overflow-hidden bg-white relative">
      {mentor.topRated && (
        <div className="absolute top-4 right-4 z-10">
          <Badge className="bg-gradient-accent text-white border-0 rounded-full">
            Top Rated
          </Badge>
        </div>
      )}
      <CardContent className="p-6">
        <div className="flex items-start space-x-4 mb-4">
          <div className="relative">
            <Avatar className="w-16 h-16 border-2 border-gray-100">
              <AvatarImage src={mentor.image} alt={mentor.name} />
              <AvatarFallback>{mentor.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-gray-900">{mentor.name}</h3>
              <Badge className="bg-gradient-secondary text-white border-0">
                {mentor.match}% match
              </Badge>
            </div>
            <p className="text-sm text-gray-600 mb-1">{mentor.role}</p>
            <p className="text-sm text-gray-500">{mentor.company}</p>
            <div className="flex items-center space-x-1 mt-2">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold">{mentor.rating}</span>
              <span className="text-sm text-gray-500">({mentor.reviews} reviews)</span>
            </div>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Experience:</span>
            <span className="font-semibold">{mentor.experience}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Price:</span>
            <span className="font-semibold text-primary">{mentor.price}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {mentor.expertise.slice(0, 2).map((skill: string) => (
            <Badge key={skill} variant="outline" className="text-xs rounded-full">
              {skill}
            </Badge>
          ))}
          {mentor.expertise.length > 2 && (
            <Badge variant="outline" className="text-xs rounded-full">
              +{mentor.expertise.length - 2} more
            </Badge>
          )}
        </div>

        <div className="flex space-x-2">
          <Button 
            onClick={() => navigate(`/mentor/${mentor.id}`)}
            variant="outline" 
            className="flex-1 rounded-full border-gray-200 hover:border-primary"
          >
            View Profile
          </Button>
          <Button className="flex-1 bg-gradient-primary text-white btn-gradient rounded-full">
            Connect
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderCourseCard = (course: any) => (
    <Card key={course.id} className="card-hover border-0 shadow-lg rounded-2xl overflow-hidden bg-white relative">
      <div className="aspect-video overflow-hidden relative">
        <img 
          src={course.image} 
          alt={course.title}
          className="w-full h-full object-cover"
        />
        {course.trending && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-gradient-accent text-white border-0 rounded-full">
              🔥 Trending
            </Badge>
          </div>
        )}
        <div className="absolute top-4 right-4">
          <Badge className="bg-gradient-secondary text-white border-0">
            {course.match}% match
          </Badge>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="mb-3">
          <h3 className="font-bold text-gray-900 mb-1">{course.title}</h3>
          <p className="text-sm text-gray-600">{course.provider}</p>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Duration:</span>
            <span className="font-semibold">{course.duration}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Level:</span>
            <Badge variant="outline" className="text-xs rounded-full">{course.level}</Badge>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold">{course.rating}</span>
            <span className="text-sm text-gray-500">({course.students} students)</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">{course.price}</span>
          <Button className="bg-gradient-primary text-white btn-gradient rounded-full px-6">
            Enroll Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-hero animate-gradient rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
        <div className="relative">
          <h1 className="text-2xl font-bold mb-2">Welcome back, John! 👋</h1>
          <p className="text-white/90 mb-4">You have 3 new job matches and 2 mentor recommendations waiting for you.</p>
          <Button className="bg-white text-gray-900 hover:bg-white/90 rounded-full px-6">
            View Updates
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { icon: Briefcase, value: "12", label: "Job Matches", gradient: "bg-gradient-primary" },
          { icon: Users, value: "8", label: "Mentor Matches", gradient: "bg-gradient-secondary" },
          { icon: BookOpen, value: "15", label: "Recommended Courses", gradient: "bg-gradient-accent" },
          { icon: TrendingUp, value: "85%", label: "Profile Match Score", gradient: "bg-gradient-primary" }
        ].map((stat, index) => (
          <Card key={index} className="border-0 shadow-lg rounded-2xl overflow-hidden card-hover">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 ${stat.gradient} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Top Matches */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gradient-primary">Top Job Matches</h2>
            <Button variant="outline" size="sm" onClick={() => setActiveTab('jobs')} className="rounded-full">
              View All
            </Button>
          </div>
          <div className="space-y-6">
            {mockJobs.slice(0, 2).map(renderJobCard)}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gradient-primary">Recommended Mentors</h2>
            <Button variant="outline" size="sm" onClick={() => setActiveTab('mentors')} className="rounded-full">
              View All
            </Button>
          </div>
          <div className="space-y-6">
            {mockMentors.slice(0, 2).map(renderMentorCard)}
          </div>
        </div>
      </div>

      {/* Career Insights */}
      <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-gray-50 to-white">
          <CardTitle className="text-gradient-primary">Career Insights & Tips</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-gradient-primary p-4 rounded-r-xl">
              <h3 className="font-semibold text-gray-900 mb-1">Skill Gap Analysis</h3>
              <p className="text-sm text-gray-700">
                Based on your target roles, consider improving your TypeScript skills. 
                85% of matching jobs require this expertise.
              </p>
            </div>
            <div className="bg-gradient-to-r from-teal-50 to-cyan-50 border-l-4 border-gradient-secondary p-4 rounded-r-xl">
              <h3 className="font-semibold text-gray-900 mb-1">Market Trend</h3>
              <p className="text-sm text-gray-700">
                React Developer positions have increased by 23% in your area this month. 
                Great timing for your job search!
              </p>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-gradient-accent p-4 rounded-r-xl">
              <h3 className="font-semibold text-gray-900 mb-1">Profile Optimization</h3>
              <p className="text-sm text-gray-700">
                Adding 2-3 more skills to your profile could increase your match rate by up to 15%.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'jobs':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-gradient-primary">Job Matches</h1>
              <Button variant="outline" className="rounded-full">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {mockJobs.map(renderJobCard)}
            </div>
          </div>
        );
      case 'mentors':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-gradient-primary">Mentor Matches</h1>
              <Button variant="outline" className="rounded-full">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {mockMentors.map(renderMentorCard)}
            </div>
          </div>
        );
      case 'courses':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-gradient-primary">Recommended Courses</h1>
              <Button variant="outline" className="rounded-full">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockCourses.map(renderCourseCard)}
            </div>
          </div>
        );
      case 'insights':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gradient-primary">Career Insights</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-0 shadow-lg rounded-2xl">
                <CardHeader>
                  <CardTitle>Skill Demand Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { skill: 'React', trend: '+15%', color: 'bg-green-500' },
                      { skill: 'TypeScript', trend: '+28%', color: 'bg-green-500' },
                      { skill: 'Python', trend: '+8%', color: 'bg-blue-500' },
                      { skill: 'AWS', trend: '+22%', color: 'bg-green-500' }
                    ].map(item => (
                      <div key={item.skill} className="flex items-center justify-between">
                        <span className="font-semibold">{item.skill}</span>
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${item.color}`} />
                          <span className="text-sm font-semibold">{item.trend}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg rounded-2xl">
                <CardHeader>
                  <CardTitle>Salary Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-gradient-primary">$135k</p>
                      <p className="text-sm text-gray-600">Average for your skills</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>25th percentile</span>
                        <span>$115k</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>50th percentile</span>
                        <span>$135k</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>75th percentile</span>
                        <span>$165k</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="glass border-b border-white/20 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center space-x-2 mr-6">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient-primary">Jobfinity</span>
          </div>
          
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                placeholder="Search jobs, mentors, courses..." 
                className="pl-10 border-gray-200 rounded-full"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4 ml-6">
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate('/messages')}>
              <MessageCircle className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate('/settings')}>
              <Settings className="w-5 h-5" />
            </Button>
            <Avatar className="w-8 h-8 border-2 border-gray-200">
              <AvatarFallback className="bg-gradient-primary text-white font-semibold">JD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-screen bg-white border-r border-gray-200">
          <nav className="p-4 space-y-2">
            {sidebarItems.map(item => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "default" : "ghost"}
                className={`w-full justify-start rounded-xl ${activeTab === item.id ? 'bg-gradient-primary text-white' : 'hover:bg-gray-50'}`}
                onClick={() => setActiveTab(item.id)}
              >
                <item.icon className="w-4 h-4 mr-3" />
                {item.label}
              </Button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}