import React, { useState } from 'react';
import { ArrowLeft, Send, Paperclip, Search, Phone, Video, MoreVertical } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: number;
  senderId: number;
  content: string;
  timestamp: string;
  type: 'text' | 'file' | 'image';
}

interface Conversation {
  id: number;
  participant: {
    id: number;
    name: string;
    role: string;
    image: string;
    online: boolean;
  };
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

export function Messages() {
  const navigate = useNavigate();
  const [selectedConversation, setSelectedConversation] = useState<number | null>(1);
  const [newMessage, setNewMessage] = useState('');

  const conversations: Conversation[] = [
    {
      id: 1,
      participant: {
        id: 1,
        name: "Sarah Johnson",
        role: "Senior Engineering Manager at Google",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face",
        online: true
      },
      lastMessage: "Great! I'd be happy to help you prepare for your system design interview.",
      lastMessageTime: "2m ago",
      unreadCount: 2,
      messages: [
        {
          id: 1,
          senderId: 1,
          content: "Hi! I saw your profile and I'm interested in getting some mentorship on career growth at big tech companies.",
          timestamp: "10:30 AM",
          type: 'text'
        },
        {
          id: 2,
          senderId: 2,
          content: "Hello! I'd be happy to help you with career guidance. What specific areas are you looking to focus on?",
          timestamp: "10:45 AM",
          type: 'text'
        },
        {
          id: 3,
          senderId: 1,
          content: "I'm particularly interested in transitioning to a senior engineer role and preparing for system design interviews.",
          timestamp: "11:00 AM",
          type: 'text'
        },
        {
          id: 4,
          senderId: 2,
          content: "Great! I'd be happy to help you prepare for your system design interview. I have a lot of experience in this area and can share some frameworks that have worked well for my mentees.",
          timestamp: "11:15 AM",
          type: 'text'
        }
      ]
    },
    {
      id: 2,
      participant: {
        id: 2,
        name: "Michael Chen",
        role: "Recruiter at TechCorp",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face",
        online: false
      },
      lastMessage: "I have a few roles that might be a great fit for your background.",
      lastMessageTime: "1h ago",
      unreadCount: 0,
      messages: [
        {
          id: 1,
          senderId: 2,
          content: "Hi! I came across your profile and think you'd be a great fit for some roles we have open.",
          timestamp: "Yesterday 2:30 PM",
          type: 'text'
        },
        {
          id: 2,
          senderId: 1,
          content: "Hi Michael! I'm definitely interested. What kind of roles are you thinking about?",
          timestamp: "Yesterday 3:00 PM",
          type: 'text'
        },
        {
          id: 3,
          senderId: 2,
          content: "I have a few roles that might be a great fit for your background. Senior Frontend Developer, Full Stack Engineer, and a React Specialist position. Would you like to hear more about any of these?",
          timestamp: "9:00 AM",
          type: 'text'
        }
      ]
    },
    {
      id: 3,
      participant: {
        id: 3,
        name: "Emily Rodriguez",
        role: "Product Manager at Apple",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face",
        online: true
      },
      lastMessage: "Thanks for the great session! I'll implement your feedback.",
      lastMessageTime: "2h ago",
      unreadCount: 0,
      messages: [
        {
          id: 1,
          senderId: 3,
          content: "Looking forward to our mentoring session today!",
          timestamp: "8:00 AM",
          type: 'text'
        },
        {
          id: 2,
          senderId: 1,
          content: "Me too! I've prepared some questions about product management transitions.",
          timestamp: "8:30 AM",
          type: 'text'
        },
        {
          id: 3,
          senderId: 3,
          content: "Perfect! I'll share some resources and frameworks that helped me make the transition.",
          timestamp: "9:00 AM",
          type: 'text'
        },
        {
          id: 4,
          senderId: 1,
          content: "Thanks for the great session! I'll implement your feedback on stakeholder communication and get back to you with questions.",
          timestamp: "10:00 AM",
          type: 'text'
        }
      ]
    }
  ];

  const currentConversation = conversations.find(c => c.id === selectedConversation);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && currentConversation) {
      // In a real app, this would send the message to the backend
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  return (
    <div className="h-screen bg-background flex">
      {/* Sidebar */}
      <div className="w-80 border-r border-border flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-3 mb-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate('/dashboard')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-lg font-semibold text-foreground">Messages</h1>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search conversations..." className="pl-10" />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto">
          {conversations.map(conversation => (
            <div
              key={conversation.id}
              className={`p-4 border-b border-border cursor-pointer hover:bg-secondary/50 transition-colors ${
                selectedConversation === conversation.id ? 'bg-secondary/30' : ''
              }`}
              onClick={() => setSelectedConversation(conversation.id)}
            >
              <div className="flex items-start space-x-3">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={conversation.participant.image} alt={conversation.participant.name} />
                    <AvatarFallback>
                      {conversation.participant.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  {conversation.participant.online && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-foreground truncate">
                      {conversation.participant.name}
                    </h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-muted-foreground">
                        {conversation.lastMessageTime}
                      </span>
                      {conversation.unreadCount > 0 && (
                        <Badge variant="default" className="w-5 h-5 rounded-full text-xs flex items-center justify-center p-0">
                          {conversation.unreadCount}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-1 truncate">
                    {conversation.participant.role}
                  </p>
                  
                  <p className="text-sm text-muted-foreground truncate">
                    {conversation.lastMessage}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {currentConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-border bg-background">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={currentConversation.participant.image} alt={currentConversation.participant.name} />
                      <AvatarFallback>
                        {currentConversation.participant.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {currentConversation.participant.online && (
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border border-background" />
                    )}
                  </div>
                  
                  <div>
                    <h2 className="font-semibold text-foreground">
                      {currentConversation.participant.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {currentConversation.participant.online ? 'Online' : 'Offline'} • {currentConversation.participant.role}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Video className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {currentConversation.messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.senderId === 1 ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-end space-x-2 max-w-xs lg:max-w-md ${
                    message.senderId === 1 ? 'flex-row-reverse space-x-reverse' : ''
                  }`}>
                    {message.senderId !== 1 && (
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={currentConversation.participant.image} alt={currentConversation.participant.name} />
                        <AvatarFallback className="text-xs">
                          {currentConversation.participant.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    
                    <div className="space-y-1">
                      <div className={`rounded-2xl px-4 py-2 ${
                        message.senderId === 1 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-secondary text-secondary-foreground'
                      }`}>
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <p className={`text-xs text-muted-foreground ${
                        message.senderId === 1 ? 'text-right' : 'text-left'
                      }`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-border">
              <form onSubmit={handleSendMessage} className="flex items-end space-x-2">
                <div className="flex-1">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="resize-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage(e);
                      }
                    }}
                  />
                </div>
                
                <Button variant="ghost" size="sm" type="button">
                  <Paperclip className="w-4 h-4" />
                </Button>
                
                <Button type="submit" size="sm" disabled={!newMessage.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">No conversation selected</h2>
              <p className="text-muted-foreground">Choose a conversation from the sidebar to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}