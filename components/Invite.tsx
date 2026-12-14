'use client';

import { useEffect, useRef } from 'react';
import { markup } from '@/lib/markup';
import { initInvite } from '@/lib/invite';

export default function Invite() {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    initInvite();
  }, []);

  return <div id="invite" dangerouslySetInnerHTML={{ __html: markup }} />;
}
