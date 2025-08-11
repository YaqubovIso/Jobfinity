import React from 'react';
import { ArrowLeft, MapPin, Clock, DollarSign, Users, Building, ExternalLink, Bookmark, Share2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { useNavigate, useParams } from 'react-router-dom';

export function JobDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const job = {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120k - $160k",
    posted: "2 days ago",
    applicants: 47,
    match: 95,
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=64&h=64&fit=crop&crop=center",
    description: `We're looking for a passionate Senior Frontend Developer to join our growing team. You'll be responsible for creating amazing user experiences and working closely with our design and backend teams.

This is a fantastic opportunity to work on cutting-edge projects with the latest technologies and make a real impact on millions of users worldwide.`,
    responsibilities: [
      "Develop and maintain high-quality frontend applications using React and TypeScript",
      "Collaborate with UX/UI designers to implement pixel-perfect designs",
      "Optimize applications for maximum speed and scalability",
      "Write clean, maintainable, and well-tested code",
      "Mentor junior developers and contribute to technical decisions",
      "Stay up-to-date with the latest frontend technologies and best practices"
    ],
    requirements: [
      "5+ years of experience in frontend development",
      "Expert knowledge of React, TypeScript, and modern JavaScript",
      "Experience with state management libraries (Redux, Zustand, etc.)",
      "Proficiency in CSS, SASS/SCSS, and CSS-in-JS solutions",
      "Experience with testing frameworks (Jest, React Testing Library)",
      "Familiarity with build tools and CI/CD pipelines",
      "Strong communication skills and team collaboration experience",
      "Bachelor's degree in Computer Science or equivalent experience"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Comprehensive health, dental, and vision insurance",
      "401(k) with company matching",
      "Flexible work arrangements and remote work options",
      "Professional development budget ($2,000/year)",
      "Unlimited PTO policy",
      "Modern office with free meals and snacks",
      "Team building events and company retreats"
    ],
    skills: ["React", "TypeScript", "Node.js", "Redux", "CSS", "Testing"],
    companyInfo: {
      size: "500-1000 employees",
      industry: "Technology",
      founded: "2015",
      website: "techcorp.com",
      about: "TechCorp is a leading technology company focused on creating innovative solutions that transform how people work and collaborate. We're backed by top-tier investors and serve millions of users globally."
    }
  };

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
          <h1 className="text-lg font-semibold text-foreground">Job Details</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6">
        {/* Job Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <img 
                  src={job.logo} 
                  alt={job.company} 
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <h1 className="text-2xl font-bold text-foreground mb-2">{job.title}</h1>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Building className="w-4 h-4" />
                    <span className="font-medium">{job.company}</span>
                    <Separator orientation="vertical" className="h-4" />
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <Badge variant="secondary" className="mb-2 text-lg px-3 py-1">
                  {job.match}% match
                </Badge>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Bookmark className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Salary</p>
                  <p className="font-medium">{job.salary}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <p className="font-medium">{job.type}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Applicants</p>
                  <p className="font-medium">{job.applicants}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Posted</p>
                  <p className="font-medium">{job.posted}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {job.skills.map(skill => (
                <Badge key={skill} variant="outline">
                  {skill}
                </Badge>
              ))}
            </div>

            <div className="flex space-x-4">
              <Button size="lg" className="flex-1">
                Apply Now
              </Button>
              <Button variant="outline" size="lg">
                Save Job
              </Button>
              <Button variant="outline" size="lg">
                <ExternalLink className="w-4 h-4 mr-2" />
                View on Company Site
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-line">
                  {job.description}
                </p>
              </CardContent>
            </Card>

            {/* Responsibilities */}
            <Card>
              <CardHeader>
                <CardTitle>Key Responsibilities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.requirements.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card>
              <CardHeader>
                <CardTitle>Benefits & Perks</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.benefits.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle>About {job.company}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {job.companyInfo.about}
                </p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Company Size:</span>
                    <span className="font-medium">{job.companyInfo.size}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Industry:</span>
                    <span className="font-medium">{job.companyInfo.industry}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Founded:</span>
                    <span className="font-medium">{job.companyInfo.founded}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Website:</span>
                    <a href={`https://${job.companyInfo.website}`} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                      {job.companyInfo.website}
                    </a>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  View Company Page
                </Button>
              </CardContent>
            </Card>

            {/* Similar Jobs */}
            <Card>
              <CardHeader>
                <CardTitle>Similar Jobs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="border rounded-lg p-3 hover:bg-secondary/20 cursor-pointer transition-colors">
                    <h4 className="font-medium text-sm mb-1">React Developer</h4>
                    <p className="text-xs text-muted-foreground mb-2">StartupXYZ • New York, NY</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium">$90k - $120k</span>
                      <Badge variant="outline" className="text-xs">88% match</Badge>
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full">
                  View All Similar Jobs
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}