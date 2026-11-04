'use client';

import type { MouseEvent, ReactNode } from 'react';

type EmailLinkProps = {
  className?: string;
  children: ReactNode;
};

const emailAddress = 'ucheeke75@gmail.com';
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}`;

export default function EmailLink({ className, children }: EmailLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Keep the phone's existing mail-app behaviour. On desktop, open Gmail
    // directly in a new tab so Windows does not need a default mail app.
    const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    if (isTouchDevice) return;

    event.preventDefault();
    window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <a className={className} href={`mailto:${emailAddress}`} onClick={handleClick}>
      {children}
    </a>
  );
}
