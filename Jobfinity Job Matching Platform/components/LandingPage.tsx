import React, { useEffect, useState } from 'react';
import { ArrowRight, Users, BookOpen, MessageCircle, Target, CheckCircle, Star, Sparkles, Zap, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { useNavigate } from 'react-router-dom';

export function LandingPage() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: Target,
      title: "Smart Job Matching",
      description: "AI-powered algorithm matches you with perfect job opportunities based on your skills and preferences.",
      gradient: "bg-gradient-primary"
    },
    {
      icon: Users,
      title: "Expert Mentors",
      description: "Connect with industry professionals who can guide your career growth and provide valuable insights.",
      gradient: "bg-gradient-secondary"
    },
    {
      icon: BookOpen,
      title: "Skill Development",
      description: "Access curated courses and learning materials to enhance your skills and stay competitive.",
      gradient: "bg-gradient-accent"
    },
    {
      icon: MessageCircle,
      title: "Career Advice",
      description: "Get personalized recommendations and tips to accelerate your professional journey.",
      gradient: "bg-gradient-primary"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Create Profile",
      description: "Set up your professional profile with skills and experience",
      icon: Target
    },
    {
      number: "02", 
      title: "Take Assessment",
      description: "Complete skill tests to validate your expertise level",
      icon: Zap
    },
    {
      number: "03",
      title: "Get Matched",
      description: "Receive personalized job and mentor recommendations",
      icon: Sparkles
    },
    {
      number: "04",
      title: "Start Growing",
      description: "Apply to jobs, connect with mentors, and advance your career",
      icon: TrendingUp
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Software Engineer",
      company: "TechCorp",
      content: "Jobfinity helped me find my dream job in just 2 weeks! The mentor matching was incredible.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face"
    },
    {
      name: "Michael Rodriguez",
      role: "Product Manager", 
      company: "InnovateCo",
      content: "The skill assessments were spot-on and really helped me understand my strengths.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face"
    },
    {
      name: "Emily Johnson",
      role: "UX Designer",
      company: "DesignStudio",
      content: "Connected with an amazing mentor who guided me through a successful career transition.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face"
    }
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full glass z-50 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient-primary">Jobfinity</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => navigate('/auth')} className="text-gray-700 hover:text-primary">
                Sign In
              </Button>
              <Button onClick={() => navigate('/auth')} className="bg-gradient-primary text-white btn-gradient ripple rounded-full px-6">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 px-4 sm:px-6 lg:px-8 bg-gradient-hero animate-gradient overflow-hidden">
        {/* Animated Background Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <div className={`max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'fade-in' : ''}`}>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Find Your Future.{' '}
              <span className="text-gradient-secondary">
                Faster.
              </span>
            </h1>
            <p className={`text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 ${isVisible ? 'fade-in-delay-1' : ''}`}>
              Connect with the perfect job opportunities, expert mentors, and skill development resources 
              tailored specifically for your career goals.
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 ${isVisible ? 'fade-in-delay-2' : ''}`}>
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-white text-gray-900 hover:bg-white/90 btn-gradient ripple rounded-full px-8 py-4 text-lg font-semibold"
                onClick={() => navigate('/auth')}
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2 bounce-hover" />
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 rounded-full px-8 py-4 text-lg">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>

        {/* Curved Separator */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 fill-white">
            <path d="M1200 120L0 16.48V0h1200v120z" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gradient-primary mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools and connections you need to advance your career.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className={`border-0 bg-white shadow-lg card-hover rounded-2xl overflow-hidden transition-all duration-1000 ${isVisible ? 'fade-in' : ''}`} style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-8 text-center relative">
                  <div className={`w-16 h-16 ${feature.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gradient-primary mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get started in just four simple steps and unlock your career potential.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className={`text-center relative transition-all duration-1000 ${isVisible ? 'fade-in' : ''}`} style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-primary text-white rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold shadow-lg relative z-10">
                    {step.number}
                  </div>
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-secondary rounded-full opacity-20 animate-pulse"></div>
                </div>
                <div className="mb-4">
                  <step.icon className="w-8 h-8 text-primary mx-auto mb-3 bounce-hover" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-primary opacity-30 -translate-x-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gradient-primary mb-4">Success Stories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See how Jobfinity has helped thousands of professionals advance their careers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className={`border-0 bg-white shadow-lg card-hover rounded-2xl overflow-hidden border-gradient-primary transition-all duration-1000 ${isVisible ? 'fade-in' : ''}`} style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-8 relative">
                  <div className="flex mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.content}"</p>
                  <div className="flex items-center space-x-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-bold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.role} at {testimonial.company}</p>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-primary opacity-5 rounded-bl-3xl"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-hero animate-gradient relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Accelerate Your Career?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who have found their dream jobs through Jobfinity.
          </p>
          <Button 
            size="lg" 
            onClick={() => navigate('/auth')}
            className="bg-white text-gray-900 hover:bg-white/90 btn-gradient ripple rounded-full px-8 py-4 text-lg font-semibold"
          >
            Start Your Journey Today
            <ArrowRight className="w-5 h-5 ml-2 bounce-hover" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-16 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Jobfinity</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Connecting talent with opportunity through intelligent matching and mentorship.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Product</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Job Matching</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mentorship</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Skill Assessment</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Courses</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Company</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Support</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Jobfinity. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}