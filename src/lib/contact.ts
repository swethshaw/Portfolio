// Contact form rules: what counts as a valid message, and what looks like a robot.
// Pure functions, so every rule is unit tested without a browser and without sending mail.

export interface Message { name: string; email: string; message: string }
export type Errors = Partial<Record<keyof Message, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 80, email: 120, message: 3000 };

export function validate({ name, email, message }: Message): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  else if (name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;

  if (!email.trim()) errors.email = 'Enter your email address, so I can reply.';
  else if (!EMAIL.test(email.trim()) || email.length > LIMITS.email) errors.email = 'Enter an email address like name@example.com.';

  if (!message.trim()) errors.message = 'Write a message.';
  else if (message.trim().length < 10) errors.message = 'Write a little more, at least 10 characters.';
  else if (message.length > LIMITS.message) errors.message = `Keep your message under ${LIMITS.message.toLocaleString('en')} characters.`;
  return errors;
}

/** People can't see the trap field and need more than two seconds to fill in the rest. */
export const looksAutomated = (trap: string, secondsOnForm: number): boolean => trap !== '' || secondsOnForm < 2;
