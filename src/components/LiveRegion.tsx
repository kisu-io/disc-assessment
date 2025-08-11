'use client';

import React, { useEffect, useRef } from 'react';
import { VisuallyHidden } from '@/lib/styled-components';

interface LiveRegionProps {
  message: string;
  priority?: 'polite' | 'assertive';
  clearAfter?: number;
}

export default function LiveRegion({ 
  message, 
  priority = 'polite', 
  clearAfter = 3000 
}: LiveRegionProps) {
  const [currentMessage, setCurrentMessage] = React.useState('');
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (message && message !== currentMessage) {
      setCurrentMessage(message);
      
      // Clear the message after specified time
      if (clearAfter > 0) {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        
        timeoutRef.current = setTimeout(() => {
          setCurrentMessage('');
        }, clearAfter);
      }
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [message, currentMessage, clearAfter]);

  return (
    <VisuallyHidden
      role="status"
      aria-live={priority}
      aria-atomic="true"
    >
      {currentMessage}
    </VisuallyHidden>
  );
}