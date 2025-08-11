import React from 'react';
import { Shield, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface PrivacySettingsProps {
  privacy: {
    profileVisible: boolean;
    showLocation: boolean;
    showExperience: boolean;
    allowMessages: boolean;
  };
  setPrivacy: React.Dispatch<React.SetStateAction<{
    profileVisible: boolean;
    showLocation: boolean;
    showExperience: boolean;
    allowMessages: boolean;
  }>>;
}

export function PrivacySettings({ privacy, setPrivacy }: PrivacySettingsProps) {
  const updatePrivacy = (key: keyof typeof privacy, value: boolean) => {
    setPrivacy(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="w-5 h-5" />
            <span>Profile Visibility</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="profileVisibility">Who can see your profile</Label>
            <Select defaultValue="everyone">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="everyone">Everyone</SelectItem>
                <SelectItem value="registered">Registered users only</SelectItem>
                <SelectItem value="connections">Connections only</SelectItem>
                <SelectItem value="private">Private</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="profileVisible">Profile discoverable in search</Label>
              <p className="text-sm text-muted-foreground">Allow others to find your profile through search</p>
            </div>
            <Switch 
              id="profileVisible"
              checked={privacy.profileVisible}
              onCheckedChange={(value) => updatePrivacy('profileVisible', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="showLocation">Show location</Label>
              <p className="text-sm text-muted-foreground">Display your location on your profile</p>
            </div>
            <Switch 
              id="showLocation"
              checked={privacy.showLocation}
              onCheckedChange={(value) => updatePrivacy('showLocation', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="showExperience">Show experience level</Label>
              <p className="text-sm text-muted-foreground">Display your years of experience</p>
            </div>
            <Switch 
              id="showExperience"
              checked={privacy.showExperience}
              onCheckedChange={(value) => updatePrivacy('showExperience', value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5" />
            <span>Communication</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="messagePermissions">Who can message you</Label>
            <Select defaultValue="everyone">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="everyone">Everyone</SelectItem>
                <SelectItem value="verified">Verified users only</SelectItem>
                <SelectItem value="connections">Connections only</SelectItem>
                <SelectItem value="none">No one</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="allowMessages">Allow direct messages</Label>
              <p className="text-sm text-muted-foreground">Let mentors and recruiters contact you directly</p>
            </div>
            <Switch 
              id="allowMessages"
              checked={privacy.allowMessages}
              onCheckedChange={(value) => updatePrivacy('allowMessages', value)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}