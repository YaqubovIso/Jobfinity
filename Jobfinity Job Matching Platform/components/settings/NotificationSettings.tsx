import React from 'react';
import { Bell } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface NotificationSettingsProps {
  notifications: {
    jobMatches: boolean;
    mentorMessages: boolean;
    courseRecommendations: boolean;
    emailDigest: boolean;
    marketingEmails: boolean;
  };
  setNotifications: React.Dispatch<React.SetStateAction<{
    jobMatches: boolean;
    mentorMessages: boolean;
    courseRecommendations: boolean;
    emailDigest: boolean;
    marketingEmails: boolean;
  }>>;
}

export function NotificationSettings({ notifications, setNotifications }: NotificationSettingsProps) {
  const updateNotification = (key: keyof typeof notifications, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Push Notifications</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="jobMatches">Job Matches</Label>
              <p className="text-sm text-muted-foreground">Get notified when new jobs match your profile</p>
            </div>
            <Switch 
              id="jobMatches"
              checked={notifications.jobMatches}
              onCheckedChange={(value) => updateNotification('jobMatches', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="mentorMessages">Mentor Messages</Label>
              <p className="text-sm text-muted-foreground">Receive notifications for new mentor messages</p>
            </div>
            <Switch 
              id="mentorMessages"
              checked={notifications.mentorMessages}
              onCheckedChange={(value) => updateNotification('mentorMessages', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="courseRecommendations">Course Recommendations</Label>
              <p className="text-sm text-muted-foreground">Get notified about new relevant courses</p>
            </div>
            <Switch 
              id="courseRecommendations"
              checked={notifications.courseRecommendations}
              onCheckedChange={(value) => updateNotification('courseRecommendations', value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Email Preferences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="emailFrequency">Email Digest Frequency</Label>
            <Select defaultValue="weekly">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="never">Never</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="emailDigest">Weekly Email Digest</Label>
              <p className="text-sm text-muted-foreground">Summary of your activity and new opportunities</p>
            </div>
            <Switch 
              id="emailDigest"
              checked={notifications.emailDigest}
              onCheckedChange={(value) => updateNotification('emailDigest', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="marketingEmails">Marketing Emails</Label>
              <p className="text-sm text-muted-foreground">Tips, features, and product updates</p>
            </div>
            <Switch 
              id="marketingEmails"
              checked={notifications.marketingEmails}
              onCheckedChange={(value) => updateNotification('marketingEmails', value)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}