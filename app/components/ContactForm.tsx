'use client';

import { useState, type FormEvent } from 'react';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus('submitting');

    try {
      const response = await fetch('https://formspree.io/f/mdeznaok', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Message submission failed.');
      }

      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-field">
        <label htmlFor="contact-name">Your name</label>
        <input
          id="contact-name"
          type="text"
          name="name"
          placeholder="Enter your name"
          maxLength={100}
          autoComplete="name"
          required
        />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-email">Email address</label>
        <input
          id="contact-email"
          type="email"
          name="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-subject">Subject</label>
        <input
          id="contact-subject"
          type="text"
          name="subject"
          placeholder="e.g. DevOps job opportunity"
          maxLength={150}
          required
        />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-message">Your message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={5000}
          placeholder="Write your message here..."
          required
        />
      </div>

      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button
        type="submit"
        className="contact-submit"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Sending message...' : 'Send message'}
        {status !== 'submitting' && <span>↗</span>}
      </button>

      <p className="contact-form-status" aria-live="polite" role="status">
        {status === 'success' &&
          'Thank you! Your message has been sent successfully.'}
        {status === 'error' &&
          'Sorry, your message could not be sent. Please try again or contact me by email.'}
      </p>
    </form>
  );
}
