import React from 'react';

interface AIAvatarProps {
  size?: 'small' | 'large';
  animated?: boolean;
}

export function AIAvatar({ size = 'large', animated = true }: AIAvatarProps) {
  const avatarSize = size === 'large' ? 'w-32 h-32' : 'w-16 h-16';
  const gradientSize = size === 'large' ? 'w-40 h-40' : 'w-20 h-20';

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer gradient ring */}
      <div className={`${gradientSize} bg-gradient-primary rounded-full opacity-20 ${animated ? 'ai-avatar-wave' : ''} absolute`}></div>
      {/* Middle gradient ring */}
      <div className={`${size === 'large' ? 'w-36 h-36' : 'w-18 h-18'} bg-gradient-secondary rounded-full opacity-30 ${animated ? 'ai-avatar-wave' : ''} absolute`} style={{ animationDelay: '0.5s' }}></div>
      {/* Avatar */}
      <div className={`${avatarSize} bg-gradient-primary rounded-full flex items-center justify-center text-white relative z-10 shadow-lg`}>
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
          <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}