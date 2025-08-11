import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { SettingsHeader } from './settings/SettingsHeader';
import { ProfileSettings } from './settings/ProfileSettings';
import { NotificationSettings } from './settings/NotificationSettings';
import { PrivacySettings } from './settings/PrivacySettings';
import { AccountSettings } from './settings/AccountSettings';

export function Settings() {
  const [notifications, setNotifications] = useState({
    jobMatches: true,
    mentorMessages: true,
    courseRecommendations: true,
    emailDigest: false,
    marketingEmails: false
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    showLocation: true,
    showExperience: true,
    allowMessages: true
  });

  return (
    <div className="min-h-screen bg-background">
      <SettingsHeader />
      
      <div className="max-w-4xl mx-auto p-6">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
            <TabsTrigger value="account">Account</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <ProfileSettings />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationSettings 
              notifications={notifications}
              setNotifications={setNotifications}
            />
          </TabsContent>

          <TabsContent value="privacy">
            <PrivacySettings 
              privacy={privacy}
              setPrivacy={setPrivacy}
            />
          </TabsContent>

          <TabsContent value="account">
            <AccountSettings />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}