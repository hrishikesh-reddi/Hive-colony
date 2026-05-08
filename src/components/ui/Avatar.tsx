import React, { useState } from 'react';
import { cn } from '../../lib/utils';

export interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
  status?: 'online' | 'idle' | 'dnd' | 'offline';
  showStatus?: boolean;
}

export function Avatar({ src, alt = 'Avatar', size = 'md', className, status, showStatus = false }: AvatarProps) {
  const [hasError, setHasError] = useState(false);

  const sizes = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-24 h-24',
    '2xl': 'w-32 h-32'
  };

  const statusColors = {
    online: 'bg-green-500',
    idle: 'bg-amber-500',
    dnd: 'bg-red-500',
    offline: 'bg-slate-500'
  };

  const statusSizes = {
    xs: 'w-2 h-2 border',
    sm: 'w-2.5 h-2.5 border-2',
    md: 'w-3.5 h-3.5 border-2',
    lg: 'w-4 h-4 border-[3px]',
    xl: 'w-6 h-6 border-[4px]',
    '2xl': 'w-8 h-8 border-[4px]'
  };

  return (
    <div className={cn('relative inline-flex flex-shrink-0', sizes[size], className)}>
      {src && !hasError ? (
        <img 
          src={src} 
          alt={alt} 
          className="rounded-full object-cover w-full h-full border border-white/10 bg-slate-800"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="w-full h-full rounded-full bg-slate-800 border border-white/10 flex items-center justify-center">
          <span className="text-slate-400 font-bold tracking-wide">
            {alt.charAt(0).toUpperCase()}
          </span>
        </div>
      )}
      
      {showStatus && status && (
        <span 
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-[#050505] z-10',
            statusColors[status],
            statusSizes[size]
          )}
        />
      )}
    </div>
  );
}
